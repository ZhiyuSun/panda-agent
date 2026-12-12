# 第 01 期 · Agent 其实是一个 while 循环

成片：[out/熊猫小课01-Agent其实是一个while循环.mp4](out/熊猫小课01-Agent其实是一个while循环.mp4)（1:56，1080p30，−14 LUFS）

## 这期讲什么

Agent 的核心是一个循环：把对话历史和工具清单发给模型 → 模型要么给出答案，要么写一张「调用单」 → 你的程序执行工具，把结果追加进历史 → 再问一次。

要点：
- 模型自己从不执行任何东西，真正动手的是你的代码，所以权限、人工确认、超时都应该在循环里控制。
- 正常停止条件是模型不再写调用单；必须再设一个最大轮数兜底。
- Anthropic 把「由模型决定下一步」的系统叫 Agent，和「步骤预先写死」的工作流区分开。

## 章节

| # | 章节 | 背景大字 | 画面 |
|---|---|---|---|
| 01 | Agent Loop | 循环 | 三张能力卡片 → 标题 → `while True:` |
| 02 | 像一个 worker | worker | 熊猫戴上安全帽坐在桌前 |
| 03 | 四步 | 四步 | 白板上逐步画出循环图 + 代码 |
| 04 | 举个例子 | 例子 | 熊猫举牌；messages 列表逐条出现 |
| 05 | 谁动手 | 动手 | LLM 只写调用单，代码块里的 `run_tool` 才是动手的地方 |
| 06 | 何时停 | 停 | 循环转盘、终点旗、MAX_ROUNDS |
| 07 | 工作流 vs Agent | 区分 | 两张对比卡 |
| 08 | 小结 | 循环 | 先找到它的 `while True:` + 下期预告 |

完整台词见 [narration.py](narration.py)。

## 文件

| 文件 | 说明 |
|---|---|
| `narration.py` | 脚本 |
| `tts_take.py` | 整条配音合成（需要环境变量 `MINIMAX_API_KEY`） |
| `take.mp3` / `take_subs.json` | 配音和句子时间戳 |
| `build_data.py` | 生成 `cues.json` / `subs.json` / `env.json` |
| `index.html` | 全部画面（Canvas 2D） |
| `mix.py` | 配乐 + 音效 + 人声混音 |
| `mux.sh` | 音画合成 + 响度标准化 |
| `fonts/` | ZCOOL KuaiLe 子集、JetBrains Mono（都是 OFL 许可） |

复现步骤见 [docs/PIPELINE.md](../../docs/PIPELINE.md)。

## 下期预告

模型到底是怎么调用工具的？（Function Calling）
