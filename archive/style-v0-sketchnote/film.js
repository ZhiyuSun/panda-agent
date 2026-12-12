// ================= Agent 概念小课 01 · Agent Loop =================
// One page of notes answers "Agent 到底是什么？". The one yellow thread is the tool-call slip (调用单):
// it sits in the middle of the loop, becomes call_1 in the example, and is handed from the model to your code.
// World coordinates = the finished page (1920×1080). Times are film seconds (draft narration timing).
let SCL = null;
const _addEl = addEl;
addEl = function (t0, d, kind, draw, wx) { if (SCL) { t0 = SCL.o + (t0 - SCL.o) * SCL.k; d = d * SCL.k; } return _addEl(t0, d, kind, draw, wx); };
function slow(o, k, fn) { const prev = SCL; SCL = { o, k }; const r = fn(); SCL = prev; return r; }

const CUE = { title: 0.7, A: 2.0, arrow: 5.4, loop: 6.2, B: 12.4, row: 16.5, circle: 22.0, n1: 23.3, n2: 27.4, exit: 29.6, slip: 31.4,
  n3: 35.7, n4: 41.0, thread: 42.4, C: 45.6, c1: 46.3, c2: 50.4, c3: 54.7, c4: 60.2, D: 67.4, E: 84.0, pull: 96.6, sign: 104.5 };

