// ---------- section 15 · tokens cost money, every round ----------
function pill(s, x, y, col = P.ink, size = 34) { ctx.save(); ctx.font = `700 ${size}px ${SANS}`; const w = ctx.measureText(s).width + 60; ctx.restore(); fs(RR(x - w / 2, y - size - 4, w, size * 1.9, size), col, 0); txt(s, x, y + 6, size, { align: 'center', col: P.fill }); }
function sceneMeter(t) {
  const G = C.g;
  withPop(t, 0.2, 1240, 440, () => llm(1240, 440, t, { write: t > C.outp }));
  if (t > C.tok - 0.2) withPop(t, C.tok - 0.1, 1240, 200, () => pill('按 token 收费', 1240, 200, P.red));
  if (t > C.inp - 0.3) { withPop(t, C.inp - 0.2, 760, 440, () => { mcard(640, 520, 240, 170, null); label('发过去的上下文', 760, 580, 30, P.ink, 'center'); });
    arrow([[900, 440], [960, 440], [1020, 440], [1080, 440]], eo(prog(t, C.inp, .4)), P.ink, 5);
    [0, 1, 2].forEach(i => { const u = prog(t, C.inp + 0.3 + i * 0.25, .8); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha *= 1 - u; coin(780 + i * 50, 300 - u * 80); ctx.restore(); } }); }
  if (t > C.outp - 0.3) { withPop(t, C.outp - 0.2, 1690, 440, () => { fs(RR(1560, 380, 260, 110, 22), P.fill, 3.5); for (let k = 0; k < 2; k++) { ctx.fillStyle = '#d9d3c7'; ctx.fillRect(1590, 415 + k * 34, 190 - k * 60, 12); } label('写出来的回答', 1690, 560, 30, P.ink, 'center'); });
    arrow([[1400, 440], [1450, 440], [1500, 440], [1550, 440]], eo(prog(t, C.outp, .4)), P.ink, 5);
    [0, 1].forEach(i => { const u = prog(t, C.outp + 0.3 + i * 0.25, .8); if (u > 0 && u < 1) { ctx.save(); ctx.globalAlpha *= 1 - u; coin(1660 + i * 60, 330 - u * 80); ctx.restore(); } }); }
  if (t > C.outp + 0.6) withPop(t, C.outp + 0.6, 1240, 720, () => txt('都要算钱', 1240, 740, 44, { w: 900, align: 'center', col: P.red }));
  host(t, { note: '只坐靠窗', armR: poseAt([[0, POSE.hang], [C.money - 0.2, POSE.raise], [C.inp - 0.3, POSE.point]], t), armL: poseAt([[0, POSE.hang], [C.money - 0.2, POSE.hip], [C.inp, POSE.hang]], t),
    held: (ax, ay) => wallet(ax - 20, ay - 20, 0.85, 1) });
}
function sceneGrow(t) {
  const G = C.g, x0 = 680, base = 760, bw = 46, gap = 13, maxH = 460;
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 - 20, base); ctx.lineTo(x0 + 20 * (bw + gap) + 10, base); ctx.stroke();
  txt('每一轮发送的 token（示意）', x0 - 10, 200, 30, { col: P.soft });
  const ts = C.every - 0.2, te = C.k20;
  for (let i = 0; i < 20; i++) { const t0 = lerp(ts, te - 0.3, i / 19), k = eo(prog(t, t0, .35)); if (k <= 0) continue;
    const h = maxH * (i + 1) / 20 * k, rh = maxH / 20 * k, x = x0 + i * (bw + gap);
    fs(RR(x, base - h, bw, h - rh, 3), t > C.rep - 0.1 ? '#cfc8bb' : '#e4ddd0', 2.5); fs(RR(x, base - rh, bw, rh, 3), P.red, 2.5);
    if (i === 0 || i === 4 || i === 9 || i === 19) txt(String(i + 1), x + bw / 2, base + 36, 24, { f: 'JB', w: 500, align: 'center', col: P.grey }); }
  txt('第几轮', x0 + 20 * (bw + gap) - 30, base + 70, 24, { col: P.grey, align: 'right' });
  if (t > C.r1) withPop(t, C.r1, x0 + 20, base - 80, () => label('1 千', x0 + 23, base - 50, 28, P.ink, 'center'));
  if (t > C.k20) withPop(t, C.k20, x0 + 19 * (bw + gap) + 23, base - maxH - 40, () => label('2 万', x0 + 19 * (bw + gap) + 23, base - maxH - 22, 34, P.red, 'center'));
  if (t > C.rep - 0.1) withPop(t, C.rep, 1060, 330, () => { fs(RR(860, 300, 36, 30, 4), '#cfc8bb', 2.5); txt('前面的内容：一遍遍重复付费', 910, 326, 28, { col: P.soft }); fs(RR(860, 350, 36, 30, 4), P.red, 2.5); txt('这一轮新增', 910, 376, 28, { col: P.soft }); });
  if (t > C.total - 0.2) withPop(t, C.total - 0.1, 960, 490, () => { fs(RR(700, 440, 520, 100, 16), P.fill, 4, P.red); txt('累计 21 万 token', 960, 507, 48, { w: 900, align: 'center', col: P.red }); });
  const dizzy = t > C.total;
  host(t, { note: '只坐靠窗', armR: poseAt([[0, POSE.point], [C.longer - 0.2, POSE.raise], [C.total - 0.2, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.total - 0.2, POSE.cheeks]], t),
    eyes: dizzy ? 'swirl' : 'open', mouth: dizzy ? 'o' : 'smile', held: dizzy ? null : (ax, ay) => wallet(ax - 20, ay - 20, 0.85, t > C.pricier ? 0.35 : t > C.rep ? 0.7 : 1) });
}
function tipCard(x, y, n, title, t0, t, draw) {
  withPop(t, t0 - 0.1, x, y, () => { shadowRect(x - 290, y - 140, 580, 280, 14); fs(RR(x - 290, y - 140, 580, 280, 14), P.fill, LW);
    fs(E(x - 240, y - 92, 30, 30), P.red, 0); txt(n, x - 240, y - 80, 34, { w: 900, align: 'center', col: P.fill }); txt(title, x - 196, y - 80, 34, { w: 900 }); draw(); });
}
function sceneSave(t) {
  const G = C.g;
  withPop(t, C.how - 0.1, 1210, 160, () => txt('怎么省？', 1210, 180, 56, { w: 900, align: 'center' }));
  tipCard(900, 380, '1', '控制历史的长度', C.t1, t, () => { [0, 1, 2].forEach(i => mcard(660 + i * 110, 480, 96, 90, null, { a: i < 2 ? 0.35 : 1 })); sticky(1050, 420, -0.05, '摘要', { w: 140, h: 80, size: 30 }); });
  tipCard(1520, 380, '2', 'RAG 只取相关的', C.t2, t, () => { chunk(1420, 430, -0.03, '第 5 条', '', { w: 220, h: 80, hl: true }); magnifier(1680, 400, 0.5); txt('不用整本', 1420, 500, 26, { col: P.soft, align: 'center' }); });
  tipCard(900, 690, '3', '提示缓存', C.t3, t, () => {
    [0, 1, 2].forEach(r => { const y = 650 + r * 44, k = t > C.same; fs(RR(650, y, 150, 32, 6), k ? '#cfe5c9' : '#e4ddd0', 3, k ? '#2f6b3b' : P.ink); txt('固定说明', 725, y + 24, 20, { align: 'center', col: k ? '#2f6b3b' : P.ink });
      fs(RR(806, y, 60 + r * 30, 32, 6), P.fill, 3); fs(RR(872 + r * 30, y, 44, 32, 6), P.red, 3); });
    if (t > C.cheap) txt('↓ 便宜很多', 1000, 690, 26, { f: 'ZK', w: 400, col: '#2f6b3b' });
    if (t > C.front - 0.1) txt('不变的放最前', 1000, 740, 24, { col: P.red }); });
  tipCard(1520, 690, '4', '小任务用小模型', C.t4, t, () => { llm(1420, 750, t, { s: 0.42 }); txt('→', 1530, 760, 40, { w: 900, align: 'center', col: P.grey }); txt('省钱', 1640, 762, 34, { w: 900, align: 'center', col: '#2f6b3b' }); });
  host(t, { note: '只坐靠窗', armR: poseAt([[0, POSE.scratch], [C.t1 - 0.2, POSE.point], [C.t4 + 0.6, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.t4 + 0.6, POSE.hip]], t),
    held: (ax, ay) => wallet(ax - 20, ay - 20, 0.85, lerp(0.35, 1, prog(t, C.t1, 22))) });
}
function sceneRhyme15(t) {
  mnemonic(t, C.rhyme - 0.1, '上下文就是钱，每一轮都在付');
  host(t, { note: '只坐靠窗', armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
