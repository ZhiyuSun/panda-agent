"""熊猫小课 Agent 篇 第 3 集配套代码：Agent 的记性。

场景：出差助手用了一个星期。第一天用户说过「只坐靠窗」，后来又聊了很多；今天让它订上海的机票和酒店。
同一段对话，用两种做法各跑一遍，对比结果：
  做法 A（没管记性）：上下文满了就把最早的对话扔掉；不查制度；每轮把全部历史原样再发一遍。
  做法 B（管好记性）：第 11-15 节的办法都用上。

对应五节：
  第 11 节 上下文窗口：count_tokens 粗略数 token；WINDOW 是桌子的大小
  第 12 节 快满了怎么办：truncate 截断 / summarize 摘要（要紧约束单独留着）/ compress 压缩工具结果
  第 13 节 长期记忆：memory.json，新对话开始时读进来；只记稳定偏好；能改、能删
  第 14 节 RAG：把 policy.md 切块，按关键词打分检索，带出处放进上下文
  第 15 节 成本：每轮按 token 计费，对比「原样重发」和「收拾过 + 提示缓存」

运行：
  python agent.py --mock          # 不需要 API Key，对比两种做法
  python agent.py --ask 杭州住宿每晚能报多少    # 单独试试小 RAG 检索
  python agent.py --memory        # 看看长期记忆文件里存了什么
  python agent.py --reset         # 清空长期记忆
所有模型回复都由一个照剧本演的假模型给出；你可以把 fake_model 换成真实模型调用。
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
MEMORY_FILE, POLICY_FILE = os.path.join(HERE, "memory.json"), os.path.join(HERE, "policy.md")
WINDOW = 800           # 演示用的「桌子大小」（token）。真实模型通常是几万到上百万
# 示意价格（元 / 百万 token），各家不同，也会变。只用来看量级
PRICE_IN, PRICE_CACHED, PRICE_OUT = 4.0, 0.4, 16.0


# ================= 第 11 节：token 粗略计数 =================
def count_tokens(text):
    """粗略估算：一个汉字算 1 个，英文和数字大约 4 个字符算 1 个。不同模型的分词器不一样，这里只求量级。"""
    cjk = len(re.findall(r"[一-鿿]", text))
    other = len(re.sub(r"[一-鿿\s]", "", text))
    return cjk + (other + 3) // 4


def tokens_of(messages):
    return sum(count_tokens(m["content"]) + 4 for m in messages)      # +4：每条消息的格式开销


# ================= 第 12 节：上下文快满了怎么办 =================
def truncate(messages, limit):
    """办法一：截断。保留 system，从最早的对话开始扔，直到放得下。"""
    system, rest = messages[:1], messages[1:]
    while rest and tokens_of(system + rest) > limit:
        rest.pop(0)
    return system + rest


def summarize(messages, limit, pinned):
    """办法二：摘要。旧对话压成一小段笔记；要紧的约束（pinned）单独放在最前面，不交给摘要。"""
    if tokens_of(messages) <= limit:
        return messages
    system, rest = messages[:1], messages[1:]
    keep = []
    while rest and tokens_of(keep + rest[-1:]) < limit // 2:          # 最近的对话原样保留一半空间
        keep.insert(0, rest.pop())
    note = fake_model_summary(rest)                                  # 真实场景：让模型写摘要
    pin = {"role": "system", "content": "要紧约束（单独保存，不经过摘要）：" + "；".join(pinned)} if pinned else None
    head = system + ([pin] if pin else []) + [{"role": "system", "content": "之前对话的摘要：" + note}]
    return head + keep


def compress(tool_result, keywords, max_lines=3):
    """办法三：压缩工具结果。只留含关键词的几行，而不是整页塞进去。"""
    lines = [l for l in tool_result.splitlines() if any(k in l for k in keywords)]
    return "\n".join(lines[:max_lines]) + f"\n（原文 {len(tool_result.splitlines())} 行，已压缩）"


# ================= 第 13 节：长期记忆 =================
STABLE_KINDS = {"座位", "饮食", "邮箱", "航班时间"}                 # 只记稳定的事实和偏好


class Memory:
    def __init__(self):
        self.items = json.load(open(MEMORY_FILE, encoding="utf-8")) if os.path.exists(MEMORY_FILE) else {}

    def save(self):
        json.dump(self.items, open(MEMORY_FILE, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    def remember(self, kind, rule, said):
        if kind not in STABLE_KINDS:
            print(f"  🧠 不记：「{said}」属于临时信息（{kind}），记下来反而会误导")
            return
        old = self.items.get(kind)
        self.items[kind] = {"规则": rule, "原话": said}                 # 同一类信息只留一条：新的覆盖旧的
        self.save()
        print(f"  🧠 {'更新' if old else '记下'}：{kind} → {rule}" + (f"（原来：{old['规则']}）" if old else ""))

    def forget(self, kind):
        if self.items.pop(kind, None):
            self.save()
            print(f"  🧠 删除：{kind}")

    def as_context(self):
        return "关于用户的长期记忆：" + "；".join(f"{k}：{v['规则']}" for k, v in self.items.items()) if self.items else ""


# ================= 第 14 节：一个不需要额外依赖的小 RAG =================
def build_index(path=POLICY_FILE):
    """第一步：提前切块。这里按「第 N 条」切，每块记下出处。"""
    chunks, title = [], None
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if line.startswith("## "):
            title = line[3:]
        elif line and title:
            chunks.append({"出处": title, "内容": line})
    return chunks


def bigrams(text):
    text = re.sub(r"[^一-鿿\w]", "", text)
    return {text[i:i + 2] for i in range(len(text) - 1)}


def retrieve(chunks, question, k=2):
    """第二步：拿问题去库里搜。真实系统常用向量检索；这里用「两字片段重合度」打分，原理一样：找最相关的几段。"""
    q = bigrams(question)
    scored = sorted(chunks, key=lambda c: -len(q & bigrams(c["出处"] + c["内容"])))
    return [c for c in scored[:k] if q & bigrams(c["出处"] + c["内容"])]


def rag_context(hits):
    """第三步：把搜到的几段放进上下文，并要求带出处回答。"""
    return "参考资料（回答时说明出自哪一条）：\n" + "\n".join(f"[{h['出处']}] {h['内容']}" for h in hits)


# ================= 第 15 节：计费器 =================
class Meter:
    def __init__(self, name):
        self.name, self.rounds = name, []

    def charge(self, messages, reply, cached_prefix=0):
        tin = tokens_of(messages)
        self.rounds.append((tin, cached_prefix, count_tokens(reply)))

    def total(self):
        return sum(((i - c) * PRICE_IN + c * PRICE_CACHED + o * PRICE_OUT) / 1e6 for i, c, o in self.rounds)


# ================= 假模型 =================
def fake_model_summary(old):
    return f"前面聊了 {len(old)} 条消息，主要是行程安排和酒店比较，用户比较在意价格。"


def fake_model(messages):
    """照剧本演的假模型：上下文里能看到「靠窗」就选靠窗，看到住宿上限就选不超标的酒店。真实模型也是这样：桌上没有的，它就不知道。"""
    ctx = "\n".join(m["content"] for m in messages)
    seat = "靠窗 12A" if "靠窗" in ctx else "中间 12B（随便选的）"
    if "每晚上限 600" in ctx:
        hotel = "外滩商务酒店 每晚 560 元（符合[第 5 条 住宿标准：一线城市]，上限 600）"
    else:
        hotel = "江景豪华酒店 每晚 980 元（不知道有报销标准）"
    return f"已订：MU5101，座位 {seat}；酒店 {hotel}。"


# ================= 演一遍：同一段对话，两种做法 =================
SYSTEM = "你是出差助手，帮用户查航班、订酒店。回答要简短。" + "工具说明：search_flights、book_flight、search_hotels、book_hotel、pay、send_email。" * 6
DAY1 = "我出差只坐靠窗的位置，记住啊。"
CHATTER = ["帮我看看周三去北京的高铁", "北京那家酒店离公司多远", "周五的会改到下午了", "帮我把发票抬头改一下",
           "我今天有点累，先这样", "下周可能要去深圳", "深圳的航班查一下", "那个酒店有早餐吗",
           "老板说预算要省一点", "帮我看看周日回来的票", "我午饭想吃面", "发票寄到哪了"]
HOTEL_PAGE = "\n".join([f"酒店页面第 {i} 行：推荐、广告、评论……" for i in range(1, 40)] + ["外滩商务酒店 每晚 560 元", "江景豪华酒店 每晚 980 元"])
TODAY = "帮我订下周一去上海的机票和酒店。"


def history():
    """一个星期的对话：第一天说了靠窗，后面聊了很多别的。"""
    msgs = [{"role": "user", "content": DAY1}, {"role": "assistant", "content": "好的。"}]
    for c in CHATTER:
        msgs += [{"role": "user", "content": c}, {"role": "assistant", "content": "好的，已经帮你处理了。" + "详细结果……" * 8}]
    return msgs


def run(good):
    name = "做法 B（管好记性）" if good else "做法 A（没管记性）"
    print(f"\n========== {name} ==========")
    meter, mem = Meter(name), Memory()
    msgs = [{"role": "system", "content": SYSTEM}]
    if good:
        mem.remember("座位", "只订靠窗座位", DAY1)
        mem.remember("心情", "-", "我今天有点累")                      # 演示：临时信息不记
    for m in history():                                              # 回放一个星期的对话，每轮都计费
        msgs.append(m)
        if m["role"] == "assistant":
            if good:
                msgs = summarize(msgs, WINDOW, pinned=["只坐靠窗"])
            else:
                msgs = truncate(msgs, WINDOW)
            meter.charge(msgs[:-1], m["content"], cached_prefix=count_tokens(SYSTEM) if good else 0)
    print(f"  一个星期后，上下文 {tokens_of(msgs)} token；桌上还有「靠窗」吗？{'有' if any('靠窗' in m['content'] for m in msgs) else '没有，被扔掉了'}")

    # 今天：新的一天、新的对话
    today = [{"role": "system", "content": SYSTEM}]
    if good:
        today.append({"role": "system", "content": mem.as_context()})          # 13：先把长期记忆读进来
        hits = retrieve(build_index(), "上海 住宿 每晚 上限")                    # 14：先查制度
        print("  🔎 检索到：" + "；".join(h["出处"] for h in hits))
        today.append({"role": "system", "content": rag_context(hits)})
        page = compress(HOTEL_PAGE, ["每晚"])                                  # 12：压缩工具结果
    else:
        today += msgs[1:]                                                      # 做法 A：接着用那一大段历史
        page = HOTEL_PAGE                                                      # 整页网页原样塞进去
    today += [{"role": "user", "content": TODAY}, {"role": "tool", "content": page}]
    if not good:
        today = truncate(today, WINDOW)                                        # 桌子满了：从最早的开始扔
    reply = fake_model(today)
    meter.charge(today, reply, cached_prefix=count_tokens(SYSTEM) if good else 0)
    print(f"  今天这一轮发送 {tokens_of(today)} token；桌上有「靠窗」吗？{'有' if '靠窗' in ''.join(m['content'] for m in today) else '没有'}")
    print("  🐼 " + reply)
    return meter


def snowball():
    """第 15 节：如果什么都不收拾，每轮把全部历史原样再发一遍，每轮发送量会越滚越大。"""
    msgs, sizes = [{"role": "system", "content": SYSTEM}], []
    for m in history():
        msgs.append(m)
        if m["role"] == "assistant":
            sizes.append(tokens_of(msgs))
    total = sum(sizes)
    print(f"\n（对照）完全不收拾：第 1 轮发 {sizes[0]} token，第 {len(sizes)} 轮发 {sizes[-1]} token，"
          f"累计 {total} token——前面的内容被重复付费了 {total - tokens_of(msgs)} token")


def main():
    if "--reset" in sys.argv:
        os.path.exists(MEMORY_FILE) and os.remove(MEMORY_FILE)
        print("长期记忆已清空")
    elif "--memory" in sys.argv:
        print(json.dumps(Memory().items, ensure_ascii=False, indent=1))
    elif "--ask" in sys.argv:
        q = " ".join(sys.argv[sys.argv.index("--ask") + 1:]) or "上海住宿每晚上限"
        for h in retrieve(build_index(), q, k=3):
            print(f"[{h['出处']}] {h['内容']}")
    else:
        if os.path.exists(MEMORY_FILE):
            os.remove(MEMORY_FILE)
        a, b = run(good=False), run(good=True)
        print("\n========== 账单（示意价格） ==========")
        for m in (a, b):
            sent = sum(i for i, _, _ in m.rounds)
            print(f"  {m.name}：{len(m.rounds)} 轮，累计发送 {sent} token，约 ￥{m.total():.4f}")
        print(f"  做法 B 约为做法 A 的 {b.total() / a.total():.0%}")
        snowball()
        print("\n========== 记忆要能改、能删 ==========")
        mem = Memory()
        mem.remember("邮箱", "老板邮箱 old-boss@company.example", "我老板邮箱是 old-boss@company.example")
        mem.remember("邮箱", "老板邮箱 new-boss@company.example", "我换老板了，新老板邮箱是 new-boss@company.example")
        mem.forget("邮箱")


if __name__ == "__main__":
    main()