// ---------- small drawings ----------
const Z = (s, x, y, size, t0, d, o = {}) => TXT(s, x, y, size, { f: 'ZK', jit: 0.4, ...o }, t0, d);
function magnifier(cx, cy, s, t0) {
  const c = ell(cx, cy, 22 * s, 22 * s, 0, TAU, 50);
  FILL(c, t0); MRK([c], { col: GRY, w: 10 }, t0 + 0.2, 0.12); MRK([c, shift(c, -5, -6)], { col: GRY2, w: 8 }, t0 + 0.3, 0.08);
  INK_(c, { closed: true, w: 3, amp: 0.6 }, t0, 0.2);
  return INK_(line(cx + 16 * s, cy + 16 * s, cx + 38 * s, cy + 38 * s), { w: 7, amp: 0.4, passes: 1 }, t0 + 0.22, 0.1);
}
function terminal(cx, cy, t0) {
  const p = rrect(cx - 40, cy - 30, 80, 60, 9);
  dropShadow(p, 6, 7, t0 + 0.3, 0.08, { w: 10 });
  FILL(p, t0); INK_(p, { closed: true, w: 3, amp: 0.6 }, t0, 0.2);
  INK_(line(cx - 40, cy - 16, cx + 40, cy - 16), { w: 2.2, amp: 0.3, passes: 1 }, t0 + 0.2, 0.06);
  return TXT('>_', cx - 26, cy + 20, 30, { f: 'KB', jit: 0.3 }, t0 + 0.26, 0.25);
}
function codeIcon(cx, cy, t0) {
  const p = rrect(cx - 40, cy - 30, 80, 60, 9);
  dropShadow(p, 6, 7, t0 + 0.3, 0.08, { w: 10 });
  FILL(p, t0); MRK([p], { col: GRY, w: 12 }, t0 + 0.2, 0.1); INK_(p, { closed: true, w: 3, amp: 0.6 }, t0, 0.2);
  return TXT('</>', cx, cy + 12, 30, { f: 'KB', align: 'center', jit: 0.3 }, t0 + 0.22, 0.28);
}
// the tool-call slip: a paper note with a folded corner, filled with the one yellow
function slip(cx, cy, w, h, t0, o = {}) {
  const x = cx - w / 2, y = cy - h / 2, f = Math.min(w, h) * 0.28;
  const p = [[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]];
  dropShadow(p, 7, 8, t0 + 0.4, 0.1, { w: 10 });
  FILL(p, t0); MRK([p], { col: YEL, w: 14, ang: -0.4 }, t0 + 0.25, 0.22);
  INK_(p, { closed: true, w: 3, amp: 0.7 }, t0, 0.25);
  INK_([[x + w - f, y], [x + w - f, y + f], [x + w, y + f]], { w: 2.4, amp: 0.3, passes: 1 }, t0 + 0.22, 0.06);
  if (o.lines !== false) for (let i = 0; i < 3; i++) INK_(line(x + 12, y + h * (0.42 + i * 0.18), x + w * (i === 2 ? 0.5 : 0.78), y + h * (0.42 + i * 0.18)), { w: 2, amp: 0.3, passes: 1, alpha: 0.8 }, t0 + 0.32 + i * 0.05, 0.06);
  return t0 + 0.5;
}
function bubble(cx, cy, w, h, t0) {
  const b = rrect(cx - w / 2, cy - h / 2, w, h, 26);
  const i = b.findIndex(([px, py]) => py > cy + h / 2 - 1 && px < cx);   // tail on the bottom edge
  const tail = [[cx - w * 0.18, cy + h / 2], [cx - w * 0.3, cy + h / 2 + 30], [cx - w * 0.04, cy + h / 2]];
  const P = b.slice(0, Math.max(1, i)).concat(tail.slice().reverse()).concat(b.slice(Math.max(1, i)));
  dropShadow(P, 8, 9, t0 + 0.35, 0.1);
  FILL(P, t0); MRK([P], { col: GRY, w: 14 }, t0 + 0.25, 0.15);
  return INK_(P, { closed: true, w: 3.2, amp: 1 }, t0, 0.3);
}
function gearBox(cx, cy, w, h, t0) {
  const b = rrect(cx - w / 2, cy - h / 2, w, h, 22);
  dropShadow(b, 8, 9, t0 + 0.35, 0.1);
  FILL(b, t0); INK_(b, { closed: true, w: 3.2, amp: 1 }, t0, 0.3);
  const gx = cx - w / 2 + 44, gy = cy - 4, g = [];
  for (let i = 0; i < 32; i++) { const a = i / 32 * TAU, r = (Math.floor(i / 2) % 2) ? 26 : 19; g.push([gx + r * Math.cos(a), gy + r * Math.sin(a)]); }
  FILL(g, t0 + 0.3); MRK([g], { col: GRY2, w: 10 }, t0 + 0.45, 0.1);
  INK_(g, { closed: true, w: 2.6, amp: 0.4 }, t0 + 0.3, 0.2);
  INK_(ell(gx, gy, 8, 8, 0, TAU, 20), { closed: true, w: 2.4, amp: 0.2, passes: 1 }, t0 + 0.48, 0.05);
  return t0 + 0.55;
}
function tag(s, x, y, t0) {   // a small grey-marker label with a pen outline
  ctx.save(); ctx.font = '30px ZK'; const w = ctx.measureText(s).width + 34; ctx.restore();
  const p = rrect(x, y - 24, w, 48, 22);
  FILL(p, t0); MRK([p], { col: GRY, w: 12 }, t0 + 0.15, 0.1); INK_(p, { closed: true, w: 2.6, amp: 0.6 }, t0, 0.15);
  return Z(s, x + 17, y + 11, 30, t0 + 0.12, 0.45);
}
function card(x, y, w, h, role, t0) {
  const p = rrect(x, y, w, h, 18);
  dropShadow(p, 7, 8, t0 + 0.25, 0.08, { w: 10 });
  FILL(p, t0); INK_(p, { closed: true, w: 2.8, amp: 0.8 }, t0, 0.25);
  return TXT(role, x + 18, y + 34, 26, { f: 'PH', col: INK2, jit: 0.4 }, t0 + 0.15, 0.3);
}
function station(cx, cy, n, label, t0) {
  const w = 204, h = 64, p = rrect(cx - w / 2, cy - h / 2, w, h, 20);
  dropShadow(p, 7, 8, t0 + 0.3, 0.08, { w: 10 });
  FILL(p, t0); INK_(p, { closed: true, w: 3, amp: 0.8 }, t0, 0.25);
  const c = ell(cx - w / 2 + 30, cy, 16, 16, 0, TAU, 30);
  MRK([c], { col: GRY2, w: 8 }, t0 + 0.2, 0.06); INK_(c, { closed: true, w: 2.4, amp: 0.3, passes: 1 }, t0 + 0.15, 0.1);
  TXT(String(n), cx - w / 2 + 30, cy + 10, 26, { f: 'KB', align: 'center', jit: 0.2 }, t0 + 0.2, 0.15);
  return Z(label, cx - w / 2 + 56, cy + 11, 30, t0 + 0.3, 0.5);
}

// the loop, kept for the camera ride and the yellow thread
const LP = { x: 880, y: 566, r: 140 };
const ST = [[LP.x, LP.y - LP.r], [LP.x + LP.r + 36, LP.y], [LP.x, LP.y + LP.r], [LP.x - LP.r - 36, LP.y]];

