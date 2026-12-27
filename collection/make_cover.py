"""熊猫小课 B 站合集封面：画面来自 art/（黑白 + 技术小图标，Canvas 渲染 2560×1440），左半边用 Pillow 写字。"""
from PIL import Image, ImageDraw, ImageFont
TTC = '/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
def font(size, idx_name='SC'):
    for i in range(10):
        try: f = ImageFont.truetype(TTC, size, index=i)
        except OSError: break
        if f.getname()[0].endswith(idx_name): return f
    return ImageFont.truetype(TTC, size, index=2)
INK, RED, PAPER, SOFT = (29, 27, 31), (226, 65, 47), (253, 252, 248), (110, 104, 98)
im = Image.open('art/base_2560x1440.jpg').convert('RGB').resize((1920, 1080), Image.LANCZOS)
d = ImageDraw.Draw(im)
x0 = 130
f1 = font(200); d.text((x0, 250), '熊猫小课', font=f1, fill=INK)
w1 = d.textlength('熊猫小课', font=f1); d.rounded_rectangle((x0 + 6, 520, x0 + w1, 540), radius=10, fill=RED)
f2 = font(64); d.text((x0 + 4, 590), '一只熊猫，把技术讲明白', font=f2, fill=INK)
f3 = font(38); y = 730
def chip(x, text, fill, fg, outline=None):
    w = d.textlength(text, font=f3)
    d.rounded_rectangle((x, y, x + w + 64, y + 76), radius=38, fill=fill, outline=outline, width=4 if outline else 0)
    d.text((x + 32, y + 12), text, font=f3, fill=fg); return x + w + 64
x = chip(x0, 'Agent 开发篇 · 已完结', RED, PAPER) + 24
chip(x, '更多技术教程 · 持续更新', PAPER, INK, outline=INK)
for size in [(1920, 1080), (960, 540)]:
    im.resize(size, Image.LANCZOS).save(f'collection_cover_{size[0]}x{size[1]}.jpg', quality=95)
print('ok')
