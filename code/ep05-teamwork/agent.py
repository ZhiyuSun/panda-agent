"""熊猫小课 Agent 开发篇 第 5 集配套代码：分工，复杂的活怎么组织。

例子：安排一次团建出差，五个人、三个城市出发、周五到杭州。
不需要 API Key，也不需要安装任何东西。模型的决定由「照剧本演」的假模型给出，重点看你的代码怎么组织这些决定。

  python agent.py            # 五节依次演一遍
  python agent.py --part 3   # 只看某一节（1～5）

对应五节：
  第 21 节 工作流还是 Agent：同一件事，写死的流程 vs 让模型自己决定下一步
  第 22 节 规划：先列清单；做第一步发现小王走不了，重新规划
  第 23 节 主 Agent + 子 Agent：派活单带齐约束，三个子 Agent 并行查航班，只交回结论，统计 token
  第 24 节 人在回路：信息不够就停下来问，存档，用户回来后从停下的地方接着做
  第 25 节 长任务：后台跑，记账、超时和预算就停、做完写通知；以及「定时程序 + 到点叫醒 Agent」
"""
import json
import os
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor

PEOPLE = {"你": "上海", "小李": "上海", "小王": "北京", "小张": "北京", "小陈": "广州"}
BUSY = {"小王": "周五"}            # 小王周五有会
FLIGHTS = {"上海": [("MU5401", "周五 09:00", 580), ("FM9311", "周六 10:00", 520)],
           "北京": [("CA1702", "周五 08:30", 980), ("MU5138", "周六 11:00", 860)],
           "广州": [("CZ3537", "周五 10:15", 900), ("CZ3539", "周六 09:40", 820)]}
HOTELS = [("西湖边 湖滨酒店", 560, "西湖"), ("机场 空港酒店", 420, "机场"), ("市区 商务酒店", 680, "市区")]


def count_tokens(text):   # 和第 3 集一样的粗略估算
    return sum(1 if "一" <= ch <= "鿿" else 0.25 for ch in text)


def title(s):
    print(f"\n========== {s} ==========")


# ================= 第 21 节：工作流还是 Agent =================
def submit_expense_workflow(invoice):
    """工作流：步骤写死。模型（这里用假函数代替）只负责「读发票」这一步。"""
    steps = []
    fields = fake_model_read_invoice(invoice)          # 只有这一步用模型
    steps.append(f"读发票（模型）→ {fields}")
    ok = fields["抬头"] == "某某科技有限公司"
    steps.append(f"核对抬头（代码）→ {'通过' if ok else '不通过'}")
    steps.append("填表（代码）")
    steps.append("请员工确认（人）")
    steps.append("提交（代码）")
    return steps


def fake_model_read_invoice(text):
    return {"抬头": "某某科技有限公司", "金额": 560}


def agent_loop(goal, max_steps=6):
    """Agent：模型自己决定下一步调用哪个工具、什么时候停（第 1 集的循环）。"""
    script = ["check_calendar", "search_flights", "search_hotels", "ask_user", "done"]   # 假模型的决定
    trace = []
    for step in range(max_steps):
        action = script[step]
        trace.append(action)
        if action == "done":
            break
    return trace


def part1():
    title("第 21 节 工作流还是 Agent：能写死就写死，说不清再交给它")
    print("  报销（步骤固定）→ 工作流：")
    for s in submit_expense_workflow("发票照片"):
        print("    " + s)
    print("  「帮我把这次团建安排好」（步骤说不清）→ Agent，每一步由模型决定：")
    print("    " + " → ".join(agent_loop("安排团建")))
    print("  混着用：外面是写死的流程，某一步里放一个 Agent；或者 Agent 调用的工具里面是一段固定流程")


# ================= 第 22 节：规划 =================
def make_plan(goal):
    """先规划：让模型把任务拆成清单（这里由假模型给出）。清单存下来，Agent 每一轮都能看到。"""
    return [{"step": "确认每个人哪天能走", "done": False},
            {"step": "定预算", "done": False},
            {"step": "订酒店和会议室", "done": False},
            {"step": "按酒店位置订机票", "done": False}]


