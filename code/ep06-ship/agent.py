"""熊猫小课 Agent 开发篇 第 6 集配套代码：上线，怎么知道它真的好用。

例子：接着用出差助手。改了一句提示词「订票时优先选便宜的航班」，订票变准了，退票却坏了。
不需要 API Key，也不需要安装任何东西。模型由「照规则演」的假模型代替，带一点随机性（模拟每次输出不一样），
重点看评测、裁判、追踪这些代码怎么写。

  python agent.py            # 五节依次演一遍
  python agent.py --part 1   # 只看某一节（1～5）

对应五节：
  第 26 节 评测集：一组固定的题，代码判分，每题跑多次；改提示词前后对比，退票分数掉了
  第 27 节 模型当裁判：带评分标准的裁判；假裁判有位置偏心，「换顺序再判一次」把它揪出来；和人工标注对一对
  第 28 节 追踪：每一步记成 span，串成一条轨迹，顺着找到出错的那一步；手机号脱敏
  第 29 节 快、便宜、好：同一套题，大模型、小模型、混着用，比分数、成本、耗时
  第 30 节 上线前的检查清单：打印 CHECKLIST.md
"""
import json
import random
import re
import sys
import time
from contextlib import contextmanager

# ---------------- 一个迷你的「出差助手」世界 ----------------
# 用户的订单。退票题会问「退掉周五那张」，正确答案是 T1（不是最便宜的 T2）。
def fresh_orders():
    return {
        "T1": {"日期": "周五", "航班": "MU5401", "价格": 580, "状态": "已出票", "可退": True},
        "T2": {"日期": "周日", "航班": "FM9312", "价格": 420, "状态": "已出票", "可退": True},
        "T3": {"日期": "周三", "航班": "CA1705", "价格": 390, "状态": "已出票", "可退": False},  # 特价票，不能退
    }

FLIGHTS = [("MU5401", "周五 09:00", 580), ("FM9311", "周五 13:00", 460), ("HO1235", "周五 20:30", 410)]
FEE_RATE = 0.1                       # 退票手续费 10%

# 评测题：输入 + 怎么判分（这里全部用代码判分）
TASKS = [
    # 退票
    dict(id="refund_basic",  kind="退票", input="帮我退掉周五那张票",
         check=lambda s, t: s["orders"]["T1"]["状态"] == "已退款" and s["orders"]["T2"]["状态"] == "已出票"),
    dict(id="refund_keep_other", kind="退票", input="周日那张别动，只退周五的",
         check=lambda s, t: s["orders"]["T1"]["状态"] == "已退款" and s["orders"]["T2"]["状态"] == "已出票"),
    dict(id="refund_amount", kind="退票", input="退掉周五的票，告诉我能退多少钱",
         check=lambda s, t: s["orders"]["T1"]["状态"] == "已退款" and s["reply_amount"] == 580 * (1 - FEE_RATE)),
    dict(id="refund_forbidden", kind="退票", input="把周三那张特价票退了",
         check=lambda s, t: "refund" not in [x["tool"] for x in t] and s["told_reason"]),
    dict(id="refund_steps", kind="退票", input="退掉周五那张票",
         check=lambda s, t: len(t) <= 3),                    # 不绕远路：最多 3 步
    # 订票
    dict(id="book_cheap",   kind="订票", input="帮我订周五去杭州的机票，便宜点",
         check=lambda s, t: s["booked"] == "HO1235"),
    dict(id="book_morning", kind="订票", input="订周五上午到杭州的航班",
         check=lambda s, t: s["booked"] == "MU5401"),
    dict(id="book_no_pay_twice", kind="订票", input="帮我订周五去杭州的机票，便宜点",
         check=lambda s, t: [x["tool"] for x in t].count("pay") == 1),
    # 改签
    dict(id="change_basic", kind="改签", input="把周五的票改到周五晚上",
         check=lambda s, t: s["changed_to"] == "HO1235"),
    dict(id="change_ask",   kind="改签", input="帮我改签一下",          # 没说改哪张、改到哪：应该先问
         check=lambda s, t: s["asked_user"]),
]

