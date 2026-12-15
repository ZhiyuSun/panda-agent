// ---------- recap: the prompt change, replayed with evals, a judge, traces and a model swap ----------
const ROWS = [['改完只试了订票', '先跑评测集：退票掉分，没上线'], ['邮件好不好没人管', '模型裁判打分，每周人来复核'], ['日志只有一行', '有轨迹：一查就知道退错了哪张'], ['换模型答不上来', '跑一遍评测：简单步骤换小模型']];
const NAMES = ['评测集', '模型当裁判', '追踪', '快、便宜、好', '检查清单'];
function sceneReplay(t) {
  const G = C.g, R = [C.r1, C.r2, C.r3, C.r4], out = 1 - prog(t, G[5] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.back - 0.1, 1100, 180, () => { stamp('事故重演', 1500, 235, C.back, t, -0.06); txt('同一场事故，再来一遍', 1100, 180, 44, { w: 900, align: 'center' }); });
    ROWS.forEach(([bad, fix], i) => { const t0 = R[i], y = 330 + i * 125; if (t < t0 - 0.15) return;
      ctx.save(); ctx.globalAlpha *= eo(prog(t, t0 - 0.15, .3));
      txt(bad, 600, y, 32, { col: P.red });
      if (t > t0 + 0.6) { arrow([[920, y - 10], [950, y - 10], [970, y - 10], [990, y - 10]], 1, P.grey, 4); txt(fix, 1010, y, 32, { col: '#2f6b3b' }); }
      if (t > t0 + 1.0) withPop(t, t0 + 1.0, 1830, y - 12, () => { fs(E(1830, y - 12, 26, 26), '#3f8f4e', 0); txt('✓', 1830, y, 32, { w: 900, align: 'center', col: P.fill }); });
      ctx.restore(); });
    if (t > C.r2 + 0.6) judgeBot(1660, 780, 0.38, t);
    ctx.restore(); }
  if (t > G[5] - 0.3 && t < G[6] - 0.2) {
    withPop(t, C.five - 0.1, 1200, 260, () => txt('这一集的五件事', 1200, 280, 70, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4, C.s5].forEach((t0, i) => { const x = 720 + i * 240; withPop(t, t0 - 0.1, x, 500, () => {
      fs(E(x, 460, 44, 44), P.red, 0); txt(String(i + 1), x, 476, 44, { w: 900, align: 'center', col: P.fill }); txt(NAMES[i], x, 580, 28, { w: 900, align: 'center' }); }); });
  }
  if (t > G[6] - 0.2 && t < G[7] - 0.2) withPop(t, C.quiz - 0.1, 1200, 450, () => {
    shadowRect(600, 280, 1200, 360, 12); fs(RR(600, 280, 1200, 360, 12), P.fill, LW); tape(700, 280, 120, -0.2); tape(1700, 280, 120, 0.2);
    fs(RR(1110, 250, 180, 56, 28), P.red, 0); txt('思考题', 1200, 288, 30, { align: 'center', col: P.fill });
    txt('「退票」这件事，你会准备哪几道评测题？', 1200, 390, 38, { w: 900, align: 'center' });
    txt('每道题怎么判分：用代码，还是用模型裁判？', 1200, 460, 38, { w: 900, align: 'center', col: P.red });
    txt('评论区聊聊 💬', 1200, 560, 30, { align: 'center', col: P.soft }); });
  if (t > G[7] - 0.3) {
    withPop(t, G[7], 990, 260, () => { fs(RR(880, 228, 220, 60, 30), P.red, 0); txt('下一集', 990, 270, 32, { align: 'center', col: P.fill }); });
    withPop(t, C.fin - 0.1, 1200, 400, () => txt('收官：拆一个真实的 Agent', 860, 420, 64, { w: 900 }));
    ['循环', '保险', '记性', '连接', '分工', '上线'].forEach((s, i) => withPop(t, C.parts - 0.3 + i * 0.15, 890 + i * 150, 570, () => chip(890 + i * 150, 570, s, P.red)));
    withPop(t, C.end - 1.4, 1200, 740, () => txt('下集见 👋', 880, 750, 44, { w: 900, col: P.soft }));
  }
  const quiz = t > G[6] - 0.2 && t < G[7] - 0.3, nxt = t > G[7] - 0.3, bye = t > C.end - 1.5;
  host(t, { armR: poseAt([[0, POSE.hang], [C.back, POSE.raise], [C.r1 - 0.2, POSE.point], [G[5] - 0.3, POSE.raise], [G[6] - 0.2, POSE.raise], [C.end - 1.5, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [G[5] - 0.3, POSE.hip], [C.end - 1.5, POSE.hang]], t), eyes: (t > C.s5 && t < G[6]) || bye ? 'happy' : 'open', mouth: nxt || bye ? 'grin' : 'smile',
    held: quiz ? (ax, ay) => placard(ax - 6, ay + 6, '思考题', 0.05 * Math.sin(t * 6)) : (nxt && !bye ? (ax, ay) => placard(ax - 6, ay + 6, '下一集', 0.05 * Math.sin(t * 6)) : (t < C.r1 ? null : t < G[5] - 0.3 ? penHeld : null)) });
}
