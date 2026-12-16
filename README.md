# 熊猫小课 · panda-agent

主角是一只叫**黑白**的 Q 版熊猫。

用一只 Q 版熊猫，把 AI Agent 开发里的核心概念讲清楚的科普短视频系列。

- **给自己**：做一期视频，就把一个概念真正吃透。
- **给别人**：帮正在学 AI Agent 开发的同学少走弯路。

整个系列的画面全部用代码绘制（Canvas 2D），配音用 MiniMax，配乐和音效用代码合成。

## 已完成

| 节 | 主题 | 时长 | 目录 |
|---|---|---|---|
| S1-01 | Agent 其实是一个 while 循环 | 1:54 | [episodes/01-agent-loop](episodes/01-agent-loop) |
| S1-02 | 模型是怎么「调用」工具的？ | 1:37 | [episodes/s1-02-function-calling](episodes/s1-02-function-calling) |
| S1-03 | 工具说明书怎么写 | 1:24 | [episodes/s1-03-tool-descriptions](episodes/s1-03-tool-descriptions) |
| S1-04 | 模型输出不合格怎么办 | 1:24 | [episodes/s1-04-validate-and-repair](episodes/s1-04-validate-and-repair) |
| S1-05 | 工具出错了怎么办 | 1:27 | [episodes/s1-05-tool-errors](episodes/s1-05-tool-errors) |

## Agent 开发篇：七集全部完成（2026-12-15）

循环 → 保险 → 记性 → 连接 → 分工 → 上线 → 收官。每集一个目录（`agent-ep01`～`agent-ep07`，含全部分段素材、封面和发布包），配套代码在 [code/](code)，逐句文案在 [docs/](docs)，路线见 [docs/ROADMAP.md](docs/ROADMAP.md)。合成整集：进入对应目录，按 README 里的 ffmpeg 命令拼接 `list.txt`。

## Agent 篇 · 第 1 集

见 [agent-ep01/](agent-ep01)：「循环里的零件」，开场 + 5 节 + 回顾，8 分 52 秒，附 B 站分段章节。主角熊猫叫**黑白**。

## Agent 篇 · 第 2 集

见 [agent-ep02/](agent-ep02)：「五道保险」，事故现场 + 5 节 + 事故重演，6 分 10 秒。

## Agent 开发篇 · 第 3 集

见 [agent-ep03/](agent-ep03)：「记性」，上下文窗口、收拾上下文、长期记忆、RAG、成本，6 分 4 秒。

## Agent 开发篇 · 第 4 集

见 [agent-ep04/](agent-ep04)：「连接」，MCP、工具太多怎么办、Skills、写代码跑代码、联网搜索，9 分 18 秒。

## Agent 开发篇 · 第 5 集

见 [agent-ep05/](agent-ep05)：「分工」，工作流还是 Agent、规划、多 Agent 与子 Agent、人在回路、长任务，8 分 36 秒。


## Agent 开发篇 · 第 6 集

见 [agent-ep06/](agent-ep06)：「上线」，评测集、模型当裁判、追踪、快便宜好、上线前的检查清单，8 分 14 秒。


## Agent 开发篇 · 第 7 集

见 [agent-ep07/](agent-ep07)：「收官」，拆 mini-swe-agent 和 Codex：骨架、同一个循环、零件对照表、取舍、四步法，8 分 02 秒。

## 仓库结构

```
docs/
  STYLE.md      画面风格：配色、版式、固定舞台、字幕、章节
  PANDA.md      熊猫形象设定（个人 IP）：比例、配色、动作库、道具
  PIPELINE.md   制作流程：脚本 → 配音 → 时间点 → 页面 → 渲染 → 混音 → 合成
  DECISIONS.md  风格是怎么定下来的：试过什么、为什么放弃
  ROADMAP.md    20 期规划
episodes/
  01-agent-loop/  第一期全部源文件和成片
assets/          设定参考图
```

## 新的一期从哪开始

1. 读 `docs/PIPELINE.md`，复制 `episodes/01-agent-loop` 作为模板。
2. 改 `narration.py`（脚本），跑 `tts_take.py` 出整条配音。
3. 改 `build_data.py` 里的时间点，改 `index.html` 里的场景。
4. 渲染、混音、合成。
