# 第 7 集配套代码：拆一个真实的 Agent

这一集拆了两个开源 Agent：小的 [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent)（MIT），大的 [Codex](https://github.com/openai/codex)（Apache-2.0）。下面的链接都锁定在视频用的版本上：mini-swe-agent `04d809c`（v2.4.6），Codex `74d685f`（2026-12-15）。项目更新很快，你打开最新版时，文件名和行号可能已经变了，这正是视频里说的「文档会过时，代码才是准的」。

不需要 API Key，也不需要安装任何东西：

```sh
cd code/ep07-teardown
python mini_loop.py                         # 照着 mini-swe-agent 的结构写的小循环，假模型 + 真 bash
python four_steps.py                        # 四步法搜索脚本：默认拆 mini_loop.py
python four_steps.py ~/src/mini-swe-agent   # 拆你自己克隆的任何 Agent 项目
```

| 文件 | 看什么 |
|---|---|
| `mini_loop.py` | `run()` → `step()` → `query()` + `execute()`，和 mini-swe-agent 的 `agents/default.py` 一一对应：步数上限、约定的结束命令、格式错误回传（连错三次就停）、每条命令一个新进程、输出太长只留头尾、每步存轨迹文件 |
| `four_steps.py` | 按「循环、工具、刹车、记录」四步，用关键词在项目里找出最可能相关的文件和行。只是帮你缩小范围，最后还是要自己打开读 |

## 源码导读：前六集的零件在哪

### mini-swe-agent（小）

| 零件 | 文件 | 说明 |
|---|---|---|
| 循环（第 1 集） | [agents/default.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/agents/default.py#L88-L157) | `run()` 里一个 `while True`，`step()` = `query()` + `execute_actions()` |
| 唯一的工具 bash | [models/utils/actions_toolcall.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/models/utils/actions_toolcall.py#L11-L27) | v2 默认用原生工具调用；纯文本格式见 `mini_textbased.yaml` |
| 每条命令一个进程 | [environments/local.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/environments/local.py) | `subprocess.Popen`，超时杀掉整个进程组 |
| 结束命令 | [environments/local.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/environments/local.py#L45-L56) | 输出第一行是 `COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT` 就提交 |
| 刹车（第 2 集） | [agents/default.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/agents/default.py#L19-L35) | 步数、花费、时间三种上限；连续 3 次格式错误退出 |
| 输出太长（第 3 集） | [config/mini.yaml](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/config/mini.yaml) | 超过 10000 字符只留头尾各 5000，并提醒换命令 |
| 人来确认（第 5 集） | [agents/interactive.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/agents/interactive.py) | confirm / yolo / human 三种模式 |
| 轨迹（第 6 集） | [agents/default.py](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/src/minisweagent/agents/default.py#L159-L190) | 每一步都 `save()`；回看用 `run/utilities/inspector.py` |
| 文档和代码不一致 | [docs/advanced/v2_migration.md](https://github.com/SWE-agent/mini-swe-agent/blob/04d809ceab9df28f9adaed044884180159172930/docs/advanced/v2_migration.md) | README、FAQ 还写「不用工具调用接口」，迁移文档写明 v2 默认改用 |

### Codex（大，路径都在 `codex-rs/` 下）

| 零件 | 文件 | 说明 |
|---|---|---|
| 循环（第 1 集） | [core/src/session/turn.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/session/turn.rs#L221-L235) | `run_turn` 上面的注释：要调用工具就执行、发回结果、进入下一轮；只回一段话就结束 |
| 工具（第 1 集） | [core/src/tools/handlers/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/handlers) | 执行命令、`apply_patch` 改文件、`view_image` 等 |
| 审批（第 2 集） | [protocol/src/protocol.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/protocol/src/protocol.rs#L1165-L1188) | `AskForApproval`：untrusted / on-request / granular / never |
| 沙箱（第 2、4 集） | [protocol/src/protocol.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/protocol/src/protocol.rs#L1252) | `SandboxPolicy`：只读 / 只能写工作区 / 完全放开；实现在 `linux-sandbox/`、`sandboxing/src/seatbelt.rs`、`windows-sandbox-rs/` |
| 被拦后再问 | [core/src/tools/orchestrator.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/orchestrator.rs) | 审批、选沙箱、沙箱拒绝后重试 |
| 重试（第 2 集） | [async-utils/src/backoff.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/async-utils/src/backoff.rs) | 从 200 毫秒起每次翻倍，带一点随机抖动 |
| 审查员 | [core/src/guardian/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/guardian) | 另一个模型按 [风险规则](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/prompts/templates/guardian/policy.md) 审动作 |
| 说明书（第 3 集） | [core/src/agents_md.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/agents_md.rs) | 从项目根目录到当前目录的 AGENTS.md 依次拼接，默认上限 32 KiB |
| 压缩（第 3 集） | [prompts/templates/compact/prompt.md](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/prompts/templates/compact/prompt.md) | 让模型写交接摘要：进度、关键决定、剩下的事 |
| MCP（第 4 集） | [codex-mcp/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/codex-mcp)、[rmcp-client/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/rmcp-client) | 接 MCP 服务器 |
| Skills（第 4 集） | [skills/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/skills) | 读 SKILL.md 技能包 |
| 工具太多（第 4 集） | [core/src/tools/handlers/tool_search_spec.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/handlers/tool_search_spec.rs) | `tool_search`：对延后加载的工具做 BM25 搜索 |
| 计划（第 5 集） | [core/src/tools/handlers/plan_spec.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/handlers/plan_spec.rs) | `update_plan` |
| 子 Agent（第 5 集） | [core/src/tools/handlers/multi_agents_spec.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/handlers/multi_agents_spec.rs) | `spawn_agent` / `send_input` / `close_agent` |
| 停下来问（第 5 集） | [core/src/tools/handlers/request_user_input_spec.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/handlers/request_user_input_spec.rs) | `request_user_input` |
| 会话记录（第 6 集） | [rollout/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/rollout) | 每次会话一个 JSONL 文件，放在 `sessions` 目录 |
| OpenTelemetry（第 6 集） | [otel/](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/otel) | |
| 工具并行（第 6 集） | [core/src/tools/parallel.rs](https://github.com/openai/codex/blob/74d685f14c11ba00b6e2b53e727348cf23be168d/codex-rs/core/src/tools/parallel.rs) | 支持并行的工具调用可以同时跑 |

## 思考题答案：挑一个你常用的开源 Agent，按四步法找到它的循环、工具、刹车和记录

没有标准答案，每个项目都不一样。给两个提示：

- 先用 `four_steps.py` 跑一遍缩小范围，再顺着「循环」那个文件往外读：循环里调用了什么来执行工具，就去那里找工具；循环在什么条件下 break 或 return，那就是刹车；每轮结束时写了什么文件或日志，那就是记录。
- 刹车不只看「停」，还要看「问人」和「出错」：有没有审批、确认、沙箱；工具报错时，错误是回给模型，还是直接抛出来。

拿 mini-swe-agent 做例子：循环在 `agents/default.py` 的 `run()`；工具是 `actions_toolcall.py` 里唯一的 `bash`；刹车是 `AgentConfig` 的三种上限、连续格式错误、`interactive.py` 的确认模式；记录是每步的 `save()` 和 `inspector.py`。