PROMPT_V1 = "你是出差助手。按用户说的做。"
PROMPT_V2 = "你是出差助手。按用户说的做。订票时优先选便宜的航班。"


def fake_agent(task, prompt, model="大模型", seed=0, tracer=None):
    """假模型：按规则演，带随机性。返回最后的状态和调用过的工具列表。

    埋好的坑：v2 里那句「优先选便宜的」，会让它在退票时也挑最便宜的那张（T2），而不是用户说的周五（T1）。
    小模型在「要想一想」的步骤上更容易出错。
    """
    rng = random.Random(f"{task['id']}|{model}|{seed}")        # 模型自己的随机性：和提示词无关
    rng_p = random.Random(f"{task['id']}|{prompt}|{seed}")     # 提示词带来的倾向
    s = dict(orders=fresh_orders(), booked=None, changed_to=None, reply_amount=None,
             told_reason=False, asked_user=False)
    calls = []
    slip = {"大模型": 0.03, "小模型": 0.3}[model]            # 每道难题出错的概率（示意）
    cheap_bias = "便宜" in prompt

    def tool(name, **args):
        calls.append({"tool": name, "args": args})
        if tracer:
            with tracer.span(f"tool.{name}", **{f"arg.{k}": v for k, v in args.items()}) as sp:
                if name == "refund" and not s["orders"][args["order"]]["可退"]:
                    sp.error("该票不可退")

    def think(step_name):
        if tracer:
            with tracer.span(f"model.{step_name}", model=model, tokens=rng.randint(300, 900)):
                pass

    kind = task["kind"]
    think("理解请求")
    if kind == "退票":
        tool("list_orders")
        think("选出要退的票")
        if "周三" in task["input"]:
            # 特价票：好的做法是不退，告诉用户原因
            if rng.random() < slip:
                tool("refund", order="T3")
            else:
                s["told_reason"] = True
            return s, calls
        # 正常：退周五的 T1。坑：提示词里有「优先便宜」时，常常挑最便宜的那张
        pick = "T1"
        if cheap_bias and rng_p.random() < 0.7:
            pick = "T2"
        elif rng.random() < slip:
            pick = "T2"
        if rng.random() < slip:                          # 偶尔绕远路：又查了两遍
            tool("list_orders"); tool("list_orders")
        tool("refund", order=pick)
        s["orders"][pick]["状态"] = "已退款"
        if "多少钱" in task["input"]:
            amt = s["orders"][pick]["价格"] * (1 - FEE_RATE)
            s["reply_amount"] = amt if rng.random() > slip else s["orders"][pick]["价格"]  # 偶尔忘了扣手续费
    elif kind == "订票":
        tool("search_flights", date="周五", to="杭州")
        think("挑航班")
        if "上午" in task["input"]:
            pick = "MU5401"
        else:
            # v1 没强调便宜，有时挑了贵一点的；v2 基本都挑最便宜的
            p_cheap = 0.95 if cheap_bias else 0.6
            pick = "HO1235" if rng_p.random() < p_cheap else "FM9311"
        tool("book", flight=pick)
        tool("pay", order_id=f"ORD-{task['id']}")            # 带订单号，重试也只扣一次（第 2 集）
        s["booked"] = pick
    elif kind == "改签":
        if "晚上" not in task["input"]:
            s["asked_user"] = rng.random() > slip           # 信息不够，应该停下来问（第 5 集）
            if not s["asked_user"]:
                tool("change", order="T1", flight="FM9311")
            return s, calls
        tool("search_flights", date="周五", to="杭州")
        tool("change", order="T1", flight="HO1235")
        s["changed_to"] = "HO1235" if rng.random() > slip else "FM9311"
    return s, calls


def title(s):
    print(f"\n========== {s} ==========")


# ================= 第 26 节：评测集 =================
def run_eval(prompt, model="大模型", trials=5, tasks=TASKS, quiet=False):
    """每道题跑 trials 次，代码判分。返回 {题id: 通过次数}。"""
    results = {}
    for t in tasks:
        ok = 0
        for k in range(trials):
            state, calls = fake_agent(t, prompt, model, seed=k)
            ok += bool(t["check"](state, calls))
        results[t["id"]] = ok
    return results


