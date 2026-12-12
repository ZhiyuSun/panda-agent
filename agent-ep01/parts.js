// ---------- season 1 opener / closer ----------
const PARTS = [['循环', 'loop'], ['工具调用', 'slip'], ['工具说明书', 'doc'], ['输出校验', 'gate'], ['出错处理', 'err']];
function partIcon(kind, x, y) {
  ctx.save(); ctx.strokeStyle = P.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (kind === 'loop') { ctx.beginPath(); ctx.arc(x, y, 34, 0.5, TAU - 0.2); ctx.stroke(); ctx.fillStyle = P.red; ctx.beginPath(); ctx.moveTo(x + 34, y - 18); ctx.lineTo(x + 48, y + 4); ctx.lineTo(x + 22, y + 2); ctx.fill(); }
  if (kind === 'slip') { fs(RR(x - 40, y - 30, 80, 60, 4), P.fill, 4.5); ctx.fillStyle = P.red; ctx.fillRect(x - 38, y - 28, 8, 56); ctx.fillStyle = P.ink; ctx.fillRect(x - 20, y - 12, 44, 5); ctx.fillRect(x - 20, y + 4, 30, 5); }
  if (kind === 'doc') { fs(RR(x - 32, y - 40, 64, 80, 4), P.fill, 4.5); ctx.fillStyle = P.ink; for (let k = 0; k < 4; k++) ctx.fillRect(x - 20, y - 24 + k * 15, k === 3 ? 22 : 40, 5); }
  if (kind === 'gate') { ctx.beginPath(); ctx.moveTo(x - 34, y + 38); ctx.lineTo(x - 34, y - 26); ctx.lineTo(x + 34, y - 26); ctx.lineTo(x + 34, y + 38); ctx.stroke(); ctx.strokeStyle = '#3f8f4e'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 14, y + 6); ctx.lineTo(x - 2, y + 18); ctx.lineTo(x + 18, y - 8); ctx.stroke(); }
  if (kind === 'err') { const p = new Path2D(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; k ? p.lineTo(x + 40 * Math.cos(a), y + 40 * Math.sin(a)) : p.moveTo(x + 40 * Math.cos(a), y + 40 * Math.sin(a)); } p.closePath(); fs(p, P.fill, 4.5, P.red); txt('!', x, y + 18, 50, { w: 900, align: 'center', col: P.red }); }
  ctx.restore();
}
function partCard(i, x, y, lit, check = 0, rot = 0) {
  const [name, kind] = PARTS[i];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.globalAlpha *= 0.45 + 0.55 * lit;
  shadowRect(-110, -110, 220, 220, 14); fs(RR(-110, -110, 220, 220, 14), P.fill, lit > 0.5 ? 5 : 3.5, lit > 0.5 ? P.red : P.ink);
  fs(E(-82, -82, 20, 20), P.ink, 0); txt(String(i + 1), -82, -72, 26, { f: 'JB', w: 500, align: 'center', col: P.fill });
  partIcon(kind, 0, -16); txt(name, 0, 80, 30, { align: 'center' });
  if (check > 0) { ctx.save(); ctx.strokeStyle = '#3f8f4e'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); const k = eo(check);
    ctx.moveTo(60, -100); ctx.lineTo(60 + 22 * Math.min(1, k * 2), -100 + 22 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(82 + 40 * (k - 0.5) * 2, -78 - 60 * (k - 0.5) * 2); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// five cards: from a row (u = 0) into a ring around the centre (u = 1)
function partsLayout(i, u, cx = 1200, cy = 470) {
  const rx = 640 + i * 270 + 0, ry = 470, a = -Math.PI / 2 + i * TAU / 5, kx = cx + 330 * Math.cos(a), ky = cy + 300 * Math.sin(a) * 0.95;
  return [lerp(rx, kx, eio(u)), lerp(ry, ky, eio(u)), lerp(0, 0, u) * 1, lerp(1, 0.72, eio(u))];
}
function ringArrows(u, cx = 1200, cy = 470) {
  if (u <= 0) return; ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -performance.now() * 0; ctx.globalAlpha *= u;
  ctx.beginPath(); ctx.ellipse(cx, cy, 330, 285, 0, 0, TAU * u); ctx.stroke(); ctx.restore();
}
function sceneOpen(t) {
  const G = C.g, lit = i => eo(prog(t, [C.p1, C.p2, C.p3, C.p4, C.p5][i] - 0.15, .3)), ring = prog(t, C.mini - 1.0, 1.0);
  // title
  const tOut = 1 - prog(t, G[1] - 0.3, .4);
  if (tOut > 0) { ctx.save(); ctx.globalAlpha *= tOut;
    withPop(t, C.me - 0.1, 520, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.4, 1200, 560, () => { fs(RR(930, 510, 540, 80, 40), P.red, 0); txt('Agent 篇 · 第 1 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    ctx.restore(); }
  // the Agent box splits open into parts
  if (t > G[1] - 0.3 && t < C.five + 0.3) {
    const sp = eio(prog(t, C.split, .6)), a = eo(prog(t, G[1] - 0.3, .4)) * (1 - prog(t, C.five - 0.2, .4));
    ctx.save(); ctx.globalAlpha *= a;
    ctx.save(); ctx.translate(-260 * sp, 40 * sp); ctx.rotate(-0.15 * sp); fs(RR(900, 300, 300, 340, [24, 0, 0, 24]), P.fill, LW); if (sp < 0.3) txt('Age', 1060, 500, 90, { f: 'JB', w: 500, align: 'center' }); ctx.restore();
    ctx.save(); ctx.translate(260 * sp, 40 * sp); ctx.rotate(0.15 * sp); fs(RR(1200, 300, 300, 340, [0, 24, 24, 0]), P.fill, LW); if (sp < 0.3) txt('nt', 1300, 500, 90, { f: 'JB', w: 500, align: 'center' }); ctx.restore();
    if (sp > 0.3) for (let i = 0; i < 5; i++) { const k = prog(t, C.split + 0.2 + i * 0.08, .5); ctx.save(); ctx.translate(1200 + (i - 2) * 90 * k, 470 - Math.sin(k * Math.PI) * 120); ctx.rotate(k * 3 * (i % 2 ? 1 : -1)); fs(E(0, 0, 26, 26), P.fill, 4.5); ctx.restore(); }
    withPop(t, C.parts - 0.1, 1200, 220, () => label('里面有哪些零件？', 1200, 220, 44, P.red, 'center'));
    ctx.restore();
  }
  if (t > C.five - 0.4) {
    if (ring < 0.3) withPop(t, C.five - 0.3, 1200, 190, () => { ctx.save(); ctx.globalAlpha *= 1 - ring / 0.3; txt('一共五节', 1200, 200, 56, { w: 900, align: 'center' }); ctx.restore(); });
    for (let i = 0; i < 5; i++) { const [x, y, , s] = partsLayout(i, ring); withPop(t, C.five - 0.2 + i * 0.08, x, y, () => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); partCard(i, 0, 0, lit(i)); ctx.restore(); }); }
    ringArrows(prog(t, C.mini - 0.3, 1.0));
    if (ring > 0.5) withPop(t, C.mini - 0.2, 1200, 470, () => { txt('最小的', 1200, 450, 44, { w: 900, align: 'center' }); txt('Agent', 1200, 520, 64, { f: 'JB', w: 500, align: 'center', col: P.red }); });
  }
  const hi = t < G[1];
  host(t, { armR: poseAt([[0, POSE.wave], [G[1] - 0.2, POSE.hang], [C.split - 0.3, POSE.raise], [C.five - 0.4, POSE.point], [C.mini - 0.6, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.split - 0.3, POSE.raise], [C.five - 0.4, POSE.hang], [C.mini - 0.6, POSE.hip]], t),
    eyes: (hi || t > C.mini + 0.5) && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile' });
}
function sceneSeasonEnd(t) {
  const G = C.g, chk = i => prog(t, [C.o1, C.o2, C.o3, C.o4, C.o5][i] - 0.1, .35), ring = prog(t, C.build - 0.2, 1.0), out = 1 - prog(t, G[5] - 0.3, .4);
  if (out > 0) {
    ctx.save(); ctx.globalAlpha *= out;
    if (ring < 0.3) withPop(t, 0.1, 1200, 190, () => { ctx.save(); ctx.globalAlpha *= 1 - ring / 0.3; txt('这一集 · 五个零件', 1200, 200, 56, { w: 900, align: 'center' }); ctx.restore(); });
    for (let i = 0; i < 5; i++) { const [x, y, , s] = partsLayout(i, ring); withPop(t, 0.2 + i * 0.08, x, y, () => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); partCard(i, 0, 0, chk(i) > 0 ? 1 : 0.6, chk(i)); ctx.restore(); }); }
    if (t > C.code - 0.2 && ring <= 0) withPop(t, C.code - 0.2, 910, 680, () => label('真正动手的是你的代码', 910, 690, 34, P.red, 'center'));
    ringArrows(prog(t, C.build, 1.0));
    if (ring > 0.5) withPop(t, C.mini - 0.2, 1200, 470, () => { txt('能干活的', 1200, 450, 40, { w: 900, align: 'center' }); txt('最小 Agent', 1200, 520, 56, { f: FJ, w: 700, align: 'center', col: P.red }); });
    ctx.restore();
  }
  if (t > G[5] - 0.3) {
    withPop(t, G[5], 990, 300, () => { fs(RR(880, 268, 220, 60, 30), P.red, 0); txt('下一集', 990, 310, 32, { align: 'center', col: P.fill }); });
    withPop(t, C.s2 + 0.6, 1300, 450, () => txt('让它跑得更靠谱', 880, 470, 88, { w: 900 }));
    [[C.r1, '重试', 880], [C.r2, '中断恢复', 1080], [C.r3, '别原地打转', 1360]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x + 60, 590, () => { ctx.save(); ctx.font = `700 40px ${SANS}`; const w = ctx.measureText(s).width + 44; ctx.restore(); fs(RR(x, 550, w, 70, 35), P.fill, 4, P.red); txt(s, x + w / 2, 598, 40, { align: 'center', col: P.red }); }));
    withPop(t, C.end - 1.5, 1200, 760, () => txt('下集见 👋', 880, 770, 48, { w: 900, col: P.soft }));
  }
  const nxt = t > G[5] - 0.3, bye = t > C.end - 1.6;
  host(t, { armR: poseAt([[0, POSE.hang], [0.2, POSE.raise], [C.o1 - 0.3, POSE.point], [C.mini - 0.4, POSE.raise], [G[5] - 0.3, POSE.raise], [C.end - 1.6, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.mini - 0.4, POSE.hip], [C.end - 1.6, POSE.hang]], t), eyes: (t > C.mini || bye) && !speaking(t) ? 'happy' : 'open', mouth: nxt || bye ? 'grin' : 'smile',
    held: nxt && !bye ? (ax, ay) => placard(ax - 6, ay + 6, '下一集', 0.05 * Math.sin(t * 6)) : null });
}
