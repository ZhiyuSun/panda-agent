"""Drawing helpers on Skia: style tokens, text, boxes, arrows, code."""
import math, re
import numpy as np
import skia

W, H = 1920, 1080
CJK = "/usr/share/fonts/opentype/noto/NotoSansCJK-{}.ttc"
TF = {
    "sans": skia.Typeface.MakeFromFile(CJK.format("Regular"), 2),
    "medium": skia.Typeface.MakeFromFile(CJK.format("Medium"), 2),
    "bold": skia.Typeface.MakeFromFile(CJK.format("Bold"), 2),
    "mono": skia.Typeface.MakeFromFile("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"),
    "monob": skia.Typeface.MakeFromFile("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"),
}

def hexc(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

C = {k: hexc(v) for k, v in dict(
    bg="#0E131F", bg2="#141B2B", panel="#182033", line="#2A3550", text="#E8ECF4", muted="#8792A8",
    dim="#4A5570", cyan="#4FD1C5", orange="#F6AD55", purple="#B794F4", green="#68D391",
    red="#FC8181", blue="#63B3ED", yellow="#F6E05E").items()}

def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))

def ease(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)

def prog(t, start, dur=0.5):
    return ease((t - start) / dur) if dur > 0 else float(t >= start)

def mix(a, b, k):
    return tuple(a[i] + (b[i] - a[i]) * k for i in range(3))

def paint(color, alpha=1.0, stroke=0, cap=True):
    p = skia.Paint(AntiAlias=True)
    p.setColor(skia.Color(int(color[0]), int(color[1]), int(color[2]), int(255 * clamp(alpha))))
    if stroke:
        p.setStyle(skia.Paint.kStroke_Style)
        p.setStrokeWidth(stroke)
        if cap:
            p.setStrokeCap(skia.Paint.kRound_Cap)
            p.setStrokeJoin(skia.Paint.kRound_Join)
    return p

_fonts = {}
def font(kind, size):
    key = (kind, size)
    if key not in _fonts:
        f = skia.Font(TF[kind], size)
        f.setSubpixel(True)
        f.setEdging(skia.Font.Edging.kAntiAlias)
        _fonts[key] = f
    return _fonts[key]

def text_w(s, kind, size):
    return font(kind, size).measureText(s)

def text(c, s, x, y, size=36, color=C["text"], kind="sans", align="left", alpha=1.0):
    """y is the vertical center of the text line."""
    f = font(kind, size)
    w = f.measureText(s)
    if align == "center":
        x -= w / 2
    elif align == "right":
        x -= w
    m = f.getMetrics()
    baseline = y - (m.fAscent + m.fDescent) / 2
    c.drawString(s, x, baseline, f, paint(color, alpha))
    return w

def rrect(c, x, y, w, h, r=18, fill=None, stroke=None, sw=2, alpha=1.0):
    rect = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), r, r)
    if fill is not None:
        c.drawRRect(rect, paint(fill, alpha))
    if stroke is not None:
        c.drawRRect(rect, paint(stroke, alpha, stroke=sw))

def glow(c, x, y, w, h, r, color, alpha):
    if alpha <= 0:
        return
    p = paint(color, 0.55 * alpha)
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 22))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), r, r), p)

def arrowhead(c, x, y, ang, color, alpha, size=16):
    path = skia.Path()
    path.moveTo(x, y)
    path.lineTo(x - size * math.cos(ang - 0.45), y - size * math.sin(ang - 0.45))
    path.lineTo(x - size * math.cos(ang + 0.45), y - size * math.sin(ang + 0.45))
    path.close()
    c.drawPath(path, paint(color, alpha))

def arrow(c, x1, y1, x2, y2, color, alpha=1.0, k=1.0, width=4, head=True):
    if k <= 0:
        return
    xe, ye = x1 + (x2 - x1) * k, y1 + (y2 - y1) * k
    c.drawLine(x1, y1, xe, ye, paint(color, alpha, stroke=width))
    if head and k > 0.15:
        arrowhead(c, xe, ye, math.atan2(y2 - y1, x2 - x1), color, alpha, 14 + width * 1.5)

def arc_arrow(c, cx, cy, r, a0, a1, color, alpha=1.0, k=1.0, width=4, head=True):
    """Arc from angle a0 to a1 (degrees, clockwise positive in screen coords)."""
    if k <= 0:
        return
    sweep = (a1 - a0) * k
    rect = skia.Rect.MakeXYWH(cx - r, cy - r, 2 * r, 2 * r)
    path = skia.Path()
    path.addArc(rect, a0, sweep)
    c.drawPath(path, paint(color, alpha, stroke=width))
    if head:
        ae = math.radians(a0 + sweep)
        x, y = cx + r * math.cos(ae), cy + r * math.sin(ae)
        tang = ae + (math.pi / 2 if sweep > 0 else -math.pi / 2)
        arrowhead(c, x, y, tang, color, alpha, 14 + width * 1.5)

def chip(c, s, x, y, color, alpha=1.0, size=30, kind="medium", fill_a=0.16, center=True, pad=22, h=None):
    w = text_w(s, kind, size) + 2 * pad
    h = h or size * 1.9
    if center:
        x -= w / 2
    rrect(c, x, y - h / 2, w, h, r=h / 2, fill=color, alpha=alpha * fill_a)
    rrect(c, x, y - h / 2, w, h, r=h / 2, stroke=color, sw=2, alpha=alpha * 0.8)
    text(c, s, x + pad, y, size, color, kind, alpha=alpha)
    return w

# --- code rendering -------------------------------------------------------
KW = {"def", "while", "True", "if", "not", "return", "for", "in", "raise", "range"}
TOK = re.compile(r'("[^"]*")|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)')

def code_line(c, s, x, y, size, alpha=1.0, dim=False):
    f = font("mono", size)
    cx = x
    toks = list(TOK.finditer(s))
    for i, m in enumerate(toks):
        tok = m.group(0)
        col = C["text"]
        if m.group(1):
            col = C["green"]
        elif m.group(2):
            nxt = toks[i + 1].group(0) if i + 1 < len(toks) else ""
            if tok in KW:
                col = C["orange"] if tok not in ("True",) else C["purple"]
            elif tok.isupper():
                col = C["purple"]
            elif nxt == "(":
                col = C["cyan"]
        if dim:
            col = mix(col, C["bg2"], 0.65)
        c.drawString(tok, cx, y, f, paint(col, alpha))
        cx += f.measureText(tok)

class Frame:
    def __init__(self):
        self.arr = np.zeros((H, W, 4), dtype=np.uint8)
        self.surface = skia.Surface(self.arr)
        self.c = self.surface.getCanvas()

    def rgba(self):
        self.surface.flushAndSubmit()
        return self.arr
