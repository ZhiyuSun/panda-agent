// ---------- episode 2 opener: the incident, then hello ----------
function sceneIncident(t) {
  const G = C.g, bad = t > C.what - 0.2;
  chat(600, 150, 1240, '帮我订下周去上海的出差：查航班、订酒店、付款，再把行程发给我老板。', 'user', 0.2, t, 34);
  withPop(t, 0.3, 560, 180, () => { fs(RR(470, 150, 110, 52, 26), P.ink, 0); txt('用户', 525, 186, 26, { align: 'center', col: P.fill }); });
  // the four steps the assistant is about to do
  const steps = [[C.fl, '查航班'], [C.ht, '订酒店'], [C.py, '付款'], [C.boss, '发给老板']];
  if (!bad) steps.forEach(([t0, s], i) => withPop(t, t0 - 0.1, 760 + i * 290, 460, () => { fs(RR(650 + i * 290, 410, 220, 100, 50), P.fill, 4); txt(s, 760 + i * 290, 474, 36, { align: 'center' }); if (i < 3) arrow([[880 + i * 290, 460], [900 + i * 290, 460], [915 + i * 290, 460], [930 + i * 290, 460]], 1, P.grey, 4); }));
  if (bad) {
    stamp('事故现场', 1200, 760, C.what - 0.1, t, -0.06);
    // 1. two tickets
    withPop(t, C.two - 0.1, 800, 560, () => { ticket(780, 540, -0.08, '机票', 'MU5101 下周一'); ticket(820, 600, 0.06, '机票', 'MU5101 下周一', P.red); txt('×2', 960, 520, 56, { f: 'JB', w: 500, col: P.red }); });
    // 2. charged twice
    withPop(t, C.twice - 0.1, 1220, 560, () => { wallet(1220, 590, 1.1, t > C.twice + 0.9 ? 0.2 : t > C.twice + 0.4 ? 0.6 : 1); });
    moneyOut(1220, 520, C.twice + 0.1, t); moneyOut(1300, 560, C.twice + 0.6, t);
    // 3. the ID card flies off to a stranger
    if (t > C.idn - 0.2) { const u = eio(prog(t, C.leak - 0.3, .9)); withPop(t, C.idn - 0.2, 1600, 580, () => {
      if (u < 0.5) idCard(lerp(1560, 1640, u * 2), 580 - u * 40, -0.08); envelope(lerp(1560, 1760, u), lerp(600, 470, u), 0.1 * u, u > 0.4 ? 1 : 0.01); }); }
    withPop(t, C.leak, 1720, 420, () => { txt('→ ???@陌生邮箱', 1560, 430, 30, { f: FJ, w: 700, col: P.red }); });
  }
  const shock = t > C.what - 0.2;
  host(t, { armR: poseAt([[0, POSE.hang], [0.2, POSE.point], [C.what - 0.3, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.what - 0.3, POSE.cheeks]], t),
    eyes: shock ? (t > C.leak + 0.4 ? 'flat' : 'big') : 'open', brows: shock ? 1 : 0, mouth: shock ? 'o' : 'smile', tilt: shock ? 0.06 * Math.sin(t * 9) : 0.02 * Math.sin(t * 1.3) });
}
function sceneHello(t) {
  const G = C.g, out = 1 - prog(t, C.last - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.me - 0.1, 560, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.3, 1200, 560, () => { fs(RR(990, 510, 420, 80, 40), P.red, 0); txt('Agent 篇 · 第 2 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    ctx.restore(); }
  if (t > C.last - 0.3 && t < C.five - 0.2) withPop(t, C.last - 0.2, 1200, 450, () => {
    ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.ellipse(1200, 430, 170, 140, 0, 0, TAU); ctx.stroke(); ctx.restore();
    txt('最小 Agent', 1200, 450, 52, { f: FJ, w: 900, align: 'center' }); txt('上一集', 1200, 260, 34, { align: 'center', col: P.soft }); });
  if (t > C.five - 0.3) {
    withPop(t, C.five - 0.2, 1200, 300, () => txt('五道保险', 1200, 320, 84, { w: 900, align: 'center' }));
    for (let i = 0; i < 5; i++) withPop(t, C.five + i * 0.1, 760 + i * 220, 500, () => shield(760 + i * 220, 500, 1.15, false, String(i + 1)));
    [[C.stable, '跑得稳', 860], [C.stop, '停得住', 1200], [C.safe, '不闯祸', 1540]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 700, () => { fs(RR(x - 110, 660, 220, 76, 38), P.fill, 4, P.red); txt(s, x, 712, 38, { align: 'center', col: P.red }); }));
  }
  const hi = t < C.title + 1.0;
  host(t, { armR: poseAt([[0, POSE.wave], [C.title + 1.0, POSE.hang], [C.last - 0.3, POSE.point], [C.five - 0.4, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.five - 0.4, POSE.hip]], t), eyes: hi && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile' });
}