function buildPage() {
  SEED = 7;
  // ---- title banner: the question (answered at the end) ----
  slow(CUE.title, 1.5, () => ribbon(520, 112, 880, 104, '', 0, CUE.title, { fill: null, arc: 8, d: 0.34 }));
  Z('Agent 到底是什么？', 140, 136, 68, CUE.title + 0.5, 1.5, { jit: 0.5 });

  // ---- 1 · 它会 ----
  let t = CUE.A;
  slow(t, 1.4, () => { box(50, 214, 420, 546, t, 0.3); ribbon(260, 214, 160, 54, '1 它会', 32, t + 0.1, { d: 0.26, td: 0.3, f: 'ZK' }); });
  magnifier(150, 320, 1.15, 2.4); Z('查资料', 222, 334, 38, 2.7, 0.55);
  codeIcon(150, 420, 3.1); Z('改代码', 222, 434, 38, 3.4, 0.55);
  terminal(150, 520, 3.8); Z('跑命令', 222, 534, 38, 4.1, 0.55);
  TXT('???', 400, 430, 40, { f: 'KB', col: INK2, jit: 1 }, 4.6, 0.4);
  // a fat arrow pointing down: all of it is…
  { const x = 260, y1 = 572, y2 = 630, h = 28, hh = 34, hl = 32, d = 0.3;
    const p = [[x - h / 2, y1], [x - h / 2 - 2, y2 - hl], [x - hh, y2 - hl + 2], [x, y2], [x + hh, y2 - hl + 2], [x + h / 2 + 2, y2 - hl], [x + h / 2, y1]];
    dropShadow(p, 5, 6, CUE.arrow + d, 0.08, { w: 10 }); FILL(p, CUE.arrow); MRK([p], { col: YEL, w: 14 }, CUE.arrow + d * 0.6, d * 0.5);
    INK_(p, { closed: true, w: 3, amp: 0.9 }, CUE.arrow, d * 0.7); }
  TXT('while True:', 260, 704, 56, { f: 'KB', align: 'center', jit: 0.5 }, CUE.loop, 1.0);
  MST(ell(260, 688, 170, 52, -0.5, -0.5 + TAU * 1.05, 90), { w: 7, col: YELD, amp: 2 }, 7.6, 0.6);

  // ---- 2 · 怎么转 ----
  t = CUE.B;
  fatArrow(478, 488, 512, t - 0.2, { d: 0.3, h: 26, hh: 30, hl: 28 });
  slow(t, 1.4, () => { box(520, 214, 720, 546, t, 0.3); ribbon(880, 214, 190, 54, '2 怎么转', 32, t + 0.1, { d: 0.26, td: 0.3, f: 'ZK' }); });
  Z('后端类比：一个不停干活的 worker', 560, 292, 30, 13.4, 1.6, { col: INK2 });
  // 问 → 做 → 交回 → 再问
  const row = [['问模型', 600], ['照做', 760], ['交回', 900], ['再问', 1040]];
  row.forEach(([s, x], i) => {
    Z(s, x, 350, 32, CUE.row + i * 1.1, 0.45);
    if (i < 3) inkArrow([[x + (i ? 76 : 106), 340], [row[i + 1][1] - 14, 340]], { w: 2.4, amp: 0.4, head: 10, passes: 1 }, CUE.row + i * 1.1 + 0.5, 0.25);
  });
  // the circle and four stations
  INK_(ell(LP.x, LP.y, LP.r, LP.r, -Math.PI / 2, -Math.PI / 2 + TAU, 120), { w: 2.2, amp: 0.8, passes: 1, dash: [12, 10], alpha: 0.8 }, CUE.circle, 0.9);
  // the yellow thread: one lap round the loop, clockwise (registered first so it lies under the stations)
  MST(ell(LP.x, LP.y, LP.r, LP.r, -Math.PI / 2 + 0.25, -Math.PI / 2 + TAU - 0.1, 120), { w: 12, col: YEL, amp: 1.2 }, CUE.thread, 1.6);
  station(...ST[0], 1, '发送', CUE.n1);
  Z('历史 + 工具清单', LP.x + 116, LP.y - LP.r + 10, 26, CUE.n1 + 1.2, 0.8, { col: INK2 });
  station(...ST[1], 2, '模型回复', CUE.n2);
  // exit: a direct answer ends the loop
  inkArrow(bez([ST[1][0] + 40, ST[1][1] + 36], [ST[1][0] + 56, ST[1][1] + 60], [ST[1][0] + 60, ST[1][1] + 70], [ST[1][0] + 66, ST[1][1] + 84]), { w: 2.4, amp: 0.4, head: 10, passes: 1 }, CUE.exit, 0.3);
  Z('直接回答 → 结束', ST[1][0] - 30, ST[1][1] + 112, 28, CUE.exit + 0.3, 1.0, { col: INK2 });
  slip(LP.x, LP.y + 4, 118, 82, CUE.slip);
  Z('调用单', LP.x, LP.y + 82, 28, CUE.slip + 0.6, 0.6, { align: 'center' });
  station(...ST[2], 3, '执行工具', CUE.n3);
  Z('结果追加进历史', LP.x + 116, LP.y + LP.r + 10, 26, CUE.n3 + 1.6, 0.9, { col: INK2 });
  station(...ST[3], 4, '再问一次', CUE.n4);
  arrowHead(LP.x + LP.r * Math.cos(-Math.PI / 2 - 0.1), LP.y + LP.r * Math.sin(-Math.PI / 2 - 0.1), 0.0, 16, { w: 3.4 }, CUE.thread + 1.6, 0.08);

  // ---- 3 · 例子 ----
  t = CUE.C;
  fatArrow(1248, 488, 1282, t - 0.2, { d: 0.3, h: 26, hh: 30, hl: 28 });
  slow(t, 1.4, () => { box(1290, 214, 580, 546, t, 0.3); ribbon(1580, 214, 170, 54, '3 例子', 32, t + 0.1, { d: 0.26, td: 0.3, f: 'ZK' }); });
  const cx0 = 1318, cw = 524, ch = 104, cy = [262, 380, 498, 616];
  card(cx0, cy[0], cw, ch, 'user', CUE.c1); Z('目录里有几个 .py 文件？', cx0 + 18, cy[0] + 80, 32, CUE.c1 + 0.5, 1.4);
  card(cx0, cy[1], cw, ch, 'assistant', CUE.c2); TXT('list_dir(".")', cx0 + 18, cy[1] + 82, 36, { f: 'KB', jit: 0.4 }, CUE.c2 + 0.6, 0.9);
  MST(bez([cx0 + 372, cy[1] + 70], [cx0 + 410, cy[1] + 66], [cx0 + 460, cy[1] + 66], [cx0 + 498, cy[1] + 70]), { w: 38, col: YEL, amp: 1 }, CUE.c2 + 1.6, 0.25);
  TXT('call_1', cx0 + 380, cy[1] + 80, 32, { f: 'KB', jit: 0.4 }, CUE.c2 + 1.7, 0.5);
  card(cx0, cy[2], cw, ch, 'tool', CUE.c3);
  MST(bez([cx0 + 372, cy[2] + 70], [cx0 + 410, cy[2] + 66], [cx0 + 460, cy[2] + 66], [cx0 + 498, cy[2] + 70]), { w: 38, col: YEL, amp: 1 }, CUE.c3 + 1.8, 0.25);
  TXT('call_1', cx0 + 380, cy[2] + 80, 32, { f: 'KB', jit: 0.4 }, CUE.c3 + 1.9, 0.5);
  TXT('a.py  b.py  c.py', cx0 + 18, cy[2] + 80, 32, { f: 'PH', jit: 0.4 }, CUE.c3 + 0.7, 1.0);
  inkArrow([[cx0 + 436, cy[1] + 92], [cx0 + 436, cy[2] + 50]], { w: 2.6, amp: 0.3, head: 10, passes: 1, dash: [7, 6] }, CUE.c3 + 2.5, 0.3);
  Z('同一个 ID', cx0 + 420, cy[2] + 36, 24, CUE.c3 + 2.8, 0.6, { col: INK2, align: 'right' });
  card(cx0, cy[3], cw, ch, 'assistant', CUE.c4); Z('一共 3 个！', cx0 + 18, cy[3] + 80, 36, CUE.c4 + 1.6, 0.8);
  Z('无工具调用 → 结束', cx0 + cw - 18, cy[3] + 34, 26, CUE.c4 + 4.4, 0.9, { align: 'right', col: INK2 });

  // ---- 4 · 谁动手 ----
  t = CUE.D;
  slow(t, 1.4, () => { box(50, 812, 880, 236, t, 0.3); ribbon(260, 812, 180, 54, '4 谁动手', 32, t + 0.1, { d: 0.26, td: 0.3, f: 'ZK' }); });
  bubble(170, 926, 196, 96, 68.3); Z('模型', 170, 940, 40, 68.7, 0.5, { align: 'center' });
  Z('只写单子', 156, 1032, 26, 69.6, 0.6, { col: INK2 });
  fatArrow(282, 926, 330, 71.3, { d: 0.25, h: 22, hh: 26, hl: 24 });
  slip(392, 926, 96, 70, 71.7);
  fatArrow(454, 926, 502, 73.3, { d: 0.25, h: 22, hh: 26, hl: 24 });
  gearBox(620, 926, 226, 96, 73.6); Z('你的代码', 594, 940, 32, 74.1, 0.6);
  Z('真正动手', 620, 1026, 26, 74.8, 0.6, { align: 'center', col: INK2 });
  tag('权限', 770, 862, 76.3); tag('确认', 770, 914, 77.3); tag('超时', 770, 966, 78.4);
  // not in the prompt
  Z('写在提示词里', 830, 1030, 24, 80.0, 0.7, { align: 'center', col: INK2 });
  INK_(line(752, 1022, 912, 1014), { w: 3, amp: 0.4, passes: 1 }, 80.9, 0.15);

  // ---- 5 · 何时停 ----
  t = CUE.E;
  fatArrow(938, 930, 972, t - 0.3, { d: 0.3, h: 22, hh: 26, hl: 24 });
  slow(t, 1.4, () => { box(980, 812, 890, 236, t, 0.3); ribbon(1190, 812, 180, 54, '5 何时停', 32, t + 0.1, { d: 0.26, td: 0.3, f: 'ZK' }); });
  bullet(1022, 900, 86.5); Z('不再调用工具 → 正常结束', 1044, 912, 32, 86.7, 1.4);
  bullet(1022, 970, 89.8); Z('轮数用完 → 强制停下', 1044, 982, 32, 90.0, 1.3);
  TXT('MAX_ROUNDS', 1500, 912, 34, { f: 'KB', jit: 0.4 }, 91.5, 0.7);
  // tally marks: 4 groups of five = 20 rounds, the last group crossed hard
  for (let g = 0; g < 4; g++) for (let i = 0; i < 5; i++) {
    const x0 = 1500 + g * 84 + i * 13, tt = 92.2 + (g * 5 + i) * 0.07;
    if (i < 4) INK_(line(x0, 950, x0 + 2, 994), { w: 2.6, amp: 0.3, passes: 1 }, tt, 0.05);
    else INK_(line(x0 - 58, 990, x0 + 6, 956), { w: 2.6, amp: 0.3, passes: 1 }, tt, 0.06);
  }
  Z('够了，停！', 1720, 1032, 26, 93.9, 0.6, { col: INK2 });

  // ---- pull-back: the question gets its answer ----
  t = CUE.pull;
  MST(bez([1056, 118], [1200, 106], [1420, 104], [1590, 112]), { w: 64, col: YEL, amp: 2 }, t + 0.4, 0.35);
  Z('= 一个循环', 1076, 136, 64, t + 0.5, 1.0, { jit: 0.5 });
  TXT('Agent Loop', 1860, 76, 30, { f: 'PH', align: 'right', col: INK2 }, t + 1.2, 0.5);
  // footer
  t = CUE.sign;
  INK_([[60, 1082], [1860, 1082]], { w: 1.8, amp: 0.8, passes: 1, dash: [12, 9], alpha: 0.75 }, t, 0.35);
  Z('Agent 概念小课 01 · Agent 其实是一个 while 循环', 60, 1124, 32, t + 0.1, 1.0, { col: INK2 });
  Z('下期：模型怎么调用工具', 1860, 1124, 32, t + 0.4, 0.9, { align: 'right' });
}