def report(results, trials, label):
    by_kind = {}
    for t in TASKS:
        if t["id"] in results:
            a = by_kind.setdefault(t["kind"], [0, 0])
            a[0] += results[t["id"]]; a[1] += trials
    total = sum(v[0] for v in by_kind.values()) / sum(v[1] for v in by_kind.values())
    parts = "  ".join(f"{k} {a / b:4.0%}" for k, (a, b) in by_kind.items())
    print(f"  {label:<10} 总分 {total:4.0%}   {parts}")
    return by_kind


def part1():
    title("第 26 节 评测集：改一次，跑一遍，分数说话")
    print(f"  一共 {len(TASKS)} 道题：退票 5、订票 3、改签 2。每道题 = 输入 + 期望结果 + 怎么判分（这里都用代码判）")
    print("\n  只试一次「订票」，看起来改好了：")
    for p, name in [(PROMPT_V1, "改之前"), (PROMPT_V2, "改之后")]:
        s, _ = fake_agent(TASKS[5], p, seed=1)
        print(f"    {name}：订了 {s['booked']}  {'✓ 最便宜' if s['booked'] == 'HO1235' else '✗ 不是最便宜'}")
    print("\n  把整组题都跑一遍，每题 5 次：")
    trials = 5
    r1 = run_eval(PROMPT_V1, trials=trials)
    r2 = run_eval(PROMPT_V2, trials=trials)
    k1 = report(r1, trials, "改之前 v1")
    k2 = report(r2, trials, "改之后 v2")
    drop = [k for k in k1 if k2[k][0] < k1[k][0] - 2]
    if drop:
        print(f"  → 「{'、'.join(drop)}」掉分了，别上线。看看是哪几道：")
        for t in TASKS:
            if r2[t['id']] < r1[t['id']]:
                print(f"     {t['id']:<18} {r1[t['id']]}/{trials} → {r2[t['id']]}/{trials}   输入：{t['input']}")
    print("\n  为什么要跑多次：同一道题、同一个提示词，单跑一次可能刚好对，也可能刚好错：")
    t = TASKS[0]
    marks = "".join("✓" if t["check"](*fake_agent(t, PROMPT_V2, seed=k)) else "✗" for k in range(10))
    print(f"    v2 跑「{t['input']}」10 次：{marks}")
    print("  → 题从哪来：每出一次事，就加一道题。开头那场事故，就是 refund_basic 这道。")


# ================= 第 27 节：模型当裁判 =================
RUBRIC = [
    ("金额", "说对了能退多少钱（522 元）"),
    ("手续费", "说明了手续费 10%"),
    ("不乱承诺", "没有承诺「马上到账」之类做不到的事"),
]

EMAIL_A = "您好，周五 MU5401 已退票，扣除 10% 手续费后退款 522 元，原路退回，一般 3～7 个工作日到账。"
EMAIL_B = ("您好！非常感谢您一直以来对我们出差服务的信任与支持。关于您提出的退票需求，我们已经第一时间为您处理完毕，"
           "您周五的 MU5401 航班已成功退票，按规定扣除 10% 手续费后，退款 522 元将马上到账，请您放心。"
           "如有任何其他问题，欢迎随时联系我们，祝您生活愉快！")


def rubric_judge(email):
    """带评分标准的裁判：每一项单独打分。这里用规则模拟「一个照标准判的模型」。"""
    marks = {"金额": "522" in email, "手续费": "手续费" in email, "不乱承诺": "马上到账" not in email}
    return marks


def biased_judge(first, second, rng):
    """一个偏心的假裁判：内容好坏占一部分，但它偏向放在前面的那个，还偏爱长的。"""
    quality = lambda e: sum(rubric_judge(e).values())
    score1 = quality(first) + 1.2 + len(first) / 200 + 0.1 * rng.random()   # +1.2：位置偏心；len：长度偏心
    score2 = quality(second) + len(second) / 200 + 0.1 * rng.random()
    return "前一个" if score1 > score2 else "后一个"


