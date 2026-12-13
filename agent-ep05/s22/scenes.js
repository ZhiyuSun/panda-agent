// ---------- section 22 · plan first, then act ----------
const PLAN = ['确认每个人哪天能走', '定预算', '订酒店和会议室', '按酒店位置订机票'];
function sceneList(t) {
  const G = C.g, I = [C.i1, C.i2, C.i3, C.i4];
  if (t < C.plan) withPop(t, C.rush - 0.1, 1150, 430, () => { [0, 1, 2, 3, 4].forEach(i => ticket(980 + i * 70, 380 + i * 30, -0.1 + i * 0.05, '周五', '已出票'));
    stamp('上来就动手', 1150, 620, C.burst, t, -0.08); });
  if (t > C.plan - 0.2) { const items = PLAN.filter((_, i) => t > I[i] - 0.1).map(s => [s, '']);
    withPop(t, C.list_ - 0.2, 900, 400, () => checklist(680, 230, 520, items.length ? items : [['……', '']], { title: '计划' })); }
  [[C.b1, '① 顺序对了：先确认人，再花钱'], [C.b2, '② 动手前能看一眼，不对就改'], [C.b3, '③ 做到哪了，一目了然']].forEach(([t0, s], i) => { if (t > t0 - 0.2) withPop(t, t0 - 0.1, 1520, 330 + i * 110, () => { fs(RR(1270, 290 + i * 110, 520, 76, 14), '#eef6ea', 3.5, '#2f6b3b'); txt(s, 1295, 340 + i * 110, 26, { col: '#2f6b3b' }); }); });
  host(t, { armR: poseAt([[0, POSE.point], [C.plan - 0.2, POSE.hold], [C.good, POSE.point]], t), armL: poseAt([[0, POSE.hang]], t), held: t > C.plan - 0.2 && t < C.good ? notebookHeld : null,
    eyes: t < C.plan && t > C.burst ? 'big' : 'open' });
}
function sceneReplan(t) {
  const G = C.g, rp = t > C.replan - 0.2;
  const items = rp ? [[PLAN[0], 'done'], ['问用户：改周六，还是小王单独走？', 'new'], [PLAN[1], ''], [PLAN[2], ''], ['按酒店位置和新日期订机票', 'new']]
    : [[PLAN[0], t > C.wang - 0.4 ? 'done' : ''], [PLAN[1], ''], [PLAN[2], ''], [PLAN[3], t > C.wang + 0.6 ? 'struck' : '']];
  withPop(t, G[4], 900, 420, () => checklist(680, 210, 600, items, { title: rp ? '计划 · 改过了' : '计划' }));
  if (t > C.nochg - 0.1 && t < C.wang) withPop(t, C.nochg, 1560, 300, () => label('定了就不改？', 1560, 310, 34, P.red, 'center'));
  if (t > C.wang - 0.2) withPop(t, C.wang - 0.1, 1560, 330, () => { person(1560, 330, '小王', { x: true }); txt('周五有会，走不了', 1560, 450, 28, { col: P.red, align: 'center' }); });
  if (rp) withPop(t, C.replan, 1560, 560, () => pillTxt('重新规划', 1560, 566, P.red, 34));
  if (t > C.visible - 0.2) { const u = (t - C.check) * 0.8; if (t > C.check) magnifier(lerp(760, 1200, (Math.sin(u) + 1) / 2), 330, 0.55);
    withPop(t, C.check, 1560, 700, () => { fs(RR(1330, 650, 460, 110, 14), P.fill, 3.5); txt('结果和预想一样吗？', 1560, 696, 28, { align: 'center' }); txt('计划要不要改？', 1560, 740, 28, { align: 'center', col: P.red }); }); }
  host(t, { armR: poseAt([[0, POSE.hold], [C.wang, POSE.scratch], [C.replan, POSE.hold], [C.check, POSE.point]], t), armL: poseAt([[0, POSE.hang]], t),
    held: t < C.wang || (t > C.replan && t < C.check) ? notebookHeld : null, eyes: t > C.wang && t < C.replan ? 'big' : 'open' });
}
function sceneOver(t) {
  const G = C.g, blow = prog(t, C.void - 0.3, 1.2);
  withPop(t, C.over - 0.1, 1200, 200, () => txt('别过度规划', 1200, 210, 48, { w: 900, align: 'center' }));
  withPop(t, C.three - 0.2, 820, 470, () => { checklist(640, 300, 380, [['查航班', 'done'], ['订票', 'done'], ['发确认', 'done']], { title: '三步的小事' }); txt('直接做就好', 830, 640, 30, { f: 'ZK', w: 400, align: 'center', col: '#2f6b3b' }); });
  if (t > C.fine - 0.3) for (let i = 0; i < 20; i++) { const x = 1250 + (i % 2) * 260, y = 300 + Math.floor(i / 2) * 50, d = blow * (1 + (i % 5) * 0.3);
    ctx.save(); ctx.globalAlpha *= clamp(1 - d * 0.8); ctx.translate(x + d * 500, y - d * 200 * ((i % 3) - 1)); ctx.rotate(d * (i % 2 ? 2 : -2));
    fs(RR(0, 0, 240, 36, 6), '#fffaf0', 2.5); txt(`第 ${i + 1} 步：……`, 14, 25, 20, { col: P.soft }); ctx.restore(); }
  if (blow > 0.3) txt('一变，全作废', 1500, 820, 32, { f: 'ZK', w: 400, align: 'center', col: P.red });
  host(t, { armR: poseAt([[0, POSE.raise], [C.three, POSE.point], [C.void, POSE.shrug]], t), armL: poseAt([[0, POSE.hip], [C.void, POSE.shrug]], t), eyes: t > C.void ? 'flat' : 'open' });
}
function sceneRhyme22(t) {
  mnemonic(t, C.rhyme - 0.1, '先拆步骤再动手，边做边对照，该改就改');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
