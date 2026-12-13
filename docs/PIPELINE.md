# 制作流程

渲染工具用的是 [lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) 的 `core/render`（无头浏览器逐帧截图）和 `core/audio`（拨弦乐器物理模型、音效）。下文用 `$LIB` 表示它的目录，`$EP` 表示某一期的目录。

```sh
git clone https://github.com/lemomo-ai/lemo-opuscar ~/lemo-opuscar
cd ~/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps music
```

## 1. 脚本：`narration.py`

- 按章节分组，每句一行。1 分 50 秒左右大约 22 句。
- 口语化，一句只讲一件事，关键词放在句子里容易重读的位置。
- `SPOKEN` 写读法替换（比如 `list_dir` 读成 `list dir`），字幕上仍显示原文。

## 2. 配音：`tts_take.py`

```sh
cd $EP && MINIMAX_API_KEY=... python3 tts_take.py   # → take.mp3 + take_subs.json
```

- **整条一次合成**，比逐句合成语气连贯得多。
- 句间停顿 `<#0.15#>`，章节间停顿 `<#0.35#>`。
- 开启 `subtitle_enable` 后接口会返回每句的时间戳。注意它按「。」切分，段数可能和句数不一致，所以按文字去匹配，不要按序号一一对应。
- 多音字读错时，在 `narration.py` 里加 `PRON = ["少而清楚/(shao3)(er2)(qing1)(chu3)"]`，会作为 MiniMax 的 `pronunciation_dict` 传过去。写词组而不是单字，避免把别处的同一个字也改掉。
- API Key 只放环境变量，**不要提交进仓库**。

## 3. 时间点：`build_data.py`

```sh
cd $EP && python3 build_data.py   # → cues.json / subs.json / env.json
```

- `cues.json`：动画节拍。`at(句号, '某个词')` 按这个词在句中的字符位置，估算它被念出来的时刻。所有动画都挂在这些 cue 上，换配音后只要重跑这一步。
- `subs.json`：字幕行。长句在最靠近中间的逗号处折成两条，并带关键词列表（显示为红色）。
- `env.json`：30fps 的音量包络，驱动熊猫嘴巴开合。

## 4. 页面：`index.html`

遵循 lemo 的页面约定：`window.DUR`、`window.render(t)`、`window.READY`。

- `allScenes`：`[开始时间, 场景函数, 转场类型, 转场时长]`。
- 场景里用 `setPanda({...})` 设置熊猫的表情和手臂（姿势用 `poseAt([[t, POSE.x], ...], t)` 做带回弹的过渡），用 `setFront(fn)` 画挡在熊猫前面的东西（比如桌子）。
- `CHAPTERS`：章节号、名称和背景大字。

先抽几帧检查，再渲整片：

```sh
cd $LIB && node core/render/still.mjs $EP 10.2 47.6 93.6     # → $EP/stills/t_*.jpg
cd $LIB && node core/render/video.mjs $EP --fps 30 --workers 2 --out $EP/out/video.mp4
```

## 5. 混音：`mix.py`

```sh
cd $LIB && .venv/bin/python $EP/mix.py $EP     # → $EP/mix.wav
```

配乐、音效按 cue 自动排布，人声出现时压低音乐，加房间混响。

## 6. 合成：`mux.sh`

```sh
cd $EP && ./mux.sh out/video.mp4 mix.wav out/final.mp4
```

两遍 loudnorm 标准化到 −14 LUFS，AAC 192k。lemo 自带的 mux.sh 需要 ffmpeg 7，这个脚本在 ffmpeg 6 上也能跑。

## 检查清单

- [ ] 每个场景信息最多的那一刻抽一帧看：有没有重叠、出画、内容离熊猫太远
- [ ] 熊猫手臂每个姿势都有定义（漏掉一个会导致手消失）
- [ ] 新增汉字是否在 ZK 字体子集里；英文没有用 ZK
- [ ] 字幕和配音对得上
- [ ] 成片响度 −14 LUFS

- 第 3 集读音修正：「越长越好」用 PRON 锁成 chang2；RAG 不拆字母，SPOKEN 写成 `'RAG': 'Rag'`，让它整词读，字幕里再换回 RAG。
