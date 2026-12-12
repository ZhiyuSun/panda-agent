// ---------- section 1 · retries ----------
function reqCard(x, y, line1, line2, o = {}) {   // a request slip with an optional order-number tag
  ctx.save(); if (o.ghost) { ctx.globalAlpha *= 0.55; } slipNote(x, y, o.w || 300, 130, o.rot || -0.03, [[line1, 30, { f: FJ, w: 700 }], [line2, 26, { f: FJ, w: 500, col: P.soft }]]);
  if (o.key) { fs(RR(x - 120, y + 50, 240, 44, 22), P.red, 0); txt(o.key, x, y + 81, 24, { f: 'JB', w: 500, align: 'center', col: P.fill }); }
  ctx.restore();
}
function sceneTimeout(t) {
  const G = C.g;
  // top row: the request, the flight service, and a timeout
  withPop(t, 0.2, 760, 280, () => reqCard(760, 280, 'search_flights', '查航班：下周一 上海'));
  withPop(t, C.fl, 1560, 290, () => payBox(1560, 290, '航班服务', '✈'));
  const go = eo(prog(t, C.fl + 0.1, .5)); arrow([[920, 280], [1080, 280], [1250, 280], [1400, 280]], go, P.ink, 5);
  if (t > C.fl + 0.5 && t < C.to + 0.2) spinner(1160, 230, 22, t);
  if (t > C.to) { withPop(t, C.to, 1160, 230, () => { fs(E(1160, 230, 38, 38), P.fill, 4, P.red); ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1160, 230); ctx.lineTo(1160, 206); ctx.moveTo(1160, 230); ctx.lineTo(1178, 238); ctx.stroke(); ctx.restore(); });
    withPop(t, C.to + 0.2, 1160, 170, () => label('超时', 1160, 170, 38, P.red, 'center')); }
  // middle: retried by code, not by the model
  if (t > C.code - 0.3) withPop(t, C.code - 0.2, 900, 470, () => { fs(RR(660, 420, 480, 96, 12), P.code.bg, 3); ctx.save(); ctx.font = '500 32px JB'; let x = 690;
    for (const [c, s] of [['fn', 'retry'], ['txt', '(search_flights)']]) { ctx.fillStyle = P.code[c]; ctx.fillText(s, x, 480); x += ctx.measureText(s).width; } ctx.restore(); label('你的代码自动重试', 900, 560, 30, P.red, 'center'); });
  if (t > C.nomodel - 0.3) withPop(t, C.nomodel - 0.2, 1500, 470, () => { ctx.save(); ctx.globalAlpha *= 0.6; llm(1500, 470, t, { s: 0.6 }); ctx.restore(); txt('z z', 1600, 420, 34, { f: 'JB', w: 500, col: P.grey }); label('不用麻烦模型', 1500, 560, 30, P.soft, 'center'); });
  // bottom: back off — wait 1, 2, 4 seconds; at most three retries
  if (t > C.rule - 0.2) {
    const y = 700, waits = [[C.w1, 1], [C.w2, 2], [C.w4, 4]]; let x = 640;
    withPop(t, C.rule, 660, y, () => { fs(E(660, y, 22, 22), P.fill, 4, P.red); txt('✗', 660, y + 11, 28, { w: 900, align: 'center', col: P.red }); });
    x = 690; waits.forEach(([t0, s], i) => { const w = s * 90, k = eo(prog(t, t0 - 0.15, .5));
      if (k > 0) { ctx.fillStyle = '#e4ddd0'; ctx.fill(RR(x, y - 14, w * k, 28, 14)); txt(`等 ${s} 秒`, x + w / 2, y - 26, 24, { align: 'center', col: P.soft }); }
      const cx = x + w + 30; if (k >= 1) { fs(E(cx, y, 22, 22), P.fill, 4, i === 2 ? '#3f8f4e' : P.red); txt(i === 2 ? '✓' : '✗', cx, y + 11, 28, { w: 900, align: 'center', col: i === 2 ? '#3f8f4e' : P.red }); }
      x = cx + 30; });
    withPop(t, C.max3, 1640, y, () => { fs(RR(1500, y - 30, 280, 60, 30), P.red, 0); txt('最多重试 3 次', 1640, y + 10, 28, { align: 'center', col: P.fill }); });
  }
  // everyone retrying at once jams the service
  if (t > C.crowd - 0.2) { const k = prog(t, C.crowd - 0.2, 1.2);
    for (let i = 0; i < 14; i++) { const a = -1.2 + i * 0.18, r = lerp(420, 190, eo(clamp(k * 1.4 - i * 0.05))); ctx.save(); ctx.globalAlpha *= 0.8;
      arrow([[1560 + r * Math.cos(a + Math.PI), 290 + r * Math.sin(a + Math.PI) * 0.6], [1560 + (r - 30) * Math.cos(a + Math.PI), 290 + (r - 30) * Math.sin(a + Math.PI) * 0.6], [1560 + (r - 60) * Math.cos(a + Math.PI), 290 + (r - 60) * Math.sin(a + Math.PI) * 0.6], [1560 + (r - 90) * Math.cos(a + Math.PI), 290 + (r - 90) * Math.sin(a + Math.PI) * 0.6]], 1, P.red, 3.5); ctx.restore(); }
    stamp('更堵了', 1560, 330, C.jam - 0.1, t, 0.1); }
  host(t, { armR: poseAt([[0, POSE.hang], [0.2, POSE.point], [C.to, POSE.shrug], [C.should - 0.3, POSE.raise], [C.code - 0.3, POSE.point], [C.crowd - 0.3, POSE.cheeks]], t),
    armL: poseAt([[0, POSE.hang], [C.to, POSE.shrug], [C.should - 0.3, POSE.hang], [C.crowd - 0.3, POSE.cheeks]], t),
    eyes: t > C.crowd ? 'big' : 'open', mouth: t > C.crowd ? 'o' : 'smile' });
}
function scenePay(t) {
  const G = C.g, keyOn = t > C.key - 0.1;
  withPop(t, G[4], 780, 300, () => reqCard(780, 300, '付款 ￥2380', '出差费用', { key: keyOn ? '订单号 TRIP-7F3A' : null }));
  withPop(t, G[4] + 0.2, 1540, 330, () => payBox(1540, 330));
  arrow([[940, 290], [1100, 290], [1250, 290], [1380, 290]], eo(prog(t, C.sent - 0.1, .5)), P.ink, 5);
  // the reply never arrives: it gets stuck halfway
  if (t > C.sent + 0.4) { const u = eio(prog(t, C.sent + 0.4, 1.2)); envelope(lerp(1380, 1180, u), 380, 0.05, 0.6);
    ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = P.grey; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1380, 380); ctx.lineTo(lerp(1380, 1210, u), 380); ctx.stroke(); ctx.restore();
    if (t > C.noreply) withPop(t, C.noreply, 1180, 330, () => txt('？', 1180, 340, 48, { w: 900, align: 'center', col: P.red })); }
  if (t > C.pto) withPop(t, C.pto, 1160, 230, () => label('超时', 1160, 230, 38, P.red, 'center'));
  // "pay again?" — what would happen
  if (t > C.again2 - 0.2) {
    withPop(t, C.again2 - 0.2, 780, 520, () => reqCard(780, 520, keyOn ? '重试付款 ￥2380' : '再付一次 ￥2380', keyOn ? '用同一个订单号' : '？', { ghost: !keyOn, key: keyOn && t > C.samekey - 0.1 ? '订单号 TRIP-7F3A' : null, rot: 0.03 }));
    arrow([[940, 520], [1100, 490], [1250, 460], [1390, 432]], eo(prog(t, C.again2, .5)), keyOn ? P.ink : P.grey, 5, keyOn ? null : [10, 8]);
    if (!keyOn) stamp('不能', 820, 520, C.no - 0.05, t, -0.12);
  }
  // inside the payment system: the money was already taken
  if (t > C.charged - 0.2) withPop(t, C.charged - 0.2, 1540, 360, () => { fs(RR(1420, 330, 240, 90, 10), P.fill, 3); txt('已扣 ￥2380', 1540, 388, 32, { f: FJ, w: 900, align: 'center', col: P.red }); });
  if (t > C.lost - 0.1 && t < C.key) withPop(t, C.lost - 0.1, 1170, 440, () => label('回音没到', 1170, 445, 30, P.soft, 'center'));
  stamp('同一笔，已处理', 1540, 520, C.same + 0.2, t, -0.08);
  if (t > C.once) withPop(t, C.once, 1540, 620, () => label('只扣一次', 1540, 630, 36, '#3f8f4e', 'center'));
  if (t > C.idem - 0.2) withPop(t, C.idem - 0.1, 1200, 760, () => { txt('幂等', 900, 780, 64, { w: 900, col: P.red }); txt('做 1 次 ＝ 做 N 次', 1060, 772, 48, { f: FJ, w: 900 }); });
  // the wallet: what a blind retry would do
  const w = t < C.again2 ? 1 : t < C.notfail - 0.3 ? (t > C.again2 + 0.9 ? 0.25 : t > C.again2 + 0.4 ? 0.6 : 1) : 0.6;
  if (t > C.again2 + 0.3 && t < C.notfail) { moneyOut(430, 640, C.again2 + 0.35, t); moneyOut(500, 690, C.again2 + 0.85, t); }
  const panic = t > C.again2 + 0.3 && t < C.notfail - 0.3;
  host(t, { armR: poseAt([[0, POSE.hang], [G[4], POSE.point], [C.again2 - 0.2, POSE.hold], [C.notfail - 0.3, POSE.point], [C.idem - 0.3, POSE.raise]], t),
    armL: poseAt([[0, POSE.hold]], t), eyes: panic ? 'big' : (t > C.once && !speaking(t) ? 'happy' : 'open'), brows: panic ? 1 : 0, mouth: panic ? 'o' : 'smile',
    held: (ax, ay) => wallet(ax - 20, ay - 20, 0.9, w) });
}
function sceneRhyme(t) {
  mnemonic(t, C.rhyme - 0.1, '能重试的才重试，花钱的先认订单号');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
