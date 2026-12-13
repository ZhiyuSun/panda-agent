// ---------- recap: the incident, replayed with good connections ----------
const ROWS = [['对接代码写了又写', '包装成 MCP 服务器，写一次到处接'], ['六十个工具选错', '按场景分组，用到再搜'], ['做法塞满提示词', '写成 Skill；账单在沙箱里算'], ['照着旧文章办签证', '看日期、找官网、附链接']];
const NAMES = ['MCP', '工具太多', 'Skills', '写代码跑代码', '联网搜索'];
function sceneReplay(t) {
  const G = C.g, R = [C.r1, C.r2, C.r3, C.r4], out = 1 - prog(t, G[5] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.back - 0.1, 1100, 180, () => { stamp('事故重演', 1430, 235, C.back, t, -0.06); txt('同一场事故，再来一遍', 1100, 180, 44, { w: 900, align: 'center' }); });
    ROWS.forEach(([bad, fix], i) => { const t0 = R[i], y = 320 + i * 120; if (t < t0 - 0.15) return;
      ctx.save(); ctx.globalAlpha *= eo(prog(t, t0 - 0.15, .3));
      txt(bad, 620, y, 32, { col: P.red });
      if (t > t0 + 0.6) { arrow([[900, y - 10], [930, y - 10], [950, y - 10], [970, y - 10]], 1, P.grey, 4); txt(fix, 990, y, 32, { col: '#2f6b3b' }); }
      if (t > t0 + 1.0) withPop(t, t0 + 1.0, 1800, y - 12, () => { fs(E(1800, y - 12, 26, 26), '#3f8f4e', 0); txt('✓', 1800, y, 32, { w: 900, align: 'center', col: P.fill }); });
      ctx.restore(); });
    ctx.restore(); }
  if (t > G[5] - 0.3 && t < G[6] - 0.2) {
    withPop(t, C.five - 0.1, 1200, 260, () => txt('这一集的五件事', 1200, 280, 70, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4, C.s5].forEach((t0, i) => { const x = 740 + i * 230; withPop(t, t0 - 0.1, x, 500, () => {
      fs(E(x, 460, 44, 44), P.red, 0); txt(String(i + 1), x, 476, 44, { w: 900, align: 'center', col: P.fill }); txt(NAMES[i], x, 580, 30, { w: 900, align: 'center' }); }); });
  }
  if (t > G[6] - 0.2 && t < G[7] - 0.2) withPop(t, C.quiz - 0.1, 1200, 450, () => {
    shadowRect(600, 280, 1200, 360, 12); fs(RR(600, 280, 1200, 360, 12), P.fill, LW); tape(700, 280, 120, -0.2); tape(1700, 280, 120, 0.2);
    fs(RR(1110, 250, 180, 56, 28), P.red, 0); txt('思考题', 1200, 288, 30, { align: 'center', col: P.fill });
    txt('公司有一个查员工通讯录的接口，你会把它做成', 1200, 390, 38, { w: 900, align: 'center' });
    txt('MCP 服务器？一个 Skill？还是 Agent 的一个工具？', 1200, 460, 38, { w: 900, align: 'center', col: P.red });
    txt('为什么？评论区聊聊 💬', 1200, 560, 30, { align: 'center', col: P.soft }); });
  if (t > G[7] - 0.3) {
    withPop(t, G[7], 990, 280, () => { fs(RR(880, 248, 220, 60, 30), P.red, 0); txt('下一集', 990, 290, 32, { align: 'center', col: P.fill }); });
    withPop(t, C.nxt + 0.6, 1200, 420, () => txt('分工：复杂的活怎么组织', 860, 440, 66, { w: 900 }));
    [[C.wf, '工作流还是 Agent', 960], [C.plan, '先规划再动手', 1300], [C.multi, '多 Agent 分工', 1600]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 580, () => chip(x, 580, s, P.red)));
    withPop(t, C.end - 1.4, 1200, 740, () => txt('下集见 👋', 880, 750, 44, { w: 900, col: P.soft }));
  }
  const quiz = t > G[6] - 0.2 && t < G[7] - 0.3, nxt = t > G[7] - 0.3, bye = t > C.end - 1.5;
  host(t, { armR: poseAt([[0, POSE.hang], [C.back, POSE.raise], [C.r1 - 0.2, POSE.point], [G[5] - 0.3, POSE.raise], [G[6] - 0.2, POSE.raise], [C.end - 1.5, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [G[5] - 0.3, POSE.hip], [C.end - 1.5, POSE.hang]], t), eyes: (t > C.s5 && t < G[6]) || bye ? 'happy' : 'open', mouth: nxt || bye ? 'grin' : 'smile',
    held: quiz ? (ax, ay) => placard(ax - 6, ay + 6, '思考题', 0.05 * Math.sin(t * 6)) : (nxt && !bye ? (ax, ay) => placard(ax - 6, ay + 6, '下一集', 0.05 * Math.sin(t * 6)) : (t < G[5] - 0.3 ? (ax, ay) => plug(ax + 20, ay - 10, -0.4, 0.6) : null)) });
}
