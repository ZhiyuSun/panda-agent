// ---------- section 24 · human in the loop ----------
function askCard(x, y, n, title, t0, t, draw) { withPop(t, t0 - 0.1, x, y, () => { shadowRect(x - 200, y - 170, 400, 340, 14); fs(RR(x - 200, y - 170, 400, 340, 14), P.fill, LW);
  fs(E(x - 160, y - 128, 24, 24), P.red, 0); txt(n, x - 160, y - 118, 28, { w: 900, align: 'center', col: P.fill }); txt(title, x - 124, y - 116, 30, { w: 900 }); draw(); }); }
function sceneAsk(t) {
  const G = C.g;
  withPop(t, C.ep2 - 0.1, 1200, 200, () => { txt('什么时候停下来问 · 怎么问 · 问完怎么接着做', 1200, 210, 34, { w: 900, align: 'center' }); });
  if (t > C.three - 0.2) {
    askCard(760, 500, '1', '信息不够', C.c1, t, () => { person(700, 500, '小王'); bubble(820, 430, '能请假吗？', C.c1, t, 26); if (t > C.guess - 0.1) txt('去问，别自己猜', 760, 630, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
    askCard(1200, 500, '2', '要做选择', C.c2, t, () => { [['湖滨 ￥560 · 近西湖', 450], ['空港 ￥420 · 近机场', 530]].forEach(([s, y]) => { fs(RR(1030, y - 30, 340, 60, 12), '#e7eef5', 3); txt(s, 1200, y + 9, 24, { align: 'center' }); });
      if (t > C.opts - 0.1) txt('选项 + 理由，让用户挑', 1200, 630, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
    askCard(1640, 500, '3', '动钱、对外', C.c3, t, () => { fs(RR(1520, 450, 240, 70, 35), '#3f7cc4', 0); txt('付款 ￥6,380', 1640, 495, 28, { w: 900, align: 'center', col: P.fill }); txt('先确认', 1640, 630, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.ep2, POSE.point], [C.c1, POSE.point], [C.c3 + 1, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneHowAsk(t) {
  const G = C.g, waiting = t > C.wait - 0.2 && t < C.resume - 0.2, back = t > C.resume - 0.2;
  if (t > C.bad - 0.4 && t < C.wait - 0.2) withPop(t, C.bad - 0.3, 1620, 620, () => { fs(RR(1450, 580, 340, 70, 35), P.fill, 3); txt('「你看怎么办？」', 1620, 626, 28, { align: 'center', col: P.grey });
    ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1450, 590); ctx.lineTo(1790, 642); ctx.stroke(); });
  withPop(t, C.good - 0.1, 1000, 420, () => { fs(RR(640, 250, 720, 300, 16), '#fffaf0', LW); txt('小王周五有会，怎么办？', 670, 310, 32, { w: 900 });
    [['A  全体改到周六', '机票平均便宜约 ￥90', 370], ['B  小王周六单独走', '其他人照常周五', 450]].forEach(([a, b, y]) => { fs(RR(670, y - 4, 660, 66, 12), t > C.resume && a[0] === 'A' ? '#e3f0dc' : P.fill, 3);
      txt(a, 690, y + 38, 28, { w: 900 }); if (t > C.cons - 0.1) txt(b, 1310, y + 38, 24, { align: 'right', col: P.soft }); }); });
  if (waiting || back) withPop(t, C.wait - 0.2, 1000, 680, () => { fs(RR(820, 620, 360, 110, 16), back ? '#e3f0dc' : P.fill, 4, back ? '#2f6b3b' : P.ink);
    txt(back ? '▶ 从第 2 步接着做' : '已存档，等你回复', 1000, 688, 30, { w: 900, align: 'center', col: back ? '#2f6b3b' : P.ink }); });
  if (back) withPop(t, C.resume, 1500, 680, () => { person(1450, 670, '你', { col: '#f6c9a8' }); txt('选了 A', 1560, 680, 28, { col: '#2f6b3b' }); });
  if (t > C.ledger - 0.1) withPop(t, C.ledger, 1000, 800, () => txt('靠的是第 2 集的记账', 1000, 810, 26, { f: 'ZK', w: 400, align: 'center', col: P.soft }));
  if (waiting) zzz(380, 560, t);
  host(t, { armR: poseAt([[0, POSE.point], [C.wait - 0.2, POSE.raise], [C.resume, POSE.point]], t), armL: poseAt([[0, POSE.hang]], t),
    held: waiting ? (ax, ay) => placard(ax - 6, ay + 6, '等你回复', 0.04 * Math.sin(t * 3)) : null, eyes: waiting ? 'closed' : 'open', mouth: waiting ? 'flat' : 'smile' });
}
function sceneProgress(t) {
  const G = C.g, stopped = t > C.stop + 0.6;
  withPop(t, C.prog - 0.1, 1050, 450, () => { fs(RR(700, 240, 700, 470, 16), P.fill, LW); txt('进度', 740, 296, 32, { f: 'ZK', w: 400 });
    const steps = ['确认谁能去', '问用户：周六？', '订酒店', '订机票', '发确认邮件'];
    steps.forEach((s, i) => { const done = i < 2 || (i === 2 && t > C.did), now = (i === 2 && t < C.did) || (i === 3 && t > C.did);
      fs(E(760, 350 + i * 60, 14, 14), done ? '#3f8f4e' : now ? P.red : P.fill, 3); txt(s, 790, 360 + i * 60, 26, { col: now ? P.red : done ? P.ink : P.grey, w: now ? 900 : 500 });
      if (now && t > C.now - 0.1) txt(stopped ? '已暂停' : '← 正在做', 1100, 360 + i * 60, 24, { col: P.red }); });
    if (t > C.did - 0.1) txt('刚刚：订好了湖滨酒店', 740, 680, 24, { col: P.soft }); if (t > C.nxt - 0.1) txt('下一步：订机票', 1060, 680, 24, { col: P.soft }); });
  if (t > C.err - 0.1) withPop(t, C.err, 1640, 330, () => { fs(RR(1480, 280, 320, 100, 14), '#fbe2dd', 3.5, P.red); txt('⚠ 出了问题', 1640, 322, 26, { w: 900, align: 'center', col: P.red }); txt('第一时间说', 1640, 358, 24, { align: 'center', col: P.red }); });
  if (t > C.stop - 0.2) withPop(t, C.stop, 1640, 520, () => { fs(RR(1510, 470, 120, 64, 32), P.red, 0); txt('停', 1570, 514, 30, { w: 900, align: 'center', col: P.fill }); fs(RR(1650, 470, 150, 64, 32), P.ink, 0); txt('改要求', 1725, 514, 26, { w: 900, align: 'center', col: P.fill }); });
  if (t > C.catch - 0.2) withPop(t, C.catch, 1640, 640, () => bubble(1640, 640, '收到，已暂停', C.catch, t, 28, '#2f6b3b'));
  host(t, { armR: poseAt([[0, POSE.point], [C.stop, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.stop, POSE.hip]], t) });
}
function sceneRhyme24(t) {
  mnemonic(t, C.rhyme - 0.1, '该问就问，问得好答；做到哪，说到哪');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
