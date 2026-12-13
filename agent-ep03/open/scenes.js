// ---------- episode 3 opener: a week later, three memory incidents ----------
function seat(x, y, s, col, fill) { fs(RR(x - 50, y - 60, 100, 110, [22, 22, 10, 10]), fill || P.fill, 4, col || P.ink); fs(RR(x - 42, y + 30, 84, 30, 8), fill || P.fill, 4, col || P.ink); txt(s, x, y + 6, 30, { align: 'center', col: col || P.ink }); }
function sceneIncident(t) {
  const G = C.g;
  // a week goes by
  withPop(t, 0.1, 1200, 200, () => { txt('出差助手 · 用了一个星期', 1200, 168, 34, { align: 'center', col: P.soft }); });
  '一二三四五六日'.split('').forEach((d, i) => { const x = 790 + i * 136, on = t > C.week - 0.2 + i * 0.16;
    fs(E(x, 240, 34, 34), on ? (i === 6 ? P.red : P.ink) : P.fill, 4); txt(d, x, 251, 30, { align: 'center', col: on ? P.fill : P.grey }); });
  // 1. the window seat it forgot
  if (t > C.day1 - 0.2) { withPop(t, C.day1 - 0.2, 790, 360, () => { ctx.save(); ctx.globalAlpha *= t > C.today ? 0.55 : 1; chat(610, 330, 380, '只坐靠窗，记住啊', 'user', C.day1, t, 32); fs(RR(610, 300, 110, 40, 20), P.ink, 0); txt('第一天', 665, 329, 22, { align: 'center', col: P.fill }); ctx.restore(); }); }
  if (t > C.today - 0.2) withPop(t, C.today - 0.2, 800, 560, () => {
    fs(RR(660, 500, 14, 130, 7), '#bcd6e8', 3); txt('窗', 640, 480, 26, { align: 'center', col: P.soft });
    const bad = t > C.mid - 0.1; seat(720, 560, 'A'); seat(830, 560, 'B', bad ? P.red : P.ink, bad ? '#fbe2dd' : null); seat(940, 560, 'C');
    if (bad) withPop(t, C.mid - 0.1, 830, 660, () => label('中间座', 830, 680, 32, P.red, 'center')); });
  stamp('记不住', 800, 790, C.mid + 0.4, t, -0.08);
  // 2. the hotel over the policy limit
  if (t > C.hotel - 0.2) withPop(t, C.hotel - 0.2, 1240, 420, () => ticket(1240, 420, -0.04, '酒店', '江景豪华 ￥980/晚'));
  if (t > C.over - 0.1) withPop(t, C.over - 0.1, 1240, 570, () => { fs(RR(1080, 530, 320, 76, 10), '#fbe2dd', 3.5, P.red); txt('报销上限 ￥600/晚', 1240, 580, 30, { align: 'center', col: P.red }); });
  if (t > C.nokn - 0.1) withPop(t, C.nokn, 1240, 650, () => txt('有这规定？', 1240, 672, 30, { f: 'ZK', w: 400, align: 'center', col: P.soft }));
  stamp('不知道', 1240, 790, C.nokn + 0.6, t, 0.05);
  // 3. the bill
  if (t > C.bill - 0.2) withPop(t, C.bill - 0.2, 1650, 480, () => {
    ctx.save(); ctx.translate(1650, 480); ctx.rotate(0.03); shadowRect(-170, -190, 340, 330, 6); fs(RR(-170, -190, 340, 330, 6), P.fill, 3.5);
    txt('模型调用费', 0, -140, 30, { align: 'center' }); ctx.fillStyle = '#e4ddd0'; ctx.fillRect(-140, -118, 280, 4);
    const k = eo(prog(t, C.x - 0.2, .9)); fs(RR(-100, 90 - 50, 70, 50, 4), P.lgrey, 3); txt('上月', -65, 125, 24, { align: 'center', col: P.soft });
    fs(RR(30, 90 - lerp(50, 180, k), 70, lerp(50, 180, k), 4), P.red, 3); txt('本月', 65, 125, 24, { align: 'center', col: P.soft });
    if (k > 0.9) txt('×好几倍', -65, -10, 28, { f: FJ, w: 900, align: 'center', col: P.red });
    ctx.restore(); });
  stamp('太费钱', 1650, 790, C.x + 0.8, t, -0.05);
  const dizzy = t > C.x + 0.3, shrug = t > C.nokn - 0.2 && !dizzy, oops = t > C.mid - 0.1 && t < C.hotel;
  host(t, { armR: poseAt([[0, POSE.hang], [C.day1 - 0.2, POSE.point], [C.mid - 0.2, POSE.scratch], [C.hotel - 0.2, POSE.point], [C.nokn - 0.2, POSE.shrug], [C.bill - 0.2, POSE.point], [C.x + 0.2, POSE.cheeks]], t),
    armL: poseAt([[0, POSE.hang], [C.nokn - 0.2, POSE.shrug], [C.bill - 0.2, POSE.hang], [C.x + 0.2, POSE.cheeks]], t),
    eyes: dizzy ? 'swirl' : oops ? 'big' : 'open', brows: oops ? -1 : shrug ? 1 : 0, mouth: dizzy || oops ? 'o' : 'smile',
    tilt: dizzy ? 0.07 * Math.sin(t * 5) : 0.02 * Math.sin(t * 1.3) });
}
function sceneHello(t) {
  const G = C.g, out = 1 - prog(t, C.last - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.me - 0.1, 560, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.3, 1200, 560, () => { fs(RR(940, 510, 520, 80, 40), P.red, 0); txt('Agent 开发篇 · 第 3 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    ctx.restore(); }
  if (t > C.last - 0.3 && t < C.mem - 0.2) {
    withPop(t, C.last - 0.2, 1200, 290, () => txt('上一集', 1200, 300, 40, { align: 'center', col: P.soft }));
    for (let i = 0; i < 5; i++) withPop(t, C.five - 0.2 + i * 0.1, 760 + i * 220, 480, () => shield(760 + i * 220, 480, 1.15, true));
    withPop(t, C.five + 0.4, 1200, 660, () => txt('五道保险 ✓', 1200, 680, 52, { w: 900, align: 'center' }));
  }
  if (t > C.mem - 0.3) {
    withPop(t, C.mem - 0.2, 1200, 330, () => { txt('记性', 1200, 380, 140, { w: 900, align: 'center' }); });
    [[C.k1, '记不住', 820], [C.k2, '不知道', 1200], [C.k3, '太费钱', 1580]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 600, () => { fs(RR(x - 130, 556, 260, 88, 44), P.fill, 4, P.red); txt(s, x, 614, 42, { align: 'center', col: P.red }); }));
  }
  const hi = t < C.title + 1.0;
  host(t, { armR: poseAt([[0, POSE.wave], [C.title + 1.0, POSE.hang], [C.last - 0.3, POSE.point], [C.mem - 0.4, POSE.scratch], [C.k3, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.k3, POSE.hip]], t), eyes: hi && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile' });
}
