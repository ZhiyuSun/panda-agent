// ---------- episode 6 opener: one prompt line, bookings better, refunds broken, nothing in the log ----------
function promptCard(x, y, t, k) {
  shadowRect(x, y, 760, 230, 12); fs(RR(x, y, 760, 230, 12), P.fill, 4); fs(RR(x, y, 760, 50, [12, 12, 0, 0]), P.ink, 0); txt('提示词', x + 24, y + 35, 24, { w: 900, col: P.fill });
  txt('你是出差助手。按用户说的做。', x + 30, y + 110, 32, {});
  if (k > 0) { const s = '订票时优先选便宜的航班。', n = Math.floor(s.length * clamp(k)); fs(RR(x + 16, y + 140, 728, 64, 8), '#fbe9e5', 0); txt(s.slice(0, n) + (k < 1 && Math.floor(t * 4) % 2 ? '|' : ''), x + 30, y + 184, 32, { w: 900, col: P.red }); }
}
function sceneTweak(t) {
  const G = C.g;
  withPop(t, C.prompt - 0.2, 1060, 330, () => promptCard(680, 220, t, prog(t, C.line, 1.6)));
  if (t > C.tried - 0.2) [0, 1, 2].forEach(i => withPop(t, C.tried + i * 0.35, 780 + i * 300, 640, () => { ticket(780 + i * 300, 620, -0.04 + i * 0.04, '订票 · 周五', '最便宜 ✓', P.ink); }));
  if (t > C.better) withPop(t, C.better, 1630, 620, () => { fs(E(1630, 620, 50, 50), '#3f8f4e', 0); txt('✓', 1630, 640, 56, { w: 900, align: 'center', col: P.fill }); });
  stamp('上线', 1560, 330, C.ship, t, -0.1);
  host(t, { armR: poseAt([[0, POSE.type], [C.tried - 0.2, POSE.point], [C.ship - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.type], [C.tried - 0.2, POSE.hang], [C.ship - 0.2, POSE.hip]], t),
    eyes: t > C.ship + 0.2 && !speaking(t) ? 'happy' : 'open', mouth: t > C.ship ? 'grin' : 'smile' });
}
function sceneBroke(t) {
  const G = C.g, logOn = t > C.log - 0.3, bossOn = t > C.boss - 0.3;
  withPop(t, C.days - 0.1, 1200, 190, () => { fs(RR(1080, 150, 240, 70, 35), P.ink, 0); txt('三天后', 1200, 197, 34, { align: 'center', col: P.fill }); });
  // finance: refunds went wrong
  ctx.save(); ctx.globalAlpha *= 1 - prog(t, C.log - 0.3, .4);
  if (t > C.fin - 0.2) withPop(t, C.fin - 0.1, 760, 470, () => { person(760, 520, '财务', {}); });
  if (t > C.fin + 0.3) withPop(t, C.fin + 0.3, 900, 330, () => bubble(940, 330, '退票退错了！', C.fin + 0.3, t, 34, P.red));
  if (t > C.wrong - 0.3) ['小李', '小陈', '小张'].forEach((n, i) => withPop(t, C.wrong - 0.2 + i * 0.2, 1110 + i * 300, 560, () => { ticket(1110 + i * 300, 540, -0.05 + i * 0.05, `退票 · ${n}`, '退错了', P.red); }));
  ctx.restore();
  // the log: one line
  if (logOn && !bossOn) withPop(t, C.log - 0.2, 1240, 470, () => {
    shadowRect(920, 300, 680, 340, 14); fs(RR(920, 300, 680, 340, 14), P.code.bg, 3); txt('agent.log', 950, 338, 22, { f: 'JB', w: 500, col: P.code.dim });
    if (t > C.one - 0.2) txt('[12:03] ✓ 任务完成', 960, 420, 36, { f: 'JB', w: 700, col: '#9bd08a' });
    if (t > C.dunno - 0.3) { txt('……它中间做了什么？', 960, 520, 30, { col: P.code.dim }); qmarks(t, C.dunno, C.dunno + 9); } });
  // the boss
  if (bossOn) {
    withPop(t, C.boss - 0.2, 1500, 520, () => person(1500, 560, '老板', {}));
    withPop(t, C.cheap - 0.3, 1200, 330, () => bubble(1200, 330, '能换个便宜点的模型吗？', C.cheap - 0.3, t, 34, P.ink));
    if (t > C.prove - 0.2) withPop(t, C.prove - 0.1, 1000, 620, () => { fs(RR(760, 580, 520, 80, 40), P.fill, 4, P.red); txt('换了会不会变差？没法证明', 1020, 632, 30, { w: 900, align: 'center', col: P.red }); });
  }
  const panic = t > C.wrong - 0.2, sweat = t > C.dunno - 0.3 ? eo(prog(t, C.dunno - 0.3, .3)) : 0;
  host(t, { armR: poseAt([[0, POSE.hang], [C.fin, POSE.point], [C.wrong, POSE.cheeks], [C.log - 0.2, POSE.scratch], [C.cant - 0.2, POSE.shrug]], t),
    armL: poseAt([[0, POSE.hang], [C.wrong, POSE.cheeks], [C.log - 0.2, POSE.hang], [C.cant - 0.2, POSE.shrug]], t),
    eyes: t > C.log - 0.2 ? 'big' : panic ? 'big' : 'open', mouth: t > C.cant - 0.2 ? 'wobble' : panic ? 'o' : 'smile', brows: panic ? -1 : 0, sweat, look: t > C.boss ? [1, 0] : [1, -0.2] });
}
function sceneHello(t) {
  const G = C.g, out = 1 - prog(t, C.last - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.me - 0.1, 560, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.3, 1200, 560, () => { fs(RR(940, 510, 520, 80, 40), P.red, 0); txt('Agent 开发篇 · 第 6 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    ctx.restore(); }
  if (t > C.last - 0.3 && t < C.this - 0.2) {
    withPop(t, C.last - 0.2, 1200, 290, () => txt('前五集', 1200, 300, 40, { align: 'center', col: P.soft }));
    [['循环', 700], ['保险', 950], ['记性', 1200], ['连接', 1450], ['分工', 1700]].forEach(([s, x], i) => withPop(t, C.last + 0.4 + i * 0.5, x, 480, () => { fs(RR(x - 105, 430, 210, 100, 50), P.fill, 4); txt(s + ' ✓', x, 498, 40, { w: 900, align: 'center' }); }));
  }
  if (t > C.this - 0.3) {
    withPop(t, C.this - 0.2, 1200, 330, () => txt('上线', 1200, 380, 140, { w: 900, align: 'center' }));
    [[C.k1, '真的好用吗', 800], [C.k2, '出了事怎么查', 1200], [C.k3, '模型怎么选', 1600]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 600, () => chip(x, 600, s, P.red)));
  }
  const hi = t < C.title + 1.0;
  host(t, { armR: poseAt([[0, POSE.wave], [C.title + 1.0, POSE.hang], [C.last - 0.3, POSE.point], [C.this - 0.4, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.this - 0.4, POSE.hip]], t), eyes: hi && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile' });
}
