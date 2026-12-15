# 配套代码

每集一份能直接跑的最小代码，看完视频可以自己跑一遍验证。

| 集 | 目录 | 内容 |
|---|---|---|
| 第 1 集 · 循环里的零件 | [ep01-minimal-agent](ep01-minimal-agent) | 一个约 130 行的最小 Agent：while 循环、工具说明书、解析调用单、校验、错误回传、结果截断 |
| 第 2 集 · 五道保险 | [ep02-five-safeguards](ep02-five-safeguards) | 出差助手 + 假的订票/支付/邮件：重试与幂等、记账续跑、防打转、确认与预算、防注入；附思考题答案 |
| 第 3 集 · 记性 | [ep03-memory](ep03-memory) | 同一段对话两种做法对比：token 计数、截断/摘要/压缩、长期记忆文件、无依赖小 RAG、计费器；附思考题答案 |
| 第 4 集 · 连接 | [ep04-connect](ep04-connect) | MCP 式迷你服务器与客户端、工具分组与按需搜索、Skill 加载、沙箱里跑代码、假联网搜索；附思考题答案 |
| 第 5 集 · 分工 | [ep05-teamwork](ep05-teamwork) | 工作流 vs Agent、规划与重新规划、主 Agent 派子 Agent 并行、停下来问再接着做、后台任务记账与通知；附思考题答案 |
| 第 6 集 · 上线 | [ep06-ship](ep06-ship) | 迷你评测集（代码判分、多次试跑、改前改后对比）、偏心裁判与换顺序检查、仿 OpenTelemetry 的追踪器、大小模型对比、上线检查清单；附思考题答案 |
| 第 7 集 · 收官 | [ep07-teardown](ep07-teardown) | 仿 mini-swe-agent 结构的小循环（假模型 + 真 bash）、四步法搜索脚本、mini-swe-agent 与 Codex 源码导读（锁定版本链接）；附思考题答案 |

## 第 1 集：最小 Agent

```sh
cd code/ep01-minimal-agent

# 1. 不需要 API Key：用一个照剧本演的假模型，看循环怎么转
python agent.py --mock

# 2. 接真实模型：任何 OpenAI 兼容的接口都行
pip install openai
export OPENAI_API_KEY=你的key
export OPENAI_BASE_URL=服务地址      # 用 OpenAI 官方可以不设
export MODEL=模型名                 # 默认 gpt-4o-mini
python agent.py "这个目录里有几个 Python 文件？"
```

假模型的剧本：先猜入口是 `main.py` 去读，找不到，错误信息里列出了目录里的文件；下一轮改成 `list_dir`，最后数出有几个 `.py` 文件。和第 5 节演示的过程一样。

每跑一轮会打印出这一轮的调用单和结果的开头，例如：

```
[第 1 轮] read_file({"path": "main.py"}) → '错误：找不到 main.py。当前目录有：agent.py'
[第 2 轮] list_dir({"path": "."}) → 'agent.py'
这个目录里有 1 个 Python 文件。
```

可以动手试试：
- 把 `MAX_ROUNDS` 改成 1，看兜底怎么生效。
- 把 `read_file` 的 description 改成「读文件」，接真实模型，看它是不是更容易乱用工具。
- 把 `MAX_RESULT_CHARS` 改小，让它读一个大文件，看截断提示。