def show(plan, note=""):
    for i, p in enumerate(plan, 1):
        print(f"    {'☑' if p['done'] else '☐'} {i}. {p['step']}")
    if note:
        print("    " + note)


def part2():
    title("第 22 节 规划：先拆步骤再动手，边做边对照，该改就改")
    plan = make_plan("团建出差")
    print("  计划（动手前用户可以先看一眼）：")
    show(plan)
    # 做第一步
    who_cannot = [p for p, day in BUSY.items() if day == "周五"]
    plan[0]["done"] = True
    print(f"  做完第 1 步，对照：{who_cannot} 周五走不了 —— 和预想的不一样，重新规划：")
    plan[1:] = [{"step": "问用户：改到周六，还是小王单独走？", "done": False}] + plan[1:]
    plan[-1]["step"] = "按酒店位置和新日期订机票"
    show(plan)
    print("  三步就能做完的事不用规划；清单写得太细，一变就全作废")


# ================= 第 23 节：主 Agent + 子 Agent =================
def brief(city, people):
    """派活单：做什么、约束、交回什么。子 Agent 看不到主 Agent 的上下文，没写进来的它就不知道。"""
    return {"做什么": f"查 {city} 到杭州的航班，给 {', '.join(people)}",
            "约束": ["周六出发（小王周五有会，用户已选周六）", "住西湖边，酒店每晚 600 元以内", "上午到达"],
            "交回": "一行结论：航班号、时间、价格"}


def sub_agent(task):
    """子 Agent：在自己的上下文里翻资料（这里是把所有航班都看一遍），最后只交回一行结论。"""
    city = task["做什么"].split(" ")[1]
    context = json.dumps(task, ensure_ascii=False) + json.dumps(FLIGHTS[city], ensure_ascii=False) * 30   # 翻了很多资料
    pick = [f for f in FLIGHTS[city] if "周六" in f[1]][0]
    time.sleep(0.3)   # 假装在干活
    return {"城市": city, "结论": f"{pick[0]} {pick[1]} ￥{pick[2]}", "用掉 token": int(count_tokens(context))}


def part3():
    title("第 23 节 主 Agent + 子 Agent：一个能干完就一个，要拆就拆清楚")
    groups = {}
    for p, c in PEOPLE.items():
        groups.setdefault(c, []).append(p)
    tasks = [brief(c, ps) for c, ps in groups.items()]
    print("  派活单（每个子 Agent 都带着同一份约束）：")
    print("    " + json.dumps(tasks[0], ensure_ascii=False))
    t0 = time.time()
    with ThreadPoolExecutor() as pool:                 # 并行：三个城市同时查
        results = list(pool.map(sub_agent, tasks))
    print(f"  三个子 Agent 并行，用时 {time.time() - t0:.1f} 秒（一个个查约 {0.3 * len(tasks):.1f} 秒）")
    for r in results:
        print(f"    {r['城市']}：{r['结论']}（它自己用掉 {r['用掉 token']} token）")
    back = sum(count_tokens(r["结论"]) for r in results)
    print(f"  主 Agent 桌上只多了约 {int(back)} token 的结论（隔离）；"
          f"但三个子 Agent 一共用掉 {sum(r['用掉 token'] for r in results)} token（代价）")
    print("  对比开头的事故：如果派活单里没写「住西湖边」，订票和订酒店就会各自假设")


# ================= 第 24 节：人在回路 =================
SAVE = os.path.join(tempfile.gettempdir(), "teamwork_state.json")


def run_until_question(state):
    """一步一步做；遇到信息不够、要做选择、要动钱，就停下来问，并把进度存档。"""
    while state["i"] < len(state["steps"]):
        step = state["steps"][state["i"]]
        if step.startswith("ask:") and state["answers"].get(state["i"]) is None:
            q = step[4:]
            json.dump(state, open(SAVE, "w", encoding="utf-8"), ensure_ascii=False)
            return q
        print(f"    ✓ 第 {state['i'] + 1} 步：{step.replace('ask:', '已问：')}"
              + (f"（用户选了：{state['answers'][state['i']]}）" if step.startswith("ask:") else ""))
        state["i"] += 1
    return None


