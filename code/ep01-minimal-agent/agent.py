"""熊猫小课 Agent 篇 第 1 集配套代码：一个最小的 Agent。

视频里五节讲的东西，都在这一个文件里：
  第 1 节  while 循环：问模型 → 执行工具 → 把结果交回去 → 再问
  第 2 节  工具调用：模型只是写了一张「调用单」（JSON），真正执行的是这里的代码
  第 3 节  工具说明书：TOOLS 里的 description 和参数，是写给模型看的
  第 4 节  校验：调用单先校验，不合格就把错误交回去，不执行
  第 5 节  出错处理：工具出错当成结果交回去；结果太长要截断

运行：
  python agent.py --mock                          # 不需要 API Key，用一个假模型演示整个循环
  python agent.py "这个目录里有几个 Python 文件？"   # 接真实模型，见 README
"""
import json
import os
import sys

MAX_ROUNDS = 20          # 第 1 节：兜底，最多问模型这么多轮
MAX_RESULT_CHARS = 4000  # 第 5 节：工具结果太长就截断

# ---------- 第 3 节：工具说明书，写给模型看 ----------
TOOLS = [
    {"type": "function", "function": {
        "name": "list_dir",
        "description": "列出某个目录里的文件和子目录。想知道目录里有什么时使用。不能读取文件内容，读内容请用 read_file。",
        "parameters": {"type": "object", "properties": {
            "path": {"type": "string", "description": "目录路径，例如 \".\" 表示当前目录"}},
            "required": ["path"]}}},
    {"type": "function", "function": {
        "name": "read_file",
        "description": "读取一个文本文件的内容。只在知道文件名之后使用；不知道有哪些文件时，先用 list_dir。",
        "parameters": {"type": "object", "properties": {
            "path": {"type": "string", "description": "文件路径，例如 \"agent.py\""}},
            "required": ["path"]}}},
]


# ---------- 真正干活的函数 ----------
def list_dir(path):
    return "\n".join(sorted(os.listdir(path)))


def read_file(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


FUNCS = {"list_dir": list_dir, "read_file": read_file}


# ---------- 第 2、4、5 节：执行一张调用单 ----------
def run_tool(call):
    name = call.function.name
    if name not in FUNCS:                                   # 第 4 节：工具名不存在
        return f"错误：没有叫 {name} 的工具。可用的工具：{', '.join(FUNCS)}"
    try:
        args = json.loads(call.function.arguments or "{}")  # 第 2 节：参数是一段 JSON 字符串，要自己解析
    except json.JSONDecodeError as e:                       # 第 4 节：JSON 不完整
        return f"错误：参数不是合法的 JSON（{e}），请重新生成这次调用。"
    if not isinstance(args.get("path"), str):               # 第 4 节：缺字段
        return "错误：缺少字符串参数 path。"
    try:
        result = FUNCS[name](**args)
    except FileNotFoundError:                               # 第 5 节：能修的错，交回给模型
        here = ", ".join(sorted(os.listdir(".")))
        return f"错误：找不到 {args['path']}。当前目录有：{here}"
    except Exception as e:                                  # 其他工具错误，也当成结果交回去
        return f"错误：{type(e).__name__}: {e}"
    if len(result) > MAX_RESULT_CHARS:                      # 第 5 节：结果太长就截断，并告诉模型
        result = result[:MAX_RESULT_CHARS] + f"\n……（已截断，共 {len(result)} 个字符，只显示前 {MAX_RESULT_CHARS} 个）"
    return result


# ---------- 第 1 节：Agent 就是一个 while 循环 ----------
def agent(question, model):
    messages = [
        {"role": "system", "content": "你是一个帮用户查看本地项目的助手。需要时使用工具，回答要简短。"},
        {"role": "user", "content": question},
    ]
    for round_no in range(1, MAX_ROUNDS + 1):
        msg = model(messages, TOOLS)                        # 问模型：对话历史 + 工具清单
        messages.append(msg)
        if not msg.tool_calls:                              # 不再写调用单 = 正常结束
            return msg.content
        for call in msg.tool_calls:                         # 可能一次写了好几张调用单
            result = run_tool(call)                         # 真正动手的是这里的代码
            print(f"[第 {round_no} 轮] {call.function.name}({call.function.arguments}) → {result[:60]!r}")
            messages.append({"role": "tool", "tool_call_id": call.id, "content": result})  # 同一个 ID 交回去
    return f"超过 {MAX_ROUNDS} 轮还没结束，强制停止。"     # 兜底


# ---------- 模型：真实的 OpenAI 兼容接口，或者一个假模型 ----------
def real_model():
    from openai import OpenAI   # pip install openai；任何 OpenAI 兼容的服务都可以
    client = OpenAI(base_url=os.environ.get("OPENAI_BASE_URL"), api_key=os.environ["OPENAI_API_KEY"])
    name = os.environ.get("MODEL", "gpt-4o-mini")

    def call(messages, tools):
        return client.chat.completions.create(model=name, messages=messages, tools=tools).choices[0].message
    return call


def mock_model():
    """一个照剧本演的假模型，用来不花钱地看清循环怎么转。"""
    from types import SimpleNamespace as NS
    script = iter([
        [("call_1", "read_file", '{"path": "main.py"}')],    # 先猜入口是 main.py（不存在，演示第 5 节）
        [("call_2", "list_dir", '{"path": "."}')],           # 看到错误信息后，改成先列目录
        None,                                                 # 最后给出答案
    ])

    def call(messages, tools):
        step = next(script)
        if step is None:
            files = messages[-1]["content"].split("\n")
            n = sum(f.endswith(".py") for f in files)
            return NS(role="assistant", content=f"这个目录里有 {n} 个 Python 文件。", tool_calls=None)
        calls = [NS(id=i, type="function", function=NS(name=n, arguments=a)) for i, n, a in step]
        return NS(role="assistant", content=None, tool_calls=calls)
    return call


if __name__ == "__main__":
    if "--mock" in sys.argv:
        print(agent("这个目录里有几个 Python 文件？", mock_model()))
    else:
        question = " ".join(a for a in sys.argv[1:]) or "这个目录里有几个 Python 文件？"
        print(agent(question, real_model()))