// ---------- camera ----------
const CAM = [
  [0.0, 1560, 130, 1.7], [0.35, 1560, 130, 1.7], [0.95, 560, 150, 1.55, 'whip'], [1.9, 560, 160, 1.6],
  [2.6, 262, 470, 1.62], [5.2, 262, 480, 1.62], [6.2, 262, 520, 1.68], [10.6, 262, 525, 1.72],
  [12.6, 880, 330, 2.0], [21.4, 880, 350, 2.0], [22.8, 880, 505, 1.62], [44.6, 882, 510, 1.66],
  [46.4, 1580, 400, 1.8], [53.2, 1580, 450, 1.78], [59.6, 1580, 500, 1.75], [65.8, 1580, 505, 1.78],
  [67.0, 1580, 505, 1.78], [67.9, 490, 930, 1.9, 'whip'], [82.6, 492, 936, 1.98],
  [84.3, 1425, 930, 1.9], [95.8, 1430, 936, 1.98],
  [101.5, 960, 640, 0.84], [114.0, 960, 651, 0.84]];
const toScreen = (c, x, y) => [(x - c.x) * c.z + W / 2, (y - c.y) * c.z + H / 2];
function cam(t) {
  const K = CAM;
  let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1];
  if (b[0] <= a[0]) return { x: b[1], y: b[2], z: b[3] };
  let u = clamp((t - a[0]) / (b[0] - a[0]));
  u = b[4] === 'whip' ? (u < 0.5 ? 16 * u ** 5 : 1 - Math.pow(-2 * u + 2, 5) / 2) : eio(u);
  const z = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), u));
  const wa = 1 / a[3], wb = 1 / b[3], k = Math.abs(wa - wb) < 1e-6 ? u : (1 / z - wa) / (wb - wa);
  const kk = Math.abs(Math.log(a[3] / b[3])) > 0.5 ? k : u;
  return { x: lerp(a[1], b[1], kk), y: lerp(a[2], b[2], kk), z };
}