def part4():
    title("第 24 节 人在回路：该问就问，问得好答；做到哪，说到哪")
    state = {"i": 0, "answers": {}, "steps": [
        "确认每个人哪天能走",
        "ask:小王周五有会。A. 全体改到周六（机票平均便宜约 ￥90/人）  B. 小王周六单独走（其他人周五）",
        "订西湖边湖滨酒店，每晚 ￥560",
        "ask:要付款 ￥2,800（5 间 × 1 晚）+ 机票 ￥3,580，确认吗？",
        "订机票"]}
    q = run_until_question(state)
    print(f"  ⏸ 停下来问（给选项、说后果，不是「你看怎么办」）：\n    {q}\n  已存档到 {SAVE}，Agent 不占着，等用户回来")
    # 用户回来了：从存档接着做
    state = json.load(open(SAVE, encoding="utf-8"))
    state["answers"] = {int(k): v for k, v in state["answers"].items()}
    state["answers"][state["i"]] = "A. 全体改到周六"
    print("  ▶ 用户回来，选了 A，从停下的地方接着做：")
    q = run_until_question(state)
    print(f"  ⏸ 又停下来：{q}")
    state["answers"][state["i"]] = "确认"
    run_until_question(state)
    print(f"  进度：第 {state['i']}/{len(state['steps'])} 步，全部完成")


# ================= 第 25 节：长任务 =================
def background_job(prices, ledger_path, max_seconds=2.0, max_cost=0.05, target=800):
    """后台任务：每一轮都记账；超时或超预算就停；做完、做不下去都写通知。"""
    ledger = json.load(open(ledger_path)) if os.path.exists(ledger_path) else {"checked": 0, "cost": 0.0}
    start = time.time()
    while ledger["checked"] < len(prices):
        if time.time() - start > max_seconds or ledger["cost"] > max_cost:
            return f"通知：已停止（{'超时' if time.time() - start > max_seconds else '超预算'}），查到第 {ledger['checked']} 次，需要你决定要不要继续"
        price = prices[ledger["checked"]]
        ledger["checked"] += 1
        ledger["cost"] += 0.004                     # 每次叫醒模型看一眼的花费（示意）
        json.dump(ledger, open(ledger_path, "w"))   # 记账：机器重启也能接着跑
        if price <= target:
            return f"通知：机票降到 ￥{price}，已下单（查了 {ledger['checked']} 次，花费约 ￥{ledger['cost']:.3f}）"
        time.sleep(0.05)
    return "通知：价格一直没降到目标，任务结束"


def part5():
    title("第 25 节 长任务：放后台要记账，有边界，有通知")
    prices = [980, 960, 960, 910, 880, 860, 820, 780]
    ledger = os.path.join(tempfile.gettempdir(), "teamwork_ledger.json")
    os.path.exists(ledger) and os.remove(ledger)
    # 模拟「机器重启」：先只跑 3 次就被打断
    background_job(prices[:3], ledger)
    print(f"  跑到一半机器重启，账本里记着：{json.load(open(ledger))}")
    print("  重启后从账本接着跑 → " + background_job(prices, ledger))
    print("  边界：预算设得很小时 → " + background_job([990] * 50, ledger + ".2", max_cost=0.01))
    os.path.exists(ledger + ".2") and os.remove(ledger + ".2")
    # 更省的做法：定时程序查价格，到点才叫醒模型
    checks = sum(1 for _ in prices)
    print(f"  更省：用定时程序查了 {checks} 次价格（不花模型的钱），只在 ￥780 时叫醒 Agent 一次去下单")


def main():
    parts = [part1, part2, part3, part4, part5]
    if "--part" in sys.argv:
        parts = [parts[int(sys.argv[sys.argv.index("--part") + 1]) - 1]]
    for p in parts:
        p()


if __name__ == "__main__":
    main()