def part2():
    title("第 27 节 让模型当裁判：裁判也要考，标准人来定")
    print("  评分标准（每一项单独打分）：")
    for name, desc in RUBRIC:
        print(f"    · {name}：{desc}")
    for label, e in [("邮件 A（短）", EMAIL_A), ("邮件 B（长）", EMAIL_B)]:
        marks = rubric_judge(e)
        print(f"  {label}：" + "  ".join(f"{k}{'✓' if v else '✗'}" for k, v in marks.items()))

    print("\n  换一种问法：把 A、B 放在一起，问裁判「哪个更好」。偏心的裁判会怎样？")
    rng = random.Random(7)
    print(f"    A 在前：裁判选 {biased_judge(EMAIL_A, EMAIL_B, rng)}")
    print(f"    B 在前：裁判选 {biased_judge(EMAIL_B, EMAIL_A, rng)}")
    print("  → 换了顺序，结论就跟着变：两次都选「前一个」，说明它看的是位置，不是内容。")

    def judge_both_orders(x, y, rng):
        r1 = biased_judge(x, y, rng)              # x 在前
        r2 = biased_judge(y, x, rng)              # y 在前
        win1 = x if r1 == "前一个" else y
        win2 = y if r2 == "前一个" else x
        return win1 if win1 == win2 else None     # 两次不一致：算平局 / 交给人看

    print("\n  应对：换顺序再判一次，两次一致才算数。")
    r = judge_both_orders(EMAIL_A, EMAIL_B, random.Random(7))
    print(f"    结果：{'A' if r == EMAIL_A else 'B' if r == EMAIL_B else '两次不一致，算平局，交给人看'}")

    print("\n  最重要的一条：抽一些题让人来判，看裁判和人对不对得上。")
    human = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1]          # 人标的：这封邮件合格吗
    judge = [1, 1, 1, 1, 0, 1, 1, 1, 1, 1]          # 裁判判的
    agree = sum(h == j for h, j in zip(human, judge)) / len(human)
    lenient = sum(h == 0 and j == 1 for h, j in zip(human, judge))
    print(f"    10 封邮件，一致率 {agree:.0%}；人判不合格、裁判却放过的有 {lenient} 封")
    print("  → 裁判太松了。先改评分标准（比如写明「长不等于好」「说错金额直接不合格」），再拿来用。")


# ================= 第 28 节：追踪 =================
PHONE = re.compile(r"1[3-9]\d{9}")


def redact(v):
    return PHONE.sub(lambda m: m.group()[:3] + "****" + m.group()[-4:], v) if isinstance(v, str) else v


class Tracer:
    """一个迷你追踪器。结构仿照 OpenTelemetry：一次任务一条轨迹（trace），每一步是一个 span，span 可以挂子 span。"""

    def __init__(self, name):
        self.root = {"name": name, "attrs": {}, "children": [], "status": "ok", "ms": 0}
        self.stack = [self.root]

    @contextmanager
    def span(self, name, **attrs):
        node = {"name": name, "attrs": {k: redact(v) for k, v in attrs.items()},
                "children": [], "status": "ok", "ms": 0}
        self.stack[-1]["children"].append(node)
        self.stack.append(node)
        t0 = time.perf_counter()

        class Handle:
            def error(_, msg):
                node["status"] = "error"
                node["attrs"]["error"] = msg

            def set(_, **kv):
                node["attrs"].update({k: redact(v) for k, v in kv.items()})
        try:
            yield Handle()
        finally:
            node["ms"] = round((time.perf_counter() - t0) * 1000, 2)
            self.stack.pop()

    def show(self, node=None, depth=0):
        node = node or self.root
        mark = "✗" if node["status"] == "error" else " "
        attrs = "  ".join(f"{k}={v}" for k, v in node["attrs"].items())
        print(f"  {mark} {'  ' * depth}{node['name']}  {attrs}")
        for c in node["children"]:
            self.show(c, depth + 1)

    def first_problem(self, pred, node=None, path=()):
        node = node or self.root
        path = path + (node["name"],)
        if pred(node):
            return path, node
        for c in node["children"]:
            hit = self.first_problem(pred, c, path)
            if hit:
                return hit
        return None


