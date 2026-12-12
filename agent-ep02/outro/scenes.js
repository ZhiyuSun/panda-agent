// ---------- recap: the incident, replayed with the safeguards on ----------
const ROWS = [['查航班超时', '代码等一会儿，自动重试', 0], ['付款超时', '同一个订单号，只扣一次', 0], ['程序重启', '翻账本，从订酒店接着做', 1],
  ['反复搜同一个航班', '第三次被叫停', 2], ['付款 ￥2,380', '先问你确不确定', 3], ['网页让它发身份证号', '发邮件要确认，发不出去', 4]];
const NAMES = ['重试', '记账', '防打转', '确认', '防注入'];
function sceneReplay(t) {
  const G = C.g, R = [C.r1, C.r2, C.r3, C.r4, C.r5, C.r6], out = 1 - prog(t, G[7] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.back - 0.1, 1200, 150, () => { stamp('事故重演', 1640, 150, C.back, t, -0.06); txt('同一场事故，再来一遍', 1100, 160, 44, { w: 900, align: 'center' }); });
    ROWS.forEach(([bad, fix, k], i) => { const t0 = R[i], y = 260 + i * 92; if (t < t0 - 0.15) return;
      ctx.save(); ctx.globalAlpha *= eo(prog(t, t0 - 0.15, .3));
      txt(bad, 620, y, 32, { col: P.red });
      if (t > t0 + 0.6) { arrow([[960, y - 10], [990, y - 10], [1010, y - 10], [1030, y - 10]], 1, P.grey, 4); txt(fix, 1050, y, 32, { col: '#2f6b3b' }); }
      if (t > t0 + 1.0) withPop(t, t0 + 1.0, 1760, y - 12, () => shield(1760, y - 12, 0.42, true));
      ctx.restore(); });
    ctx.restore(); }
  if (t > G[7] - 0.3 && t < G[8] - 0.2) {
    withPop(t, C.five - 0.1, 1200, 250, () => txt('五道保险', 1200, 260, 80, { w: 900, align: 'center' }));
    [C.s1, C.s2, C.s3, C.s4, C.s5].forEach((t0, i) => { const x = 760 + i * 220; shield(x, 480, 1.25, t > t0 - 0.1, String(i + 1));
      if (t > t0 - 0.1) withPop(t, t0 - 0.1, x, 620, () => txt(NAMES[i], x, 630, 38, { w: 900, align: 'center', col: P.red })); });
  }
  if (t > G[8] - 0.2 && t < G[9] - 0.2) withPop(t, C.quiz - 0.1, 1200, 450, () => {
    shadowRect(660, 300, 1080, 300, 12); fs(RR(660, 300, 1080, 300, 12), P.fill, LW); tape(760, 300, 120, -0.2); tape(1640, 300, 120, 0.2);
    fs(RR(1110, 270, 180, 56, 28), P.red, 0); txt('思考题', 1200, 308, 30, { align: 'center', col: P.fill });
    txt('如果支付接口不支持订单号，', 1200, 420, 50, { w: 900, align: 'center' }); txt('你会怎么防止重复扣款？', 1200, 500, 50, { w: 900, align: 'center' });
    txt('评论区聊聊 💬', 1200, 570, 30, { align: 'center', col: P.soft }); });
  if (t > G[9] - 0.3) {
    withPop(t, G[9], 990, 300, () => { fs(RR(880, 268, 220, 60, 30), P.red, 0); txt('下一集', 990, 310, 32, { align: 'center', col: P.fill }); });
    withPop(t, C.mem - 0.2, 1200, 450, () => txt('Agent 的记忆', 880, 470, 96, { w: 900 }));
    withPop(t, C.mem + 0.6, 1200, 590, () => txt('它怎么记住事情，又为什么会忘', 880, 590, 48, { w: 900, col: P.soft }));
    withPop(t, C.end - 1.4, 1200, 740, () => txt('下集见 👋', 880, 750, 44, { w: 900, col: P.soft }));
  }
  const quiz = t > G[8] - 0.2 && t < G[9] - 0.3, nxt = t > G[9] - 0.3, bye = t > C.end - 1.5;
  host(t, { armR: poseAt([[0, POSE.hang], [C.back, POSE.raise], [C.r1 - 0.2, POSE.point], [G[7] - 0.3, POSE.raise], [G[8] - 0.2, POSE.raise], [C.end - 1.5, POSE.wave]], t) + (bye ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [G[7] - 0.3, POSE.hip], [C.end - 1.5, POSE.hang]], t), eyes: (t > C.s5 && t < G[8]) || bye ? 'happy' : 'open', mouth: nxt || bye ? 'grin' : 'smile',
    held: quiz ? (ax, ay) => placard(ax - 6, ay + 6, '思考题', 0.05 * Math.sin(t * 6)) : (nxt && !bye ? (ax, ay) => placard(ax - 6, ay + 6, '下一集', 0.05 * Math.sin(t * 6)) : null) });
}