// ---------- subtitles: a paper slip taped to the bottom of the frame, one Chinese line ----------
let TL = null;
const QS = new URLSearchParams(location.search), NOSUB = !!QS.get('nosub');
function subtitles(t) {
  if (NOSUB || !TL) return;
  const L = TL.lines.find(l => t >= l.c0 && t < l.c1); if (!L) return;
  const a = clamp(Math.min((t - L.c0) / 0.2, (L.c1 - t) / 0.2)), rise = (1 - eo(clamp((t - L.c0) / 0.3))) * 6;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.font = '44px ZK'; const wz = ctx.measureText(L.zh).width;
  const cw = wz + 80, ch = 76, x0 = W / 2 - cw / 2, y0 = H - 30 - ch + rise;
  ctx.fillStyle = 'rgba(80,80,92,0.10)'; ctx.fill(pathOf(rrect(x0 + 4, y0 + 5, cw, ch, 10)));
  ctx.fillStyle = PAPER; ctx.globalAlpha = a * 0.95; ctx.fill(pathOf(rrect(x0, y0, cw, ch, 10)));
  ctx.globalAlpha = a; ctx.save(); ctx.translate(x0 + 30, y0 + 2); ctx.rotate(-0.16); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = rgba(PL.shd, 0.22); ctx.fillRect(-34, -11, 68, 22); ctx.restore();
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK; ctx.font = '44px ZK'; ctx.fillText(L.zh, W / 2, y0 + 53);
  ctx.restore();
}
window.TEXTS = t => {
  t += FROM; const c = cam(t), out = [];
  PAGE_TEXTS.forEach(({ T, t0 }, i) => {
    if (t < t0) return;
    const x0 = T.x + T.chars[0].ox, x1 = x0 + T.tot, y0 = T.y - T.size * 0.85, y1 = T.y + T.size * 0.3;
    const [a0, b0] = toScreen(c, x0, y0), [a1, b1] = toScreen(c, x1, y1);
    out.push({ id: 'p' + i, text: T.s, x0: a0, y0: b0, x1: a1, y1: b1 });
  });
  return out;
};

