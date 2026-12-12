"""Timeline + scene drawing for episode 01."""
import json, math, re
from gfx import *
from script import SCENES

FPS = 30
LEAD, GAP, TAIL = 0.5, 0.35, 0.8

# ---------- timeline ----------
AUDIO = json.load(open("audio.json"))
TL = []  # per scene: dict(start, dur, sents=[(t0, dur, text)])
_t = 0.0
for si, (name, sents) in enumerate(SCENES):
    items = [a for a in AUDIO if a["scene"] == si]
    local, out = LEAD, []
    for a in items:
        out.append((local, a["dur"], a["text"]))
        local += a["dur"] + GAP
    dur = local - GAP + TAIL + (1.2 if si == len(SCENES) - 1 else 0)
    dur = round(dur * FPS) / FPS
    TL.append(dict(name=name, start=_t, dur=dur, sents=out))
    _t += dur
TOTAL = _t

# ---------- captions ----------
def chunks(sentence):
    parts = [p for p in re.split(r"(?<=[，。：；？！])", sentence) if p]
    out, cur = [], ""
    for p in parts:
        if cur and len(cur) + len(p) > 22:
            out.append(cur); cur = p
        else:
            cur += p
    if cur:
        out.append(cur)
    return out

def caption(c, scene, t):
    for t0, d, s in scene["sents"]:
        if t0 - 0.05 <= t < t0 + d + 0.25:
            cs = chunks(s)
            total = sum(len(x) for x in cs)
            acc = t0
            for x in cs:
                dd = d * len(x) / total
                if t < acc + dd or x is cs[-1]:
                    shown = x.rstrip("，。：；")
                    w = text_w(shown, "medium", 42)
                    rrect(c, 960 - w / 2 - 28, 978, w + 56, 70, r=14, fill=(0, 0, 0), alpha=0.55)
                    text(c, shown, 960, 1013, 42, C["text"], "medium", "center")
                    return
                acc += dd

def chrome(c, si):
    c.clear(skia.Color(*C["bg"]))
    # subtle grid
    p = paint(C["line"], 0.25, stroke=1, cap=False)
    for x in range(0, W, 80):
        c.drawLine(x, 0, x, H, p)
    for y in range(0, H, 80):
        c.drawLine(0, y, W, y, p)
    rrect(c, 60, 44, 14, 40, r=4, fill=C["cyan"])
    text(c, "Agent 概念小课", 92, 64, 28, C["text"], "bold")
    text(c, "01 · Agent Loop", 300, 64, 28, C["muted"], "sans")

# ---------- scenes ----------
def S(scene, i):
    return scene["sents"][i][0]

def sc_hook(c, t, sc):
    s1 = S(sc, 1)
    k = prog(t, s1, 0.8)
    # phase A: "Agent" with three abilities
    a = prog(t, 0.2, 0.6) * (1 - k)
    size = 170 - 90 * k
    y = 430 - 270 * k
    text(c, "Agent", 960, y, int(size), mix(C["text"], C["muted"], k), "bold", "center",
         alpha=max(a, 0.9 * k))
    for i, (lab, col, x, yy) in enumerate([("查资料", C["blue"], 560, 640), ("改代码", C["purple"], 960, 700),
                                            ("跑命令", C["orange"], 1360, 640)]):
        ai = prog(t, 0.9 + 0.55 * i, 0.45) * (1 - k)
        xx = x + (960 - x) * k
        chip(c, lab, xx, yy - 40 * k, col, ai, size=40)
    # phase B: while True + rotating loop
    if k > 0:
        ang = (t - s1) * 120
        arc_arrow(c, 960, 600, 380, ang, ang + 300 * k, C["cyan"], k, k=1, width=6)
        f = font("monob", 96)
        w = f.measureText("while True:")
        x0 = 960 - w / 2
        m = f.getMetrics(); base = 600 - (m.fAscent + m.fDescent) / 2
        c.drawString("while", x0, base, f, paint(C["orange"], k))
        c.drawString("True:", x0 + f.measureText("while "), base, f, paint(C["purple"], k))

LOOP_NODES = [  # (cx, cy, title, sub, color, angle)
    (960, 250, "发送", "对话历史 + 工具清单", C["blue"], -90),
    (1250, 520, "模型回复", "答案，或工具调用单", C["purple"], 0),
    (960, 790, "执行工具", "结果追加进历史", C["orange"], 90),
    (670, 520, "再问一次", "回到第一步", C["cyan"], 180),
]

