"""熊猫小课 Agent 开发篇 第 7 集配套代码：照着 mini-swe-agent 的结构，写一个我们自己的小循环。

结构和 mini-swe-agent v2 的 agents/default.py 一一对应：run() → step() → query() + execute_actions()。
模型用「照剧本演」的假模型代替，不需要 API Key；命令是真的，在一个临时目录里用 bash 跑。

  python mini_loop.py
"""
import json
import subprocess
import tempfile
from pathlib import Path

DONE = "COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT"   # 和 mini-swe-agent 一样：约定一条结束命令


class FormatError(Exception): ...


class FakeModel:
    """照剧本回答的假模型。第 2 步故意回一个格式不对的回复，演示「把错误告诉它」。"""
    SCRIPT = [
        "先看看有什么文件。\n```bash\nls\n```",
        "我直接改吧（忘了写代码块）",
        "格式错了，重来。\n```bash\ncat greet.py\n```",
        "把 Hello 改成 你好。\n```bash\npython3 -c \"import pathlib; p = pathlib.Path('greet.py'); p.write_text(p.read_text().replace('Hello', '你好'))\" && python3 greet.py\n```",
        "输出很长的命令，看看会被截断成什么样。\n```bash\nseq 1 5000\n```",
        f"改好了，提交。\n```bash\necho {DONE}\n```",
    ]

    def __init__(self):
        self.i = 0

    def query(self, messages):
        reply = self.SCRIPT[self.i]; self.i += 1
        if "```bash" not in reply:
            raise FormatError(reply)
        return {"role": "assistant", "content": reply, "command": reply.split("```bash\n")[1].split("\n```")[0]}


class Agent:
    def __init__(self, model, cwd, step_limit=10, max_format_errors=3, out=None):
        self.model, self.cwd, self.step_limit, self.max_format_errors, self.out = model, cwd, step_limit, max_format_errors, out
        self.messages, self.n_calls, self.format_errors = [], 0, 0

    def run(self, task):                                      # 第 1 集的那个圈
        self.messages = [{"role": "system", "content": "你只有一个工具：bash。"}, {"role": "user", "content": task}]
        while self.messages[-1]["role"] != "exit":
            try:
                self.step(); self.format_errors = 0
            except FormatError as e:                          # 第 1 集：错误回传给模型
                self.format_errors += 1
                self.messages.append({"role": "user", "content": f"格式不对：要用 ```bash 代码块写一条命令。你的回复是：{e}"})
                if self.format_errors >= self.max_format_errors:
                    self.messages.append({"role": "exit", "content": "连续格式错误，停下"})
            finally:
                self.save()                                   # 第 6 集：每走一步都存记录
        return self.messages[-1]["content"]

    def step(self):
        return self.execute(self.query())

    def query(self):
        if self.n_calls >= self.step_limit:                   # 第 2 集：刹车
            self.messages.append({"role": "exit", "content": "步数用完"}); raise StopIteration
        self.n_calls += 1
        msg = self.model.query(self.messages)
        self.messages.append(msg)
        return msg

    def execute(self, msg):
        p = subprocess.run(msg["command"], shell=True, cwd=self.cwd, capture_output=True, text=True, timeout=30)
        out = p.stdout + p.stderr                             # 每条命令一个新进程，互不影响
        if out.strip().splitlines()[:1] == [DONE]:
            self.messages.append({"role": "exit", "content": "提交"}); return
        if len(out) > 1000:                                   # 第 3 集：输出太长只留头尾（mini-swe-agent 是 10000 / 各 5000）
            out = out[:500] + f"\n……省略 {len(out) - 1000} 个字符，请换个更精确的命令……\n" + out[-500:]
        self.messages.append({"role": "user", "content": f"<returncode>{p.returncode}</returncode>\n{out}"})

    def save(self):
        if self.out:
            Path(self.out).write_text(json.dumps(self.messages, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as d:
        Path(d, "greet.py").write_text('print("Hello")\n')
        traj = Path(d, "trajectory.json")
        agent = Agent(FakeModel(), d, out=traj)
        try:
            result = agent.run("把 greet.py 的问候语改成中文")
        except StopIteration:
            result = agent.messages[-1]["content"]
        for m in agent.messages:
            text = m["content"].replace("\n", " ⏎ ")
            print(f"[{m['role']:<9}] {text[:110]}{'…' if len(text) > 110 else ''}")
        print(f"\n结束原因：{result}；一共问了模型 {agent.n_calls} 次；轨迹文件有 {len(json.loads(traj.read_text()))} 条记录")
        print("最后 greet.py 的内容：", Path(d, "greet.py").read_text().strip())
