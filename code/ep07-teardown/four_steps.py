"""熊猫小课 Agent 开发篇 第 7 集配套代码：拆 Agent 的四步法，做成一个搜索脚本。

给它一个 Agent 项目的目录，它按「循环、工具、刹车、记录」四步，各找出最可能相关的几个文件和代码行。
只用 Python 标准库，不需要安装任何东西；它只是帮你缩小范围，最后还是要你自己打开文件读。

  python four_steps.py                      # 不给目录：拆同目录下我们自己写的 mini_loop.py
  python four_steps.py ~/src/mini-swe-agent # 拆你克隆下来的任何一个 Agent 项目
  python four_steps.py ~/src/codex/codex-rs/core --top 4
"""
import os
import re
import sys
from collections import Counter

STEPS = {
    "① 循环": r"while True|\bloop\s*\{|def run\b|fn run_turn|def step\b|async fn run|for .* in range\(.*max_(steps|turns)",
    "② 工具": r"\btools?\s*=|BASH_TOOL|ToolSpec|tool_call|function_call|\"name\":\s*\"|def execute\b|subprocess\.(run|Popen)",
    "③ 刹车": r"step_limit|cost_limit|max_(turns|steps|retries)|timeout|LimitsExceeded|approval|confirm|sandbox|retry|backoff",
    "④ 记录": r"def save\b|trajectory|rollout|\.jsonl|json\.dumps|logger\.|tracing::|span|otel|write_text",
}
EXT = (".py", ".rs", ".ts", ".tsx", ".js", ".go", ".java")
SKIP = {".git", "node_modules", "target", "dist", "build", "vendor", "__pycache__", ".venv", "tests", "test"}


def scan(root):
    files = []
    if os.path.isfile(root):
        return [root]
    for d, subdirs, names in os.walk(root):
        subdirs[:] = [s for s in subdirs if s not in SKIP]
        files += [os.path.join(d, n) for n in names if n.endswith(EXT) and "_test" not in n and not n.startswith("test") and n != "tests.rs"]
    return files


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    top = int(sys.argv[sys.argv.index("--top") + 1]) if "--top" in sys.argv else 3
    if "--top" in sys.argv: args.remove(str(top))
    root = os.path.expanduser(args[0]) if args else os.path.join(os.path.dirname(os.path.abspath(__file__)), "mini_loop.py")
    files = scan(root)
    print(f"在 {root} 里找到 {len(files)} 个源码文件\n")
    for step, pat in STEPS.items():
        rx, hits, first = re.compile(pat), Counter(), {}
        for f in files:
            try:
                lines = open(f, encoding="utf-8", errors="ignore").read().splitlines()
            except OSError:
                continue
            for i, line in enumerate(lines, 1):
                if rx.search(line):
                    hits[f] += 1
                    first.setdefault(f, (i, line.strip()[:90]))
        print(step)
        if not hits:
            print("   （没找到，换个关键词试试）")
        for f, n in hits.most_common(top):
            i, line = first[f]
            print(f"   {os.path.relpath(f, root) if os.path.isdir(root) else os.path.basename(f)}  （{n} 处）  第 {i} 行：{line}")
        print()
    print("提示：分数最高的不一定就是答案。打开前一两个文件，找到「问模型 → 执行 → 再问模型」的那个圈，其他三步顺着它往外找。")


if __name__ == "__main__":
    main()
