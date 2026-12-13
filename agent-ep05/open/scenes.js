// ---------- episode 5 opener: a team trip, booked all at once, then split three ways ----------
const CITIES = [['北京', 1120, 230, [['小王', -70], ['小张', 70]]], ['上海', 1720, 400, [['你', -70], ['小李', 70]]], ['广州', 1080, 760, [['小陈', 0]]]];
const HZ = [1480, 520];
function sceneTrip(t) {
  const G = C.g;
  withPop(t, C.hz - 0.1, HZ[0], HZ[1], () => { fs(E(HZ[0], HZ[1], 22, 22), P.red, 0); txt('杭州 · 周五', HZ[0], HZ[1] + 56, 30, { w: 900, align: 'center', col: P.red }); });
  CITIES.forEach(([c, x, y, ps], i) => {
    withPop(t, C.three - 0.2 + i * 0.2, x, y, () => { fs(E(x, y, 12, 12), P.ink, 0); txt(c, x, y - 26, 28, { w: 900, align: 'center' }); });
    ps.forEach(([n, dx], j) => withPop(t, C.five - 0.3 + (i * 2 + j) * 0.1, x + dx, y + 70, () => person(x + dx, y + 70, n, { x: n === '小王' && t > C.wang, col: n === '你' ? '#f6c9a8' : undefined })));
    const k = eo(prog(t, C.hz + i * 0.15, .7)); if (k > 0) { ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = P.grey; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lerp(x, HZ[0], k), lerp(y, HZ[1], k)); ctx.stroke(); ctx.restore(); }
  });
  if (t > C.hotel - 0.1) withPop(t, C.hotel, 1640, 640, () => { fs(RR(1570, 600, 150, 70, 10), P.fill, 3.5); txt('🏨 酒店', 1645, 646, 24, { align: 'center' }); });
  if (t > C.room - 0.1) withPop(t, C.room, 1640, 730, () => { fs(RR(1570, 690, 150, 70, 10), P.fill, 3.5); txt('会议室', 1645, 736, 24, { align: 'center' }); });
  // all five tickets at once
  if (t > C.burst - 0.1) ['小王', '小张', '你', '小李', '小陈'].forEach((n, i) => { const t0 = C.burst + i * 0.12; if (t < t0) return; const u = eo(prog(t, t0, .3)), bad = n === '小王' && t > C.wang;
    ctx.save(); ctx.globalAlpha *= bad ? 0.55 : 1; ticket(lerp(1000, 720, u), 240 + i * 120, -0.04 + i * 0.02, `周五 · ${n}`, '已出票', bad ? P.red : P.ink); ctx.restore(); });
  stamp('走不了', 760, 360, C.wang + 0.6, t, -0.08);
  host(t, { armR: poseAt([[0, POSE.hang], [C.team - 0.2, POSE.point], [C.burst, POSE.raise], [C.oops, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.burst, POSE.hip], [C.oops, POSE.cheeks]], t),
    eyes: t > C.oops ? 'big' : 'open', mouth: t > C.oops ? 'o' : 'smile', brows: t > C.oops ? 1 : 0 });
}
function sceneSplit(t) {
  const G = C.g, A = [['订票', 800, C.a1, C.as1, '酒店在市区吧'], ['订酒店', 1200, C.a2, C.as2, '住机场附近吧'], ['管预算', 1600, C.a3, C.as3, '等它俩先报数']];
  A.forEach(([n, x, t0, ta, s]) => { withPop(t, t0 - 0.1, x, 560, () => agentBox(x, 560, n, { w: 230, h: 110, size: 34, f: SANS }));
    if (t > ta - 0.1) withPop(t, ta, x, 400, () => bubble(x, 400, s, ta, t, 32, P.soft));
    if (t > C.stuck - 0.1) spinner(x, 680, 22, t); });
  if (t > C.stuck) { ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.setLineDash([8, 8]); [[915, 1085], [1315, 1485]].forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a, 560); ctx.lineTo(b, 560); ctx.stroke(); }); ctx.restore();
    withPop(t, C.stuck + 0.2, 1200, 780, () => label('谁也没动', 1200, 790, 34, P.red, 'center')); }
  if (t > C.lost - 0.2) withPop(t, C.lost - 0.1, 1200, 220, () => { fs(RR(900, 190, 600, 60, 30), P.fill, 4); fs(RR(906, 196, 120, 48, 24), '#cfc8bb', 0); txt('进度：？', 1200, 232, 28, { w: 900, align: 'center', col: P.soft }); });
  host(t, { armR: poseAt([[0, POSE.point], [C.stuck, POSE.shrug], [C.lost, POSE.scratch]], t), armL: poseAt([[0, POSE.hang], [C.stuck, POSE.shrug]], t),
    eyes: t > C.lost ? 'up' : t > C.stuck ? 'flat' : 'open', brows: t > C.lost ? -1 : 0 });
}
function sceneHello(t) {
  const G = C.g, out = 1 - prog(t, C.last - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.me - 0.1, 560, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.3, 1200, 560, () => { fs(RR(940, 510, 520, 80, 40), P.red, 0); txt('Agent 开发篇 · 第 5 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    ctx.restore(); }
  if (t > C.last - 0.3 && t < C.this - 0.2) {
    withPop(t, C.last - 0.2, 1200, 290, () => txt('前四集', 1200, 300, 40, { align: 'center', col: P.soft }));
    [['循环', 780], ['保险', 1060], ['记性', 1340], ['工具', 1620]].forEach(([s, x], i) => withPop(t, C.last + 0.6 + i * 0.7, x, 480, () => { fs(RR(x - 110, 430, 220, 100, 50), P.fill, 4); txt(s + ' ✓', x, 498, 42, { w: 900, align: 'center' }); }));
  }
  if (t > C.this - 0.3) {
    withPop(t, C.this - 0.2, 1200, 330, () => txt('分工', 1200, 380, 140, { w: 900, align: 'center' }));
    [[C.k1, '写死还是交给它', 760], [C.k2, '先计划', 1090], [C.k3, '怎么分工', 1360], [C.k4, '人在哪插手', 1650]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 600, () => chip(x, 600, s, P.red)));
  }
  const hi = t < C.title + 1.0;
  host(t, { armR: poseAt([[0, POSE.wave], [C.title + 1.0, POSE.hang], [C.last - 0.3, POSE.point], [C.this - 0.4, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.this - 0.4, POSE.hip]], t), eyes: hi && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile' });
}