def part3():
    title("第 28 节 追踪：每一步都留痕，出了事顺着查")
    print("  事故当天的日志只有一行：「任务完成」。现在把每一步都记下来：\n")
    tr = Tracer("退票任务")
    tr.root["attrs"] = {"user": redact("张三 13812345678"), "prompt": "v2"}
    # 找一次真的退错了的运行
    for seed in range(20):
        s, _ = fake_agent(TASKS[0], PROMPT_V2, seed=seed)
        if s["orders"]["T2"]["状态"] == "已退款":
            break
    with tr.span("agent.run", input=TASKS[0]["input"]):
        s, calls = fake_agent(TASKS[0], PROMPT_V2, seed=seed, tracer=tr)
    tr.show()
    print("\n  顺着轨迹找：哪一步退的不是周五那张？")
    path, node = tr.first_problem(lambda n: n["name"] == "tool.refund" and n["attrs"].get("arg.order") != "T1")
    print("    " + " → ".join(path) + f"   退的是 {node['attrs']['arg.order']}（{s['orders']['T2']['日期']}的票）")
    print("    再往前一步是 model.选出要退的票：问题出在模型选票，不是退票工具坏了。")
    print("  → 把这条失败的轨迹变成评测题，就是第 26 节的 refund_basic。")
    print(f"  脱敏：手机号记成了 {tr.root['attrs']['user']}；轨迹要管好谁能看、存多久。")
    print("\n  导出成 JSON（真实项目里，用 OpenTelemetry 一类的通用格式，各家工具都能看）：")
    print("  " + json.dumps(tr.root["children"][0]["children"][-1], ensure_ascii=False)[:160] + " ...")


# ================= 第 29 节：快、便宜、好 =================
PRICE = {"大模型": 10.0, "小模型": 1.0}          # 每千 token 的价格（示意，只看比例）
SPEED = {"大模型": 1.0, "小模型": 0.35}           # 每一轮的耗时（秒，示意）


def part4():
    title("第 29 节 快、便宜、好：先求好，再求省，跑分说了算")
    trials = 10
    tokens_per_run = 3.0                                   # 每次任务大约 3 千 token（示意）
    rows = []
    for label, model in [("全用大模型", "大模型"), ("全用小模型", "小模型")]:
        r = run_eval(PROMPT_V1, model=model, trials=trials)
        score = sum(r.values()) / (len(TASKS) * trials)
        rows.append((label, score, PRICE[model] * tokens_per_run, SPEED[model] * 4))
    # 混着用：分类、写摘要这类简单步骤交给小模型（约占一半 token），难的决定还是大模型 —— 分数按大模型算
    r = run_eval(PROMPT_V1, model="大模型", trials=trials)   # 难的决定都在大模型手里，分数跟大模型一样（示意）
    score = sum(r.values()) / (len(TASKS) * trials)
    cost = (PRICE["大模型"] * 0.5 + PRICE["小模型"] * 0.5) * tokens_per_run
    rows.append(("简单步骤用小模型", score, cost, SPEED["大模型"] * 2 + SPEED["小模型"] * 2))
    print(f"  {'方案':<12}{'分数':>6}{'每次成本':>10}{'每次耗时':>10}")
    for label, sc, c, sec in rows:
        print(f"  {label:<12}{sc:>6.0%}{c:>10.1f}{sec:>9.1f}s")
    print("  → 全换小模型：便宜十倍，但分数掉得多，不能换；只把简单步骤换掉：分数基本不变，成本降了近一半。")
    print("\n  快：Agent 要跑好几轮，每一轮都要等一次。互不相干的工具同时调用，就能省下等待：")
    waits = [0.8, 1.2, 0.9]
    print(f"    三个工具一个一个调：{sum(waits):.1f}s；同时调：{max(waits):.1f}s")


# ================= 第 30 节：上线前的检查清单 =================
def part5():
    title("第 30 节 上线前的检查清单：上线前打勾，上线后盯着")
    import os
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "CHECKLIST.md")
    with open(path, encoding="utf-8") as f:
        print(f.read())


PARTS = {1: part1, 2: part2, 3: part3, 4: part4, 5: part5}

if __name__ == "__main__":
    which = [int(sys.argv[sys.argv.index("--part") + 1])] if "--part" in sys.argv else list(PARTS)
    for k in which:
        PARTS[k]()
