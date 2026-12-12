// ---------- section 2 · crash recovery: a long road with checkpoints ----------
const ST = [[900, '查航班'], [1700, '订机票'], [2500, '订酒店'], [3300, '付款'], [4100, '发行程']];   // stations (world x)
const at_ = i => ST[i][0] - 600;   // where the panda stands to work at station i
const PATH = () => { const G = C.g; return [[0, at_(1), 0], [C.rst + 0.4, at_(0), 0.01], [C.again - 0.2, at_(1), 1.4],
  [G[3] + 0.2, at_(0), 0.01], [C.r2 - 1.4, at_(1), 1.2], [C.rst2 + 0.4, at_(0), 0.01], [C.jump - 0.1, at_(2), 1.6],
  [G[6] + 0.1, at_(3), 1.2]]; };
function pathAt(t) {
  const K = PATH(); let x = K[0][1], step = 0;
  for (let i = 1; i < K.length; i++) { const [t0, x1, d] = K[i], x0 = K[i - 1][1]; if (t < t0) break; const u = clamp((t - t0) / d); x = lerp(x0, x1, eio(u)); if (u > 0 && u < 1 && d > 0.1) step = (t - t0) * 15 + 0.01; }
  return { x, step };
}
function flag(x, t0, t, label) {
  if (t < t0) return; const k = back(prog(t, t0, .4));
  ctx.save(); ctx.translate(x, 882); ctx.scale(1, k); ctx.fillStyle = P.ink; ctx.fillRect(-3, -180, 6, 180);
  const f = new Path2D(); f.moveTo(3, -180); f.lineTo(90 + 6 * Math.sin(t * 6), -160); f.lineTo(3, -138); f.closePath(); fs(f, P.red, 3);
  ctx.restore(); if (label) txt(label, x + 14, 870, 22, { col: P.soft });
}
function station(x, name, t) {
  fs(RR(x - 8, 560, 16, 322, 4), P.fill, 4);
  ctx.save(); ctx.translate(x, 520); ctx.rotate(-0.02); shadowRect(-110, -48, 220, 96, 8); fs(RR(-110, -48, 220, 96, 8), P.fill, 4.5); txt(name, 0, 14, 40, { w: 900, align: 'center' }); ctx.restore();
}
function ledgerHUD(t, rows) {   // the notebook, pinned to the screen
  const x = 1330, y = 150, w = 520, h = 70 + Math.max(3, rows.length) * 58;
  shadowRect(x, y, w, h, 8); fs(RR(x, y, w, h, 8), '#fffaf0', 4); ctx.fillStyle = P.red; ctx.fillRect(x + 54, y + 4, 3, h - 8);
  txt('账本', x + 80, y + 48, 34, { f: 'ZK', w: 400 }); txt('ledger.json', x + w - 24, y + 46, 22, { f: 'JB', w: 500, col: P.grey, align: 'right' });
  rows.forEach(([t0, s, col, hl], i) => { const k = eo(prog(t, t0, .35)); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
    const yy = y + 108 + i * 58; if (hl) { ctx.fillStyle = 'rgba(226,65,47,0.12)'; ctx.fillRect(x + 60, yy - 40, w - 70, 54); }
    txt(s, x + 80, yy, 30, { f: FJ, w: 700, col: col || P.ink }); ctx.restore(); });
  tape(x + w / 2, y, 120, 0.04);
}
function sceneRoad(t) {
  const G = C.g, me = pathAt(t), cam = me.x;
  ctx.save(); ctx.translate(-cam, 0);
  ST.forEach(([x, n]) => station(x, n, t));
  // station details
  withPop(t, 0, ST[1][0] + 200, 700, () => ticket(ST[1][0] + 230, 700, -0.06, '机票', 'F-1023'));
  if (t > C.twice - 0.2 && t < G[3]) { withPop(t, C.twice - 0.2, ST[1][0] + 250, 720, () => ticket(ST[1][0] + 270, 740, 0.08, '机票', 'F-1024', P.red)); stamp('重复订票', ST[1][0] + 250, 620, C.twice + 0.3, t, -0.1); }
  if (t > C.jump + 1.5) withPop(t, C.jump + 1.5, ST[2][0] + 220, 700, () => ticket(ST[2][0] + 230, 700, -0.04, '酒店', 'H-88'));
  withPop(t, G[6] + 1.0, ST[3][0] + 280, 640, () => payBox(ST[3][0] + 300, 650));
  if (t > C.paid && t < C.intent - 0.3) moneyOut(ST[3][0] + 300, 560, C.paid, t);
  if (t > C.ask - 0.2) { arrow([[ST[3][0] + 40, 720], [ST[3][0] + 80, 720], [ST[3][0] + 120, 720], [ST[3][0] + 150, 720]], eo(prog(t, C.ask, .4)), P.ink, 5);
    withPop(t, C.ask + 0.2, ST[3][0] + 120, 770, () => txt('查 TRIP-7F3A', ST[3][0] + 100, 790, 24, { f: 'JB', w: 500, align: 'center', col: P.soft })); }
  if (t > C.know) withPop(t, C.know, ST[3][0] + 300, 790, () => label('已付 ✓', ST[3][0] + 300, 800, 36, '#3f8f4e', 'center'));
  // flags: one per finished step (only once we keep a ledger)
  flag(ST[0][0] + 60, C.r1, t); flag(ST[1][0] + 60, C.r2, t); flag(ST[2][0] + 60, C.jump + 1.8, t); flag(ST[3][0] + 60, C.know + 0.3, t);
  if (t > C.jump && t < G[6]) withPop(t, C.jump + 0.4, ST[1][0], 440, () => label('跳过 ✓', ST[1][0], 440, 32, '#3f8f4e', 'center'));
  ctx.restore();
  // the ledger
  if (t > C.ledger - 0.2) {
    const pay = t < C.cut + 0.3 ? null : t < C.intent - 0.1 ? [C.cut + 0.3, '付款  ？（没来得及记）', P.red, true] : t < C.know ? [C.intent - 0.1, '准备付款 · TRIP-7F3A', P.red, true] : [C.know, '付款 ✓ TRIP-7F3A', P.ink];
    const rows = [[C.r1, '查航班 ✓'], [C.r2, '订机票 ✓ F-1023', null, t > C.flip && t < C.jump + 0.4], [C.jump + 1.6, '订酒店 ✓ H-88']]; if (pay) rows.push(pay);
    ctx.save(); ctx.globalAlpha *= 1 - prog(t, C.g[9] - 0.3, .4); withPop(t, C.ledger - 0.2, 1590, 300, () => ledgerHUD(t, rows)); ctx.restore();
    if (t > C.disk - 0.1 && t < G[4]) withPop(t, C.disk - 0.1, 1590, 600, () => { label('存在硬盘 / 数据库里', 1590, 620, 30, P.soft, 'center'); });
  }
  // rewinds and restarts
  const rewind = (t0) => { if (t > t0 && t < t0 + 0.7) { ctx.save(); ctx.globalAlpha = 0.25 * Math.sin(Math.PI * (t - t0) / 0.7); ctx.fillStyle = '#7a7fa0'; ctx.fillRect(0, 0, W, H); ctx.restore(); txt('⏪ 倒带', 960, 200, 56, { w: 900, align: 'center', col: '#4d5270' }); } };
  rewind(G[3]); rewind(C.intent - 0.6);
  const dark = t0 => { if (t > t0 - 0.1 && t < t0 + 0.9) { const a = Math.min(1, (t - t0 + 0.1) / 0.15) * Math.min(1, (t0 + 0.9 - t) / 0.3); ctx.save(); ctx.globalAlpha = 0.82 * a; ctx.fillStyle = '#121014'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a; txt('程序重启', 960, 300, 64, { w: 900, align: 'center', col: P.fill }); ctx.restore(); } };
  dark(C.rst); dark(C.rst2); dark(C.cut); dark(G[8]);
  if (t > C.forget - 0.2 && t < C.again - 0.2) withPop(t, C.forget, 640, 380, () => txt('我在哪？要干嘛？', 640, 400, 40, { w: 900, col: P.soft }));
  if (t > G[9] - 0.3) mnemonic(t, C.rhyme - 0.1, '每走一步，插一面旗');
  const asleep = [C.rst, C.rst2, C.cut, G[8]].some(t0 => t > t0 && t < t0 + 0.85), lost = t > C.forget - 0.2 && t < C.again - 0.2, oops = t > C.twice && t < G[3];
  const reading = t > C.flip - 0.3 && t < C.jump - 0.1;
  host(t, { dx: 0, step: me.step,
    armR: poseAt([[0, POSE.point], [C.forget, POSE.scratch], [C.again - 0.2, POSE.hang], [C.twice, POSE.cheeks], [G[3] + 0.2, POSE.raise], [C.r1, POSE.point],
      [C.flip - 0.3, POSE.hold], [C.jump - 0.1, POSE.point], [C.cut + 0.6, POSE.cheeks], [C.intent, POSE.raise], [C.ask, POSE.give], [C.know + 0.3, POSE.raise], [C.rhyme, POSE.raise]], t),
    armL: poseAt([[0, POSE.hang], [C.twice, POSE.cheeks], [G[3] + 0.2, POSE.hang], [C.flip - 0.3, POSE.hold], [C.jump - 0.1, POSE.hang], [C.cut + 0.6, POSE.cheeks], [C.intent, POSE.hang], [C.rhyme, POSE.hip]], t),
    eyes: asleep ? 'closed' : lost ? 'up' : oops ? 'big' : 'open', brows: lost ? -1 : oops ? 1 : 0, mouth: asleep ? 'flat' : oops ? 'o' : 'smile',
    held: reading ? (ax, ay) => { ctx.save(); ctx.translate(ax - 40, ay - 70); ctx.rotate(-0.1); fs(RR(-70, -50, 140, 100, 6), '#fffaf0', 4); ctx.fillStyle = P.red; ctx.fillRect(-58, -46, 3, 92); for (let k = 0; k < 3; k++) { ctx.fillStyle = P.ink; ctx.fillRect(-40, -26 + k * 24, 80 - k * 16, 6); } ctx.restore(); } : null });
  if (asleep) txt('z z z', 470, 560, 40, { f: 'JB', w: 500, col: P.fill });
}
