"""Lay out episode 1 (opener, 5 sections with title cards, recap), write season.json into every page, patch the pages."""
import json, os, re, shutil, subprocess
H = '/home/claude'
BUMP = 2.5
SECS = [  # dir, part label on the bar, card number, card title, chrome sub-label, watermark
    (f'{H}/panda-ep01', '01 循环', '01', 'Agent 其实是一个 while 循环', '第 1 节', '循环'),
    (f'{H}/panda-ep02', '02 调用工具', '02', '模型是怎么「调用」工具的？', '第 2 节', '调用'),
    (f'{H}/panda-ep03', '03 说明书', '03', '工具说明书怎么写', '第 3 节', '说明书'),
    (f'{H}/panda-ep04', '04 输出校验', '04', '模型输出不合格怎么办', '第 4 节', '校验'),
    (f'{H}/panda-ep05', '05 出错处理', '05', '工具出错了怎么办', '第 5 节', '出错'),
]
dur = lambda d: json.load(open(f'{d}/cues.json'))['dur']
order, parts, t = [], [], 0.0
def put(d, kind, part):
    global t
    order.append((d, kind, part, t)); t += dur(d) if kind != 'bump' else BUMP
o = f'{H}/season1/open'; put(o, 'page', 0); parts.append(['开场', 0, 0])
for i, (d, lab, num, title, sub, wm) in enumerate(SECS):
    b = f'{H}/season1/b{i + 1}'; parts.append([lab, t, 0]); put(b, 'bump', i + 1); put(d, 'page', i + 1)
parts.append(['回顾', t, 0]); put(f'{H}/season1/b6', 'bump', 6); put(f'{H}/season1/outro', 'page', 6)
total = t
for i in range(len(parts)): parts[i][2] = parts[i + 1][1] if i + 1 < len(parts) else total
CARDS = [None] + [(s[2], s[3], s[4], s[5]) for s in SECS] + [('', '这一集讲了什么', '回顾', '回顾')]
SUBLAB = ['开场'] + [s[4] for s in SECS] + ['回顾']
# ---- bumper pages: a copy of section 5's page with one title-card scene
tmpl = f'{H}/panda-ep05'
for d, kind, part, off in order:
    if kind != 'bump': continue
    os.makedirs(f'{d}/out', exist_ok=True)
    for f in ('index.html', 'mix.py', 'mux.sh'): shutil.copy(f'{tmpl}/{f}', f'{d}/{f}')
    if os.path.exists(f'{d}/fonts'): shutil.rmtree(f'{d}/fonts')
    shutil.copytree(f'{tmpl}/fonts', f'{d}/fonts')
    json.dump({'cues': {'g': [0], 'end': BUMP}, 'dur': BUMP}, open(f'{d}/cues.json', 'w'))
    json.dump([], open(f'{d}/subs.json', 'w')); json.dump([0] * int(BUMP * 30 + 2), open(f'{d}/env.json', 'w'))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', str(BUMP), '-b:a', '64k', f'{d}/take.mp3'], check=True)
    num, title, lab, wm = CARDS[part]
    s = open(f'{d}/index.html').read()
    a = s.index('// ---------- 5·1 tools fail'); b = s.index('function placard(')
    s = s[:a] + f'''// ---------- title card between sections ----------
const CARD = {json.dumps({'num': num, 'title': title, 'label': lab})};
function sceneBlank(t) {{ setPanda({{ bob: 0, eyes: 'open', mouth: 'smile', armR: POSE.hang, armL: POSE.hang, amt: 0 }}); }}
function sceneCard(t) {{
  const k = eo(prog(t, 0.2, .5));
  if (CARD.num) withPop(t, 0.25, 1000, 430, () => txt(CARD.num, 880, 500, 220, {{ f: 'JB', w: 500, col: P.red }}));
  withPop(t, 0.5, 1200, 620, () => txt(CARD.title, 880, CARD.num ? 650 : 560, CARD.num ? 76 : 96, {{ w: 900 }}));
  ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 8; ctx.lineCap = 'round'; const u = eo(prog(t, 0.8, .5));
  if (u > 0) {{ ctx.beginPath(); ctx.moveTo(884, CARD.num ? 690 : 600); ctx.lineTo(884 + 420 * u, (CARD.num ? 690 : 600) - 4 * u); ctx.stroke(); }} ctx.restore();
  host(t, {{ armR: poseAt([[0, POSE.hang], [0.1, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [0.1, POSE.hip]], t), eyes: 'happy', mouth: 'grin',
    held: (ax, ay) => placard(ax - 6, ay + 6, CARD.label, 0.05 * Math.sin(t * 6)) }});
}}
''' + s[b:]
    a = s.index('function allScenes()'); b = s.index('function runScene(')
    s = s[:a] + "function allScenes() { return [[0, sceneBlank, null, 0], [0.05, sceneCard, 'fade', 0.3]]; }\n" + s[b:]
    a = s.index('const CHAPTERS = () =>'); b = s.index('function chapterAt(')
    s = s[:a] + f"const CHAPTERS = () => [[0, {json.dumps(num or 'EP1')}, {json.dumps(title)}, {json.dumps(wm)}]];\n" + s[b:]
    s = s.replace("txt('05', 56, 76, 46", "txt(CHAPTERS()[0][1], 56, 76, 46")
    open(f'{d}/index.html', 'w').write(s)
    m = open(f'{d}/mix.py').read(); a = m.index('pops = ['); b = m.index('# ---------- narration ----------')
    m = m[:a] + "add(fx, whoosh(.5), 0.0, .26, 0)\nfor i, p in enumerate((0.25, 0.5)): add(fx, pop(.8), p, .28, (-.3, .3)[i % 2])\nadd(fx, ding(.8), 0.8, .22, .1)\n\n" + m[b:]
    open(f'{d}/mix.py', 'w').write(m)
