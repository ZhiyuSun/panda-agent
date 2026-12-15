"""Assemble an episode-7 page: template page + common.js + this part's scenes."""
import json, re, sys, urllib.request, urllib.parse
d, part, num, scene_list, chapters = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], sys.argv[5]
s = open('/home/claude/panda-ep05/index.html').read()
a = s.index('// ---------- section 05'); b = s.index('function placard(')
s = s[:a] + open('/home/claude/ep7/common.js').read() + '\n' + open(f'/home/claude/ep7/{d}/scenes.js').read() + '\n' + s[b:]
a = s.index('function allScenes()'); b = s.index('function runScene(')
s = s[:a] + f"function allScenes() {{ const G = C.g; return {scene_list}; }}\n" + s[b:]
a = s.index('const CHAPTERS = () =>'); b = s.index('function chapterAt(')
s = s[:a] + f"const CHAPTERS = () => {{ const G = C.g; return {chapters}; }};\n" + s[b:]
s = s.replace("else if (eyes === 'flat')", "else if (eyes === 'swirl') { swirlEye(x, y, sd); }\n    else if (eyes === 'flat')")
s = s.replace("  if (hat) { ctx.save();", "  if (o.note) headNote(o.note, o.noteK ?? 1);\n  if (o.sweat) sweatDrop(o.sweat);\n  if (hat) { ctx.save();")
a0 = "  else if (mouth === 'smirk')"; assert a0 in s
s = s.replace(a0, "  else if (mouth === 'wobble') { ctx.beginPath(); ctx.moveTo(mx - 20, my + 2); for (let i = 1; i <= 8; i++) ctx.lineTo(mx - 20 + i * 5, my + 2 + (i % 2 ? -5 : 4)); ctx.stroke(); }\n" + a0)
s = s.replace("txt('05', 56, 76, 46", f"txt({json.dumps(num)}, 56, 76, 46")
if not re.match(r'^\d', num): s = s.replace("txt(ch[2], 124, 72, 30, { w: 700 })", "txt(ch[2], 150, 72, 30, { w: 700 })")
s = s.replace("'Agent 篇 · 第 1 集'", "'Agent 开发篇 · 第 7 集'")
sub = {0: '开场', 6: '回顾'}.get(part, f'第 {part} 节')
s = re.sub(r"txt\('熊猫小课 · [^']*', W - 300, 108", f"txt('熊猫小课 · {sub}', W - 300, 108", s)
s = s.replace("// 熊猫小课 · 第一季 第 5 节 · 工具出错了怎么办", f"// 熊猫小课 · Agent 开发篇 第 7 集 · {d}")
# the longer 「Agent 开发篇」 marker: shift the top-right block 60px left
for a, b in [("ctx.arc(W - 300, 56, 9, 0, TAU)", "ctx.arc(W - 360, 56, 9, 0, TAU)"), ("txt('Agent 开发篇 · 第 7 集', W - 280,", "txt('Agent 开发篇 · 第 7 集', W - 340,"), (", W - 300, 108, 22,", ", W - 360, 108, 22,"), ("const x = W - 296 + (i - 1) * 24", "const x = W - 356 + (i - 1) * 24")]:
    assert a in s, a; s = s.replace(a, b)
open(f'/home/claude/ep7/{d}/index.html', 'w').write(s)
json.dump({'part': part}, open(f'/home/claude/ep7/{d}/season.json', 'w'))
chars = ''.join(sorted(set(c for c in s if ord(c) > 127)))
css = urllib.request.urlopen(urllib.request.Request('https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&text=' + urllib.parse.quote(chars), headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read().decode()
open(f'/home/claude/ep7/{d}/fonts/ZK.ttf', 'wb').write(urllib.request.urlopen(re.search(r'url\((.*?)\)', css).group(1), timeout=30).read())
print('built', d)
