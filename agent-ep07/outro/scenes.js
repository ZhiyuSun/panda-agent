// ---------- recap: the lost afternoon, replayed with the four steps; series close ----------
const CHIPS7 = ['审批', '沙箱', '说明书', '压缩', 'MCP', '子 Agent', '轨迹'];
const NAMES5 = ['小 Agent 的骨架', '大 Agent 的循环', '零件对照表', '两种取舍', '四步法'];
const EPS = ['循环', '保险', '记性', '连接', '分工', '上线', '收官'];
function sceneReplay(t) {
  const G = C.g, out = 1 - prog(t, C.five - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.back - 0.1, 1100, 180, () => { stamp('事故重演', 1560, 200, C.back, t, -0.06); txt('同一个仓库，这次不迷路', 1100, 190, 42, { w: 900, align: 'center' }); });
    withPop(t, C.small - 0.2, 870, 470, () => { fs(RR(640, 280, 460, 430, 16), P.fill, 4); txt('先看小的：mini-swe-agent', 870, 335, 28, { w: 900, align: 'center' });
      [[C.k1, '一个循环'], [C.k2, '一个工具'], [C.k3, '几道刹车'], [C.k4, '一份记录']].forEach(([t0, s], i) => { if (t < t0 - 0.1) return; txt(s, 700, 420 + i * 70, 34, { w: 900 }); txt('✓', 1040, 420 + i * 70, 40, { w: 900, col: P.red }); }); });
    if (t > C.big - 0.2) withPop(t, C.big - 0.1, 1480, 470, () => { fs(RR(1180, 280, 620, 430, 16), P.fill, 4); txt('再拆大的：Codex', 1490, 335, 28, { w: 900, align: 'center' });
      fs(RR(1220, 370, 540, 64, 32), '#f3efe6', 3); txt('🔍 run_turn', 1250, 413, 28, { f: 'JB', w: 700 }); if (t > C.search + 0.4) txt('同一个圈 ✓', 1740, 413, 24, { w: 900, align: 'right', col: P.red });
      CHIPS7.forEach((s, i) => { const t0 = C.chips + i * 0.55; if (t < C.list - 0.1) return; const x = 1260 + (i % 4) * 135, y = 500 + Math.floor(i / 4) * 80, on = t > t0;
        fs(RR(x - 60, y - 28, 120, 56, 28), on ? P.red : P.fill, 3.5, on ? P.red : P.ink); txt(s + (on ? ' ✓' : ''), x, y + 9, 22, { w: 900, align: 'center', col: on ? P.fill : P.ink }); }); });
    ctx.restore(); }
  if (t > C.five - 0.3 && t < C.quiz - 0.2) {
    withPop(t, C.five - 0.1, 1200, 260, () => txt('这一集的五件事', 1200, 280, 70, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4, C.s5].forEach((t0, i) => { const x = 720 + i * 240; withPop(t, t0 - 0.1, x, 500, () => {
      fs(E(x, 460, 44, 44), P.red, 0); txt(String(i + 1), x, 476, 44, { w: 900, align: 'center', col: P.fill }); txt(NAMES5[i], x, 580, 26, { w: 900, align: 'center' }); }); });
  }
  if (t > C.quiz - 0.2 && t < C.pause - 0.2) withPop(t, C.quiz - 0.1, 1200, 450, () => {
    shadowRect(600, 280, 1200, 360, 12); fs(RR(600, 280, 1200, 360, 12), P.fill, LW); tape(700, 280, 120, -0.2); tape(1700, 280, 120, 0.2);
    fs(RR(1110, 250, 180, 56, 28), P.red, 0); txt('思考题', 1200, 288, 30, { align: 'center', col: P.fill });
    txt('挑一个你常用的开源 Agent，按四步法', 1200, 390, 38, { w: 900, align: 'center' });
    txt('它的循环、工具、刹车、记录，分别在哪个文件？', 1200, 460, 38, { w: 900, align: 'center', col: P.red });
    txt('评论区聊聊 💬', 1200, 560, 30, { align: 'center', col: P.soft }); });
  if (t > C.pause - 0.3) {
    withPop(t, C.pause - 0.2, 1200, 230, () => txt('Agent 开发篇 · 完', 1200, 250, 64, { w: 900, align: 'center' }));
    const k = prog(t, C.seven - 0.2, 3.0);
    ctx.save(); ctx.strokeStyle = P.lgrey; ctx.lineWidth = 8; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(660, 520); ctx.lineTo(lerp(660, 1780, k), 520); ctx.stroke(); ctx.restore();
    EPS.forEach((s, i) => { const x = 680 + i * 183; if (k < i / 6.2) return; withPop(t, C.seven - 0.2 + i * 0.45, x, 520, () => {
      fs(E(x, 520, 58, 58), i === 6 ? P.red : P.fill, 4, i === 6 ? P.red : P.ink); txt(String(i + 1), x, 534, 40, { w: 900, align: 'center', col: i === 6 ? P.fill : P.ink }); txt(s, x, 620, 28, { w: 900, align: 'center' }); }); });
    if (t > C.thanks - 0.1) withPop(t, C.thanks, 1200, 730, () => txt('谢谢你一路看到这里', 1200, 740, 36, { f: 'ZK', w: 400, align: 'center', col: P.red }));
    if (t > C.bye - 0.1) withPop(t, C.bye, 1200, 810, () => txt('下个系列见 👋', 1200, 815, 34, { w: 900, align: 'center', col: P.soft }));
  }
  const quiz = t > C.quiz - 0.2 && t < C.pause - 0.3, bye = t > C.bye - 0.3;
  host(t, { armR: poseAt([[0, POSE.hang], [C.back, POSE.raise], [C.small, POSE.point], [C.five - 0.3, POSE.raise], [C.quiz - 0.2, POSE.raise], [C.pause - 0.3, POSE.raise], [C.bye - 0.3, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.five - 0.3, POSE.hip], [C.bye - 0.3, POSE.hang]], t), eyes: (t > C.s5 && t < C.quiz) || t > C.thanks ? 'happy' : 'open', mouth: t > C.pause ? 'grin' : 'smile',
    held: quiz ? (ax, ay) => placard(ax - 6, ay + 6, '思考题', 0.05 * Math.sin(t * 6)) : (t < C.five - 0.3 ? screwdriverHeld : null) });
}