def sc_loop(c, t, sc):
    cx, cy, R = 960, 520, 270
    base = prog(t, 0.1, 0.5)
    c.drawCircle(cx, cy, R, paint(C["line"], 0.7 * base, stroke=3))
    active = -1
    for i in range(4):
        if t >= S(sc, i + 1):
            active = i
    # arcs between nodes, drawn as the next step starts
    for i in range(4):
        a0, a1 = LOOP_NODES[i][5] + 22, LOOP_NODES[(i + 1) % 4][5] + 360 * (i == 3) - 22
        kk = prog(t, S(sc, (i + 1) % 4 + 1) if i < 3 else S(sc, 4) + 1.2, 0.8)
        arc_arrow(c, cx, cy, R, a0, a1, C["text"], 0.85, kk, width=5)
    for i, (x, y, ti, sub, col, _) in enumerate(LOOP_NODES):
        on = prog(t, S(sc, i + 1), 0.4)
        hot = 1.0 if active == i else 0.0
        bw, bh = 380, 124
        glow(c, x - bw / 2, y - bh / 2, bw, bh, 22, col, hot * on)
        rrect(c, x - bw / 2, y - bh / 2, bw, bh, 22, fill=C["panel"], alpha=base)
        rrect(c, x - bw / 2, y - bh / 2, bw, bh, 22, stroke=mix(C["line"], col, on), sw=3, alpha=base)
        c.drawCircle(x - bw / 2 + 46, y, 24, paint(mix(C["dim"], col, on), base))
        text(c, str(i + 1), x - bw / 2 + 46, y, 30, C["bg"], "bold", "center", alpha=base)
        tc = mix(C["muted"], C["text"], on)
        text(c, ti, x - bw / 2 + 88, y - 22, 36, tc, "bold", alpha=base)
        text(c, sub, x - bw / 2 + 88, y + 26, 26, mix(C["dim"], C["muted"], on), "sans", alpha=base)
    # exit branch from node 2
    ke = prog(t, S(sc, 2) + 2.2, 0.7)
    arrow(c, 1440, 520, 1560, 520, C["green"], 1, ke, width=5)
    if ke > 0.6:
        chip(c, "直接回答 → 结束", 1575, 520, C["green"], prog(t, S(sc, 2) + 2.6, 0.4), size=28, center=False)

MSGS = [
    ("user", C["blue"], "这个目录里有几个 Python 文件？", None),
    ("assistant", C["purple"], 'tool_calls: list_dir(path=".")', "id: call_1"),
    ("tool", C["orange"], "agent.py  utils.py  test_agent.py  README.md", "tool_call_id: call_1"),
    ("assistant", C["purple"], "一共 3 个 Python 文件。", "tool_calls: 无"),
]

def sc_example(c, t, sc):
    x0, y0, w, h, g = 150, 150, 1080, 150, 22
    text(c, "messages", x0, 118, 30, C["muted"], "mono")
    for i, (role, col, body, meta) in enumerate(MSGS):
        k = prog(t, S(sc, i) + 0.25, 0.5)
        if k <= 0:
            continue
        y = y0 + i * (h + g)
        dx = 60 * (1 - k)
        rrect(c, x0 + dx, y, w, h, 18, fill=C["panel"], alpha=k)
        rrect(c, x0 + dx, y, 8, h, 4, fill=col, alpha=k)
        text(c, role, x0 + dx + 36, y + 38, 26, col, "monob", alpha=k)
        mono = role != "user" and not body.startswith("一共")
        if mono:
            text(c, body, x0 + dx + 36, y + 96, 30, C["text"], "mono", alpha=k)
        else:
            text(c, body, x0 + dx + 36, y + 96, 36, C["text"], "medium", alpha=k)
        if meta:
            hl = "call_1" in meta and t >= S(sc, 2)
            text(c, meta, x0 + dx + w - 36, y + 38, 26, C["cyan"] if hl else C["muted"], "mono" if meta.isascii() else "medium", "right", alpha=k)
    # id link between card 2 and 3
    kl = prog(t, S(sc, 2) + 1.0, 0.6)
    if kl > 0:
        xr = x0 + w + 30
        ya, yb = y0 + 1 * (h + g) + 38, y0 + 2 * (h + g) + 38
        c.drawLine(x0 + w - 10, ya, xr, ya, paint(C["cyan"], kl, stroke=3))
        c.drawLine(xr, ya, xr, ya + (yb - ya) * kl, paint(C["cyan"], kl, stroke=3))
        if kl > 0.95:
            arrow(c, xr, yb, x0 + w - 10, yb, C["cyan"], 1, 1, width=3)
    # right status panel
    rx = 1360
    rnd = 0 if t < S(sc, 1) else (1 if t < S(sc, 3) else 2)
    if rnd:
        text(c, "轮次", rx, 250, 30, C["muted"], "medium")
        text(c, f"第 {rnd} 轮", rx, 330, 84, C["text"], "bold")
    steps = [(S(sc, 1), "模型 → 工具调用单", C["purple"]), (S(sc, 2), "程序 → 执行 list_dir", C["orange"]),
             (S(sc, 3), "模型 → 最终答案", C["purple"]), (S(sc, 3) + 3.6, "无工具调用 → 结束", C["green"])]
    for j, (ts, lab, col) in enumerate(steps):
        k = prog(t, ts + 0.3, 0.4)
        if k > 0:
            cur = j == max(i for i, s in enumerate(steps) if t >= s[0] + 0.3)
            chip(c, lab, rx, 470 + j * 90, col if cur else C["dim"], k, size=30, center=False)