# ---- every page: season.json + the shared bar, marker and fades
BAR = r'''let SEASON = null;
function seasonBar(t) {
  if (!SEASON) { ctx.fillStyle = 'rgba(29,27,31,0.08)'; ctx.fillRect(0, H - 6, W, 6); ctx.fillStyle = P.red; ctx.fillRect(0, H - 6, W * clamp(t / DUR), 6); return; }
  const g = SEASON.offset + t, T = SEASON.total, y = H - 36, h = 36;
  ctx.save(); ctx.font = `700 19px ${SANS}`; ctx.textAlign = 'center';
  for (const [name, a, b] of SEASON.parts) {
    const x0 = W * a / T + 2, w = W * (b - a) / T - 4, k = clamp((g - a) / (b - a)), cur = k > 0 && k < 1;
    ctx.fillStyle = '#e4ddd0'; ctx.fillRect(x0, y, w, h);
    if (k > 0) { ctx.fillStyle = cur ? P.red : '#3a363a'; ctx.fillRect(x0, y, w * k, h); }
    ctx.fillStyle = cur ? P.ink : '#8d867b'; ctx.fillText(name, x0 + w / 2, y + 25);
    if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y, w * k, h); ctx.clip(); ctx.fillStyle = P.fill; ctx.fillText(name, x0 + w / 2, y + 25); ctx.restore(); }
  }
  ctx.restore();
}
'''
for d, kind, part, off in order:
    json.dump({'part': part, 'offset': round(off, 3), 'total': round(total, 3), 'parts': [[p[0], round(p[1], 3), round(p[2], 3)] for p in parts]}, open(f'{d}/season.json', 'w'), ensure_ascii=False)
    s = open(f'{d}/index.html').read()
    if 'function seasonBar' not in s:
        s = s.replace('function subtitle(t) {', BAR + 'function subtitle(t) {', 1)
        s = s.replace("  ctx.fillStyle = 'rgba(29,27,31,0.08)'; ctx.fillRect(0, H - 6, W, 6); ctx.fillStyle = P.red; ctx.fillRect(0, H - 6, W * clamp(t / DUR), 6);\n", '', 1)
        fade = "  if (t > DUR - 0.5) { ctx.fillStyle = `rgba(241,237,228,${clamp((t - DUR + 0.5) / 0.5)})`; ctx.fillRect(0, 0, W, H); }\n};"
        assert fade in s, d
        s = s.replace(fade, "  if (t > DUR - 0.5) { ctx.fillStyle = `rgba(241,237,228,${clamp((t - DUR + 0.5) / 0.5)})`; ctx.fillRect(0, 0, W, H); }\n  if (t < 0.3) { ctx.fillStyle = `rgba(241,237,228,${1 - clamp(t / 0.3)})`; ctx.fillRect(0, 0, W, H); }\n  seasonBar(t);\n};", 1)
        s = s.replace("SUBS = await (await fetch('subs.json')).json();", "SUBS = await (await fetch('subs.json')).json(); try { SEASON = await (await fetch('season.json')).json(); } catch (e) { SEASON = null; }", 1)
        assert 'SEASON = await' in s, d
    s = re.sub(r"txt\('S1 · [^']*', W - 280, 66, 30,", "txt('Agent 篇 · 第 1 集', W - 280, 66, 30,", s)
    s = s.replace("txt('熊猫小课 · 第一季', W - 300, 108, 22,", f"txt('熊猫小课 · {SUBLAB[part]}', W - 300, 108, 22,")
    s = s.replace("txt('S1', 56, 76, 46", "txt('EP1', 56, 76, 46")
    open(f'{d}/index.html', 'w').write(s)
json.dump([[d, kind, part, off] for d, kind, part, off in order], open(f'{H}/season1/order.json', 'w'), ensure_ascii=False, indent=1)
print('total', round(total, 2)); [print(f'{off:7.2f}', kind, os.path.basename(d)) for d, kind, part, off in order]
