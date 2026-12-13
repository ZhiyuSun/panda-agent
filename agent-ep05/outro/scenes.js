// ---------- recap: the team trip, replayed with good organisation ----------
const ROWS = [['一口气订完', '先列计划：先确认人，再花钱'], ['小王走不了', '停下来问你，改到周六，改计划'], ['各自假设酒店在哪', '子 Agent 带着同一份约束'], ['看不到进度、干等降价', '进度看得见；后台盯着，买好通知']];
const NAMES = ['工作流还是 Agent', '规划', '多 Agent', '人在回路', '长任务'];
function sceneReplay(t) {
  const G = C.g, R = [C.r1, C.r2, C.r3, C.r4], out = 1 - prog(t, G[6] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.back - 0.1, 1100, 180, () => { stamp('事故重演', 1430, 235, C.back, t, -0.06); txt('同一场事故，再来一遍', 1100, 180, 44, { w: 900, align: 'center' }); });
    ROWS.forEach(([bad, fix], i) => { const t0 = R[i], y = 320 + i * 120; if (t < t0 - 0.15) return;
      ctx.save(); ctx.globalAlpha *= eo(prog(t, t0 - 0.15, .3));
      txt(bad, 600, y, 32, { col: P.red });
      if (t > t0 + 0.6) { arrow([[930, y - 10], [960, y - 10], [980, y - 10], [1000, y - 10]], 1, P.grey, 4); txt(fix, 1020, y, 32, { col: '#2f6b3b' }); }
      if (t > t0 + 1.0) withPop(t, t0 + 1.0, 1820, y - 12, () => { fs(E(1820, y - 12, 26, 26), '#3f8f4e', 0); txt('✓', 1820, y, 32, { w: 900, align: 'center', col: P.fill }); });
      ctx.restore(); });
    if (t > C.r3 + 0.6) [0, 1, 2].forEach(i => miniPanda(1500 + i * 90, 880, 0.2, { tag: `子${i + 1}` }));
    ctx.restore(); }
  if (t > G[6] - 0.3 && t < G[7] - 0.2) {
    withPop(t, C.five - 0.1, 1200, 260, () => txt('这一集的五件事', 1200, 280, 70, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4, C.s5].forEach((t0, i) => { const x = 720 + i * 240; withPop(t, t0 - 0.1, x, 500, () => {
      fs(E(x, 460, 44, 44), P.red, 0); txt(String(i + 1), x, 476, 44, { w: 900, align: 'center', col: P.fill }); txt(NAMES[i], x, 580, 28, { w: 900, align: 'center' }); }); });
  }
  if (t > G[7] - 0.2 && t < G[9] - 0.2) withPop(t, C.quiz - 0.1, 1200, 450, () => {
    shadowRect(600, 280, 1200, 360, 12); fs(RR(600, 280, 1200, 360, 12), P.fill, LW); tape(700, 280, 120, -0.2); tape(1700, 280, 120, 0.2);
    fs(RR(1110, 250, 180, 56, 28), P.red, 0); txt('思考题', 1200, 288, 30, { align: 'center', col: P.fill });
    txt('报销审批：员工提交 → 经理审批 → 财务打款', 1200, 390, 38, { w: 900, align: 'center' });
    txt('做成工作流，还是交给 Agent？模型用在哪一步？', 1200, 460, 38, { w: 900, align: 'center', col: P.red });
    txt('评论区聊聊 💬', 1200, 560, 30, { align: 'center', col: P.soft }); });
  if (t > G[9] - 0.3) {
    withPop(t, G[9], 990, 280, () => { fs(RR(880, 248, 220, 60, 30), P.red, 0); txt('下一集', 990, 290, 32, { align: 'center', col: P.fill }); });
    withPop(t, C.nxt + 0.6, 1200, 420, () => txt('上线：怎么知道它真的好用', 860, 440, 64, { w: 900 }));
    [[C.ev, '评测', 1000], [C.tr, '追踪', 1240], [C.mdl, '选模型', 1500]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 580, () => chip(x, 580, s, P.red)));
    withPop(t, C.end - 1.4, 1200, 740, () => txt('下集见 👋', 880, 750, 44, { w: 900, col: P.soft }));
  }
  const quiz = t > G[7] - 0.2 && t < G[9] - 0.3, nxt = t > G[9] - 0.3, bye = t > C.end - 1.5;
  host(t, { armR: poseAt([[0, POSE.hang], [C.back, POSE.raise], [C.r1 - 0.2, POSE.point], [G[6] - 0.3, POSE.raise], [G[7] - 0.2, POSE.raise], [C.end - 1.5, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [G[6] - 0.3, POSE.hip], [C.end - 1.5, POSE.hang]], t), eyes: (t > C.s5 && t < G[7]) || bye ? 'happy' : 'open', mouth: nxt || bye ? 'grin' : 'smile',
    held: quiz ? (ax, ay) => placard(ax - 6, ay + 6, '思考题', 0.05 * Math.sin(t * 6)) : (nxt && !bye ? (ax, ay) => placard(ax - 6, ay + 6, '下一集', 0.05 * Math.sin(t * 6)) : (t < C.r1 ? null : t < G[6] - 0.3 ? notebookHeld : null)) });
}
