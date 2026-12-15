"""Crop one 2560×1440 base into every platform's cover and draw the shared headline with Pillow."""
from PIL import Image, ImageDraw, ImageFont
BASE = Image.open('../cover/base_2560x1440.jpg').convert('RGB')
# vertical covers use a variant with the two cards pulled in beside the panda, so the narrow crop keeps them whole
BASE_V = Image.open('../cover_v/base_2560x1440.jpg').convert('RGB')
TTC = '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
def font(size):
    for i in range(6):
        f = ImageFont.truetype(TTC, size, index=i)
        if f.getname()[0].endswith('SC'): return f
    return ImageFont.truetype(TTC, size, index=2)
INK, RED, PAPER = (29, 27, 31), (226, 65, 47), (253, 252, 248)
def cover(name, crop_w, crop_h, out_w, out_h, big, pill):
    x0, y0 = (2560 - crop_w) // 2, (1440 - crop_h) // 2
    im = (BASE_V if crop_w < 1600 else BASE).crop((x0, y0, x0 + crop_w, y0 + crop_h)).resize((out_w, out_h), Image.LANCZOS)
    d = ImageDraw.Draw(im); f = font(big)
    parts = [('拆一个真实的', INK), (' Agent', RED)]
    w = sum(d.textlength(s, font=f) for s, _ in parts); x = (out_w - w) / 2; y = int(out_h * 0.06)
    for s, c in parts:
        d.text((x, y), s, font=f, fill=c)
        if c == RED: d.rounded_rectangle((x, y + big * 1.3, x + d.textlength(s, font=f), y + big * 1.3 + big * 0.09), radius=6, fill=RED)
        x += d.textlength(s, font=f)
    pf = font(pill); label = '熊猫小课 · Agent 开发篇 第 7 集'; lw = d.textlength(label, font=pf)
    py = y + int(big * 1.62); px = (out_w - lw) / 2
    d.rounded_rectangle((px - pill * 0.8, py, px + lw + pill * 0.8, py + pill * 1.75), radius=int(pill * 0.9), fill=RED)
    d.text((px, py + pill * 0.22), label, font=pf, fill=PAPER)
    im.save(f'social/{name}', quality=94); return name
out = [
    cover('cover_bilibili_1920x1080.jpg', 2560, 1440, 1920, 1080, 124, 38),
    cover('cover_bilibili_1440x1080.jpg', 1920, 1440, 1440, 1080, 116, 36),
    cover('cover_shipinhao_1080x1260.jpg', 1234, 1440, 1080, 1260, 106, 34),
    cover('cover_shipinhao_1920x1080.jpg', 2560, 1440, 1920, 1080, 124, 38),
    cover('cover_xiaohongshu_1080x1440.jpg', 1080, 1440, 1080, 1440, 108, 36),
    cover('cover_douyin_1080x1440.jpg', 1080, 1440, 1080, 1440, 108, 36),
    cover('cover_douyin_1920x1080.jpg', 2560, 1440, 1920, 1080, 124, 38),
]
for n in out: print(n, Image.open('social/' + n).size)
