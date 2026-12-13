// ---------- section 23 · multi-agent and sub-agents (sub-agents are little 黑白s) ----------
const MINI = [[900, '北京'], [1200, '上海'], [1500, '广州']];
function ctxCard(x, y, w, h, label, o = {}) { fs(RR(x - w / 2, y - h / 2, w, h, 10), o.fill || P.fill, 3.5, o.stroke || P.ink); txt(label, x, y + 9, o.size || 22, { align: 'center', col: o.tc || P.soft }); }
function sceneMulti(t) {
  const G = C.g, isoOn = t > C.iso - 0.3;
  if (!isoOn) {
    MINI.forEach(([x, c], i) => { withPop(t, C.def_ - 0.1 + i * 0.15, x, 640, () => miniPanda(x, 760, 0.34, { tag: t > C.par ? c : `#${i + 1}`, step: t > C.par && t < C.fast + 1 ? t * 12 + i : 0 }));
      if (t > C.ctx - 0.1) withPop(t, C.ctx + i * 0.1, x, 400, () => ctxCard(x, 400, 220, 70, '自己的上下文')); });
    if (t > C.coord - 0.1) withPop(t, C.coord, 1200, 250, () => { fs(RR(1040, 210, 320, 70, 14), P.code.bg, 0); txt('代码来协调', 1200, 256, 28, { align: 'center', col: P.fill });
      MINI.forEach(([x]) => { ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = P.grey; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1200, 282); ctx.lineTo(x, 362); ctx.stroke(); ctx.restore(); }); });
    if (t > C.fast - 0.3) withPop(t, C.fast - 0.2, 1200, 860, () => { txt('一个个查', 760, 850, 22, { col: P.soft }); fs(RR(860, 832, 540, 22, 6), '#cfc8bb', 0); txt('同时查', 760, 885, 22, { col: P.red }); fs(RR(860, 867, 180, 22, 6), P.red, 0); });
  } else {
    // isolation: one sub-agent buried in material, handing back one card
    withPop(t, C.iso - 0.2, 900, 640, () => { for (let i = 0; i < 14; i++) mcard(760 + (i % 5) * 60, 760 - Math.floor(i / 5) * 40, 110, 140, null, { rot: ((i * 37) % 9 - 4) * 0.06 }); miniPanda(900, 790, 0.34, { tag: '子', armR: POSE.raise }); });
    if (t > C.much) txt('翻了很多资料', 900, 360, 28, { f: 'ZK', w: 400, align: 'center', col: P.soft });
    withPop(t, C.back - 0.3, 1520, 620, () => desk(1290, 660, 460, { leg: 120 }));
    const u = eio(prog(t, C.back, .9)); if (u > 0) mcard(lerp(980, 1420, u), lerp(560, 660, u) - Math.sin(Math.PI * u) * 120, 200, 100, '结论：一行', { size: 24, bar: P.red });
    if (t > C.clean - 0.1) withPop(t, C.clean, 1520, 420, () => label('主 Agent 的桌子：干净', 1520, 430, 30, '#2f6b3b', 'center'));
  }
  host(t, { armR: poseAt([[0, POSE.scratch], [C.def_, POSE.point], [C.par, POSE.point], [C.iso, POSE.point], [C.clean, POSE.raise]], t), armL: poseAt([[0, POSE.hang]], t), eyes: t < C.def_ ? 'up' : 'open' });
}
function sceneCost(t) {
  const G = C.g, broke = t > C.broken - 0.2;
  if (!broke) {
    MINI.forEach(([x], i) => { withPop(t, G[5] + i * 0.1, x, 640, () => miniPanda(x, 760, 0.34, { tag: `#${i + 1}` }));
      if (t > C.reread - 0.2) withPop(t, C.reread + i * 0.15, x, 380, () => { ctxCard(x, 330, 220, 54, '说明 + 背景'); ctxCard(x, 395, 220, 54, '说明 + 背景'); });
      if (t > C.talk - 0.1 && i < 2) { const u = ((t - C.talk) * 0.8 + i * 0.5) % 1; fs(RR(lerp(x + 60, x + 240, u) - 20, 520, 40, 26, 6), '#fff3c4', 2.5); } });
    if (t > C.times - 0.1) withPop(t, C.times, 1200, 220, () => { fs(RR(960, 180, 480, 76, 38), P.red, 0); txt('总 token ×好几倍', 1200, 230, 34, { align: 'center', col: P.fill }); });
  } else {
    withPop(t, C.broken - 0.1, 880, 640, () => miniPanda(880, 760, 0.38, { tag: '订票', armR: POSE.point }));
    withPop(t, C.broken + 0.1, 1520, 640, () => miniPanda(1520, 760, 0.38, { tag: '订酒店', armR: POSE.point }));
    if (t > C.own - 0.1) { withPop(t, C.own, 880, 380, () => ctxCard(880, 380, 240, 70, '只看到自己那份')); withPop(t, C.own + 0.2, 1520, 380, () => ctxCard(1520, 380, 240, 70, '只看到自己那份')); }
    if (t > C.assume - 0.1) { withPop(t, C.assume, 880, 260, () => bubble(880, 260, '酒店在市区', C.assume, t, 30, P.red)); withPop(t, C.assume + 0.4, 1520, 260, () => bubble(1520, 260, '住机场附近', C.assume + 0.4, t, 30, P.red));
      ctx.strokeStyle = P.red; ctx.lineWidth = 6; ctx.beginPath(); [[1200, 300], [1180, 400], [1220, 480], [1190, 580], [1215, 680], [1200, 780]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
    stamp('信息断了', 1200, 520, C.incident, t, -0.08);
  }
  host(t, { armR: poseAt([[0, POSE.point], [C.times, POSE.cheeks], [C.broken, POSE.point], [C.incident, POSE.shrug]], t), armL: poseAt([[0, POSE.hang], [C.times, POSE.cheeks], [C.broken, POSE.hang], [C.incident, POSE.shrug]], t),
    eyes: t > C.times && t < C.broken ? 'big' : 'open' });
}
function sceneLead(t) {
  const G = C.g, briefOn = t > C.brief - 0.3;
  withPop(t, C.common - 0.1, 330, 440, () => { fs(RR(190, 400, 280, 66, 33), P.ink, 0); txt('主 Agent', 330, 444, 32, { align: 'center', col: P.fill }); if (t > C.lead) txt('掌握全局 · 做决定', 330, 380, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  const xs = briefOn ? [1180, 1420, 1660] : [1000, 1250, 1500];
  MINI.forEach(([_, c], i) => { withPop(t, C.common + 0.3 + i * 0.15, xs[i], 640, () => miniPanda(xs[i], 780, briefOn ? 0.3 : 0.36, { tag: `子 ${i + 1}`, held: briefOn && t > C.lake ? (ax, ay) => { fs(RR(ax - 20, ay - 40, 46, 56, 4), '#fffaf0', 3); } : null })); });
  if (t > C.sub - 0.1 && !briefOn) withPop(t, C.sub, 1250, 470, () => txt('只干边界清楚、能独立完成的活', 1250, 480, 28, { f: 'ZK', w: 400, align: 'center', col: P.soft }));
  if (t > C.ret - 0.1 && !briefOn) [1000, 1250, 1500].forEach((x, i) => { const u = eio(prog(t, C.ret + i * 0.2, .8)); if (u > 0 && u < 1) mcard(lerp(x, 700, u) - 60, lerp(640, 440, u), 120, 60, '结果', { size: 20 }); });
  if (briefOn) withPop(t, C.brief - 0.2, 820, 560, () => { fs(RR(560, 420, 520, 360, 14), '#fffaf0', LW); txt('派活单', 820, 470, 34, { f: 'ZK', w: 400, align: 'center' });
    [[C.what, '做什么：查北京到杭州的航班'], [C.cons, '约束：周六出发'], [C.lake, '　　　住西湖边，每晚 ≤ ￥600'], [C.fmt, '交回：一行结论']].forEach(([t0, s], i) => { if (t > t0 - 0.1) txt(s, 590, 530 + i * 56, 26, { col: i === 2 ? P.red : P.ink }); });
    if (t > C.lake) arrow([[1085, 620], [1110, 640], [1130, 660], [1150, 680]], 1, P.red, 4); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.lead, POSE.point], [C.brief, POSE.give]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneRhyme23(t) {
  mnemonic(t, C.rhyme - 0.1, '一个能干完就一个，要拆就拆得清清楚楚');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
