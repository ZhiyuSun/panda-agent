// ---------- recap: the incident, replayed with a good memory ----------
const ROWS = [['订成中间座', '长期记忆：只坐靠窗 → 12A 靠窗'], ['酒店超标', '先查制度库：￥560/晚，出自第 5 条'], ['对话太长', '旧的做摘要，要紧约束单独留着'], ['账单翻倍', '固定说明放最前走缓存，账单降了']];
const NAMES = ['上下文窗口', '收拾上下文', '长期记忆', 'RAG', '成本'];
function sceneReplay(t) {
  const G = C.g, R = [C.r1, C.r2, C.r3, C.r4], out = 1 - prog(t, G[5] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.back - 0.1, 1200, 170, () => { stamp('事故重演', 1470, 190, C.back, t, -0.06); txt('同一场事故，再来一遍', 1100, 180, 44, { w: 900, align: 'center' }); });
    ROWS.forEach(([bad, fix], i) => { const t0 = R[i], y = 320 + i * 120; if (t < t0 - 0.15) return;
      ctx.save(); ctx.globalAlpha *= eo(prog(t, t0 - 0.15, .3));
      txt(bad, 620, y, 34, { col: P.red });
      if (t > t0 + 0.6) { arrow([[850, y - 10], [880, y - 10], [900, y - 10], [920, y - 10]], 1, P.grey, 4); txt(fix, 940, y, 32, { col: '#2f6b3b' }); }
      if (t > t0 + 1.0) withPop(t, t0 + 1.0, 1790, y - 12, () => { fs(E(1790, y - 12, 26, 26), '#3f8f4e', 0); txt('✓', 1790, y, 32, { w: 900, align: 'center', col: P.fill }); });
      ctx.restore(); });
    ctx.restore(); }
  if (t > G[5] - 0.3 && t < G[6] - 0.2) {
    withPop(t, C.five - 0.1, 1200, 260, () => txt('这一集的五件事', 1200, 280, 70, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4, C.s5].forEach((t0, i) => { const x = 740 + i * 230; withPop(t, t0 - 0.1, x, 500, () => {
      fs(E(x, 460, 44, 44), P.red, 0); txt(String(i + 1), x, 476, 44, { w: 900, align: 'center', col: P.fill }); txt(NAMES[i], x, 580, 32, { w: 900, align: 'center' }); }); });
  }
  if (t > G[6] - 0.2 && t < G[7] - 0.2) withPop(t, C.quiz - 0.1, 1200, 450, () => {
    shadowRect(620, 290, 1160, 330, 12); fs(RR(620, 290, 1160, 330, 12), P.fill, LW); tape(720, 290, 120, -0.2); tape(1680, 290, 120, 0.2);
    fs(RR(1110, 260, 180, 56, 28), P.red, 0); txt('思考题', 1200, 298, 30, { align: 'center', col: P.fill });
    txt('用户说：「以后都别给我订早上的航班」', 1200, 410, 44, { w: 900, align: 'center' }); txt('该不该存进长期记忆？要存的话，存成什么样？', 1200, 490, 40, { w: 900, align: 'center', col: P.red });
    txt('评论区聊聊 💬', 1200, 570, 30, { align: 'center', col: P.soft }); });
  if (t > G[7] - 0.3) {
    withPop(t, G[7], 990, 280, () => { fs(RR(880, 248, 220, 60, 30), P.red, 0); txt('下一集', 990, 290, 32, { align: 'center', col: P.fill }); });
    withPop(t, C.conn - 0.2, 1200, 420, () => txt('连接外面的世界', 880, 440, 88, { w: 900 }));
    [[C.mcp, 'MCP', 980], [C.sk, 'Skills', 1220], [C.multi, '多 Agent 分工', 1520]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 580, () => chip(x, 580, s, P.red)));
    withPop(t, C.end - 1.4, 1200, 740, () => txt('下集见 👋', 880, 750, 44, { w: 900, col: P.soft }));
  }
  const quiz = t > G[6] - 0.2 && t < G[7] - 0.3, nxt = t > G[7] - 0.3, bye = t > C.end - 1.5;
  host(t, { armR: poseAt([[0, POSE.hang], [C.back, POSE.raise], [C.r1 - 0.2, POSE.point], [G[5] - 0.3, POSE.raise], [G[6] - 0.2, POSE.raise], [C.end - 1.5, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [G[5] - 0.3, POSE.hip], [C.end - 1.5, POSE.hang]], t), eyes: (t > C.s5 && t < G[6]) || bye ? 'happy' : 'open', mouth: nxt || bye ? 'grin' : 'smile', note: quiz || (nxt && !bye) ? null : '只坐靠窗',
    held: quiz ? (ax, ay) => placard(ax - 6, ay + 6, '思考题', 0.05 * Math.sin(t * 6)) : (nxt && !bye ? (ax, ay) => placard(ax - 6, ay + 6, '下一集', 0.05 * Math.sin(t * 6)) : null) });
}
