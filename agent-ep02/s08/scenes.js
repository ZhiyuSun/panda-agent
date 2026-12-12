// ---------- section 3 · going round in circles ----------
function treadmill(t, on) {
  const x0 = HOME.x - 150, x1 = HOME.x + 150, y = 884;
  fs(RR(x0, y - 10, x1 - x0, 26, 13), '#3a363a', 0);
  ctx.save(); ctx.strokeStyle = '#8d867b'; ctx.lineWidth = 3; const off = on ? (t * 220) % 30 : 0;
  for (let x = x0 + 10 - off; x < x1 - 6; x += 30) { if (x < x0 + 8) continue; ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x - 8, y + 12); ctx.stroke(); } ctx.restore();
  fs(E(x0 + 6, y + 3, 16, 16), P.fill, 4); fs(E(x1 - 6, y + 3, 16, 16), P.fill, 4);
  ctx.fillStyle = P.ink; ctx.fillRect(x1 + 4, y - 200, 8, 210); fs(RR(x1 - 30, y - 230, 80, 44, 8), P.fill, 4); txt(on ? 'ON' : 'OFF', x1 + 10, y - 198, 22, { f: 'JB', w: 500, align: 'center', col: on ? P.red : P.grey });
}
function sweat(t) {
  for (let i = 0; i < 2; i++) { const u = (t * 1.6 + i * 0.5) % 1, [x, y] = atP(450 + i * 20, 470 + u * 60); ctx.save(); ctx.globalAlpha *= 1 - u;
    const p = new Path2D(); p.moveTo(x, y - 14); p.quadraticCurveTo(x + 10, y, x, y + 6); p.quadraticCurveTo(x - 10, y, x, y - 14); fs(p, '#bfe3f2', 2.5, '#5aa9c9'); ctx.restore(); }
}
const SEARCH = [['search_flights', 28, { f: 'JB', w: 500 }], ['下周一 · 上海', 26, { col: P.soft }]];
function sceneSpin(t) {
  const G = C.g, running = t < G[3] + 0.6;
  treadmill(t, running);
  // the same call, again and again
  [C.q1, C.q2, C.q3].forEach((t0, i) => withPop(t, t0 - 0.1, 820 + i * 40, 300 + i * 40, () => slipNote(820 + i * 40, 300 + i * 40, 320, 130, -0.05 + i * 0.04, SEARCH)));
  // the round counter climbs to the cap
  const n = t < C.maxr - 0.3 ? Math.min(3, Math.floor((t - C.q1 + 0.2) / 1.15) + 1) : Math.min(20, 3 + Math.floor(eio(prog(t, C.maxr - 0.3, 2.4)) * 17));
  if (t > C.q1 - 0.1) withPop(t, C.q1 - 0.1, 1450, 330, () => { fs(E(1450, 330, 130, 130), P.fill, LW, n >= 20 ? P.red : P.ink); txt('第', 1450, 270, 30, { align: 'center', col: P.soft });
    txt(String(Math.max(1, n)), 1450, 368, 110, { f: 'JB', w: 500, align: 'center', col: n >= 20 ? P.red : P.ink }); txt('轮', 1450, 420, 30, { align: 'center', col: P.soft }); });
  if (t > C.maxr - 0.2) withPop(t, C.maxr - 0.2, 1450, 520, () => { fs(RR(1270, 490, 360, 64, 32), P.code.bg, 0); txt('MAX_ROUNDS = 20', 1450, 533, 30, { f: 'JB', w: 500, align: 'center', col: '#ff8f6b' }); });
  if (t > C.spent - 0.3) { withPop(t, C.spent - 0.3, 1100, 680, () => { fs(RR(940, 640, 320, 80, 40), P.fill, 4, P.red); txt('⏱ 时间 +3 分钟', 1100, 693, 32, { align: 'center', col: P.red }); });
    withPop(t, C.spent, 1480, 680, () => { fs(RR(1320, 640, 320, 80, 40), P.fill, 4, P.red); txt('￥ 模型调用费', 1480, 693, 32, { align: 'center', col: P.red }); }); }
  host(t, { step: running ? t * 15 + 0.01 : 0, armR: poseAt([[0, POSE.hang], [C.maxr - 0.3, POSE.point]], t) + (running ? 0.4 * Math.sin(t * 15) : 0),
    armL: poseAt([[0, POSE.hang]], t) - (running ? 0.4 * Math.sin(t * 15) : 0), eyes: t > C.spent ? 'big' : 'open', mouth: 'o', brows: t > C.spent ? 1 : 0 });
  if (running) sweat(t);
}
function sceneRepeat(t) {
  const G = C.g, stop = t > C.stuck;
  treadmill(t, !stop);
  [0, 1, 2].forEach(i => { const x = 760 + i * 370; withPop(t, G[3] + 0.1 + i * 0.25, x, 330, () => slipNote(x, 330, 320, 130, 0, SEARCH));
    if (i < 2) withPop(t, C.same + i * 0.2, x + 185, 330, () => txt('=', x + 185, 350, 60, { f: 'JB', w: 500, align: 'center', col: P.red })); });
  if (t > C.three - 0.1) withPop(t, C.three - 0.1, 1130, 200, () => label('连续三次，一模一样', 1130, 200, 36, P.red, 'center'));
  if (stop) withPop(t, C.stuck, 1130, 470, () => { fs(RR(980, 430, 300, 80, 40), P.red, 0); txt('卡住了 · 叫停', 1130, 484, 36, { align: 'center', col: P.fill }); });
  // two ways out
  if (t > C.hint - 0.3) withPop(t, C.hint - 0.2, 900, 690, () => { llm(780, 690, t, { s: 0.55 }); chat(880, 640, 330, '换个思路试试', 'bot', C.hint, t, 30); });
  if (t > C.ask - 0.3) withPop(t, C.ask - 0.2, 1480, 690, () => { txt('或', 1290, 705, 40, { w: 900, col: P.grey, align: 'center' }); ic_user(1420, 690); chat(1490, 640, 300, '停下来问用户', 'user', C.ask, t, 30); });
  host(t, { step: stop ? 0 : t * 15 + 0.01, armR: poseAt([[0, POSE.point], [C.stuck - 0.2, POSE.raise], [C.hint - 0.3, POSE.point]], t) + (stop ? 0 : 0.4 * Math.sin(t * 15)),
    armL: poseAt([[0, POSE.hang], [C.stuck - 0.2, POSE.hip]], t) - (stop ? 0 : 0.4 * Math.sin(t * 15)), eyes: stop && !speaking(t) ? 'happy' : 'open', mouth: stop ? 'smile' : 'o' });
  if (!stop) sweat(t);
}
function ic_user(x, y) { fs(E(x, y - 30, 26, 26), P.fill, 4.5); fs(RR(x - 42, y + 2, 84, 56, 26), P.fill, 4.5); }
function sceneDone(t) {
  const G = C.g;
  withPop(t, G[5], 1180, 210, () => txt('它不知道什么才算做完', 1180, 220, 52, { w: 900, align: 'center' }));
  if (t > C.lst - 0.3) withPop(t, C.lst - 0.2, 1000, 520, () => {
    shadowRect(720, 300, 560, 440, 10); fs(RR(720, 300, 560, 440, 10), '#fffaf0', LW); fs(RR(900, 280, 200, 44, 10), '#c9853a', 4);
    txt('完成清单', 1000, 380, 44, { w: 900, align: 'center' });
    const ok = [t > C.check + 0.2, t > C.check + 0.6, false], bad = t > C.check + 1.0;
    [[C.i1, '机票订单号'], [C.i2, '酒店订单号'], [C.i3, '行程已发出']].forEach(([t0, s], i) => { if (t < t0 - 0.2) return; const y = 460 + i * 90;
      fs(RR(770, y - 34, 44, 44, 6), P.fill, 4); txt(s, 840, y, 38, { col: P.ink });
      if (ok[i]) txt('✓', 792, y + 2, 44, { w: 900, align: 'center', col: '#3f8f4e' }); if (i === 2 && bad) txt('✗', 792, y + 2, 44, { w: 900, align: 'center', col: P.red }); });
  });
  if (t > C.claim - 0.2) { withPop(t, C.claim - 0.2, 1540, 400, () => { llm(1480, 360, t, { s: 0.55 }); chat(1400, 450, 340, '都办好了！', 'bot', C.claim, t, 34); }); }
  if (t > C.miss - 0.3) { arrow([[1380, 620], [1340, 640], [1300, 650], [1290, 655]], 0, P.red, 5); withPop(t, C.miss - 0.2, 1540, 640, () => { fs(RR(1350, 600, 390, 84, 12), P.code.bg, 0); txt('还差：发行程', 1545, 654, 36, { align: 'center', col: '#ff8f6b' }); }); }
  host(t, { armR: poseAt([[0, POSE.hang], [G[5], POSE.think], [C.lst - 0.3, POSE.point], [C.check, POSE.raise], [C.miss, POSE.point]], t),
    armL: poseAt([[0, POSE.hang], [C.lst - 0.3, POSE.hold], [C.check, POSE.hip]], t), eyes: t < C.lst - 0.3 ? 'up' : 'open' });
}
function sceneRhyme3(t) { mnemonic(t, C.rhyme - 0.1, '设上限，盯重复，说清什么算做完');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' }); }