CODE = [
    "def agent(task):",
    '    messages = [{"role": "user", "content": task}]',
    "    while True:",
    "        reply = llm(messages, tools=TOOLS)",
    "        messages.append(reply)",
    "        if not reply.tool_calls:",
    "            return reply.content",
    "        for call in reply.tool_calls:",
    "            result = run_tool(call.name, call.arguments)",
    '            messages.append({"role": "tool",',
    '                             "tool_call_id": call.id,',
    '                             "content": result})',
]

def code_panel(c, t, lines, hl, reveal=1.0, x=170, y=150, size=31, lh=46, morph=None):
    w = 1250
    h = lh * len(lines) + 90
    rrect(c, x, y, w, h, 20, fill=C["bg2"])
    rrect(c, x, y, w, h, 20, stroke=C["line"], sw=2)
    for i, col in enumerate([C["red"], C["yellow"], C["green"]]):
        c.drawCircle(x + 34 + i * 28, y + 30, 8, paint(col, 0.8))
    f = font("mono", size)
    m = f.getMetrics()
    n_show = reveal * len(lines)
    for i, s in enumerate(lines):
        a = clamp(n_show - i)
        if a <= 0:
            continue
        yy = y + 70 + i * lh
        on = hl.get(i + 1, 0)
        if on > 0:
            rrect(c, x + 8, yy - 4, w - 16, lh, 6, fill=C["cyan"], alpha=0.12 * on)
            rrect(c, x + 8, yy - 4, 5, lh, 2, fill=C["cyan"], alpha=on)
        base = yy + lh / 2 - (m.fAscent + m.fDescent) / 2 - 4
        text(c, str(i + 1), x + 62, yy + lh / 2 - 4, 24, C["dim"], "mono", "right", alpha=a)
        dim = bool(hl) and on == 0
        if morph and i + 1 in morph:
            old, new, km = morph[i + 1]
            code_line(c, old, x + 90, base, size, a * (1 - km), dim)
            code_line(c, new, x + 90, base, size, a * km, dim)
        else:
            code_line(c, s, x + 90, base, size, a, dim)
    return h

def sc_code(c, t, sc):
    reveal = prog(t, 0.2, max(0.5, S(sc, 1) - 0.4))
    hl = {}
    for si, rng in [(1, (4, 5)), (2, (6, 7)), (3, (8, 12))]:
        k = prog(t, S(sc, si), 0.3) * (1 - (prog(t, S(sc, si + 1), 0.3) if si < 3 else 0))
        for ln in range(rng[0], rng[1] + 1):
            hl[ln] = max(hl.get(ln, 0), k)
    hl = {k: v for k, v in hl.items() if v > 0.01}
    code_panel(c, t, CODE, hl, reveal)

SCENE_FN = {"hook": sc_hook, "loop": sc_loop, "example": sc_example, "code": sc_code}

def draw(fr, si, t):
    c = fr.c
    sc = TL[si]
    chrome(c, si)
    fade = min(1.0, t / 0.35, (sc["dur"] - t) / 0.3)
    c.saveLayerAlpha(None, int(255 * clamp(fade)))
    SCENE_FN[sc["name"]](c, t, sc)
    c.restore()
    caption(c, sc, t)
