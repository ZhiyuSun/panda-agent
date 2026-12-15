// ---------- section 35 · how to take apart any agent: four steps ----------
const STEPS4 = [['找循环', '搜 loop · run · step', '问模型 → 执行 → 再问'], ['找工具', '给模型列了哪些工具', '每个工具的说明'], ['找刹车', '什么时候停', '何时问人 · 出错怎么办'], ['找记录', '存了什么 · 存在哪', '能不能回看']];
function stepIcon(i, x, y, t) {
  if (i === 0) loopIcon(x, y, 34, t, { label: false, lw: 6 });
  if (i === 1) { fs(RR(x - 40, y - 26, 80, 52, 8), P.code.bg, 0); txt('$_', x, y + 10, 26, { f: 'JB', w: 700, align: 'center', col: '#9bd08a' }); }
  if (i === 2) { const p = new Path2D(); for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; k ? p.lineTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40) : p.moveTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40); } p.closePath(); fs(p, P.red, 0); txt('停', x, y + 11, 30, { w: 900, align: 'center', col: P.fill }); }
  if (i === 3) { fs(RR(x - 32, y - 40, 64, 80, 6), P.fill, 3.5); ctx.fillStyle = P.lgrey; for (let j = 0; j < 4; j++) ctx.fillRect(x - 20, y - 24 + j * 16, 40 - (j % 2) * 12, 5); }
}
function sceneSteps(t) {
  const G = C.g, out = 1 - prog(t, C.noread - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.method - 0.2, 1210, 190, () => txt('拆任何一个 Agent，都用这四步', 1210, 200, 42, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4].forEach((t0, i) => { if (t < t0 - 0.2) return; const x = 640 + i * 300;
      withPop(t, t0 - 0.1, x + 135, 470, () => { const on = t > t0 && (i === 3 || t < [C.s2, C.s3, C.s4][i]);
        shadowRect(x, 280, 270, 400, 18); fs(RR(x, 280, 270, 400, 18), on ? '#fffaf0' : P.fill, on ? 5 : 4, on ? P.red : P.ink);
        fs(E(x + 135, 280, 30, 30), P.red, 0); txt(String(i + 1), x + 135, 292, 32, { w: 900, align: 'center', col: P.fill });
        stepIcon(i, x + 135, 390, t); txt(STEPS4[i][0], x + 135, 500, 40, { w: 900, align: 'center' });
        txt(STEPS4[i][1], x + 135, 565, 22, { align: 'center', col: P.soft }); txt(STEPS4[i][2], x + 135, 605, 22, { align: 'center', col: P.soft }); }); });
    if (t > C.here - 0.1) withPop(t, C.here, 1210, 760, () => { const p = new Path2D(); p.moveTo(1210, 800); p.bezierCurveTo(1170, 750, 1160, 730, 1160, 712); p.arc(1210, 712, 50, Math.PI, 0); p.bezierCurveTo(1260, 730, 1250, 750, 1210, 800); fs(p, P.red, 0); fs(E(1210, 712, 18, 18), P.fill, 0);
      txt('你在这里', 1300, 735, 32, { w: 900, col: P.red }); });
    ctx.restore(); }
  if (t > C.noread - 0.3) {
    withPop(t, C.noread - 0.2, 900, 470, () => { fs(RR(700, 300, 400, 340, 14), P.fill, 4); for (let j = 0; j < 9; j++) { ctx.fillStyle = P.lgrey; ctx.fillRect(740, 340 + j * 30, 320 - (j % 3) * 40, 8); }
      txt('从头读到尾', 900, 690, 34, { w: 900, align: 'center', col: P.grey }); ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(740, 340); ctx.lineTo(1060, 610); ctx.moveTo(1060, 340); ctx.lineTo(740, 610); ctx.stroke(); ctx.restore(); });
    if (t > C.q - 0.2) withPop(t, C.q - 0.1, 1520, 470, () => { bubble(1520, 310, '沙箱怎么做的？', C.q - 0.1, t, 30, P.ink);
      crateGrid(1340, 400, 8, 5, 38, 26, t, 1, { hl: t > C.one ? [5, 2] : null, hlLabel: '沙箱' });
      if (t > C.stop - 0.1) txt('找到就停 ✓', 1520, 690, 34, { w: 900, align: 'center', col: '#2f6b3b' }); });
  }
  if (t > G[7] - 0.3) mnemonic(t, C.rhyme - 0.1, '循环、工具、刹车、记录，四样找齐就不迷路');
  host(t, { armR: poseAt([[0, POSE.raise], [C.s1, POSE.point], [C.here, POSE.raise], [C.noread, POSE.point], [G[7] - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t),
    eyes: t > C.stop + 0.4 && !speaking(t) ? 'happy' : 'open', held: t < G[7] - 0.2 ? magnifierHeld : null });
}