// ---------- render ----------
const FROM = +(QS.get('from') || 0), TO = +(QS.get('to') || 114);
window.DUR = TO - FROM;
window.render = function (t) { renderFilm(t + FROM); };
function renderFilm(t) {
  const f = Math.round(t * FPS); BOIL = Math.floor(f / 2) % 3;
  const c = cam(t);
  paper(c);
  for (const e of EL) {
    if (t < e.t0) continue;
    SEED = e.seed;
    e.draw(clamp((t - e.t0) / e.d));
  }
  subtitles(t);
}
window.CAMAT = cam;
async function boot() {
  document.documentElement.style.background = document.body.style.background = PAPER;
  GLY = await (await fetch('glyphs.json')).json();
  TL = await (await fetch('timeline.json')).json();
  await Promise.all(['KB', 'PH', 'ZK'].map(f => document.fonts.load(`40px ${f}`, f === 'ZK' ? '循环' : 'Ag')));
  makeGrain();
  buildPage();
  window.EV = EL.filter(e => e.kind !== 'fill').map(e => { const c = cam(e.t0 + e.d / 2), x = toScreen(c, e.wx, 0)[0]; return { t: +e.t0.toFixed(4), type: e.kind, d: +e.d.toFixed(4), pan: +clamp((x / W) * 2 - 1, -1, 1).toFixed(3) }; });
  for (const [k, v] of Object.entries(CUE)) window.EV.push({ t: v, type: 'cue', name: k });
  window.render(0);
  window.READY = true;
}
boot();
