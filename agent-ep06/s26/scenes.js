// ---------- section 26 · evals: a fixed set of tasks, run on every change ----------
function sceneOnly(t) {
  const G = C.g, out = 1 - prog(t, C.ev - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.only - 0.2, 900, 220, () => txt('试过的', 900, 230, 40, { w: 900, align: 'center', col: '#2f6b3b' }));
    [0, 1, 2].forEach(i => withPop(t, C.only + i * 0.3, 900, 360 + i * 150, () => ticket(900, 360 + i * 150, -0.03 + i * 0.03, '订票', '试了 ✓', '#2f6b3b')));
    if (t > C.noref - 0.2) withPop(t, C.noref - 0.1, 1500, 500, () => { ctx.save(); ctx.globalAlpha *= 0.55; txt('没试的', 1500, 230, 40, { w: 900, align: 'center', col: P.grey });
      ['退票', '改签'].forEach((s, i) => ticket(1500, 380 + i * 170, 0.03 - i * 0.05, s, '没人试', P.grey)); ctx.restore(); txt('?', 1720, 420, 110, { w: 900, col: P.red }); });
    ctx.restore(); }
  if (t > C.ev - 0.3) {
    withPop(t, C.ev - 0.2, 1230, 190, () => pillTxt('评测', 1230, 196, P.red, 44));
    withPop(t, C.fixed - 0.1, 820, 470, () => paperStack(800, 470, 6, '一组固定的题'));
    if (t > C.each - 0.2) withPop(t, C.each - 0.1, 820, 300, () => { fs(RR(690, 270, 240, 60, 30), P.ink, 0); txt('每次改动', 810, 311, 28, { align: 'center', col: P.fill }); });
    if (t > C.runall - 0.2) { withPop(t, C.runall - 0.1, 1110, 470, () => { hArrow(970, 1080, 470, P.red); txt('整组跑一遍', 1025, 430, 24, { w: 900, align: 'center', col: P.red }); }); }
    if (t > C.drop - 0.5) withPop(t, C.drop - 0.4, 1480, 470, () => { fs(RR(1150, 330, 690, 290, 14), P.fill, 4); txt('分数', 1180, 380, 30, { w: 900 });
      const k = eo(prog(t, C.drop - 0.2, .8)); scoreBar(1330, 450, 360, 0.98 * k, '改之前'); scoreBar(1330, 540, 360, 0.74 * k, '改之后', { col: P.red });
      if (t > C.drop + 0.8) txt('掉了 ↓', 1700, 400, 28, { w: 900, col: P.red }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.only, POSE.point], [C.noref, POSE.point], [C.ev - 0.2, POSE.raise], [C.fixed, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.noref && t < C.ev ? 'big' : 'open', brows: t > C.noref && t < C.ev ? -1 : 0 });
}
function sceneAnatomy(t) {
  const G = C.g;
  withPop(t, C.three - 0.3, 960, 420, () => examCard(620, 230, 700, [['输入', '「帮我退掉周五那张票」', prog(t, C.inp - 0.1, .3)], ['期望', '退的是周五那张 → 已退款', prog(t, C.exp - 0.1, .3)], ['判分', '查订单状态', prog(t, C.grade - 0.1, .3)]], { title: '一道评测题', no: '#01', lh: 92, size: 30, redLast: true }));
  if (t > C.code - 0.3) withPop(t, C.code - 0.2, 1580, 460, () => { fs(RR(1380, 230, 440, 430, 14), P.code.bg, 3); txt('用代码判分', 1410, 280, 28, { w: 900, col: P.code.txt });
    [[C.c1, '退款记录对不对'], [C.c2, '没调不该调的工具'], [C.c3, '一共走了几步']].forEach(([t0, s], i) => { if (t < t0 - 0.1) return; txt('✓', 1410, 360 + i * 80, 34, { w: 900, col: '#9bd08a' }); txt(s, 1455, 358 + i * 80, 28, { col: P.code.txt }); });
    if (t > C.fast - 0.1) withPop(t, C.fast, 1600, 610, () => txt('快 · 稳定', 1600, 612, 32, { w: 900, align: 'center', col: '#e8b33c' })); });
  host(t, { armR: poseAt([[0, POSE.point], [C.code - 0.2, POSE.raise], [C.c1, POSE.point]], t), armL: poseAt([[0, POSE.hang], [C.code, POSE.hip]], t) });
}
function sceneProcess(t) {
  const G = C.g, out = 1 - prog(t, G[5] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.multi - 0.2, 1200, 200, () => txt('Agent 是一个多步骤的过程', 1200, 210, 42, { w: 900, align: 'center' }));
    if (t > C.last - 0.2) withPop(t, C.last - 0.1, 830, 420, () => { txt('最后那句回答', 830, 320, 30, { w: 900, align: 'center', col: P.soft }); bubble(830, 420, '已为您退票 ✓', C.last - 0.1, t, 36);
      if (t > C.did) txt('光看这个，不够', 830, 540, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
    if (t > C.did - 0.2) withPop(t, C.did - 0.1, 1480, 480, () => { fs(RR(1180, 300, 620, 420, 14), P.fill, 4); txt('实际做了什么', 1490, 350, 30, { w: 900, align: 'center' });
      if (t > C.state - 0.2) { txt('周五那张  已退款', 1230, 430, 28, {}); txt('✓', 1740, 430, 30, { w: 900, col: '#2f6b3b' }); txt('周日那张  已出票', 1230, 490, 28, {}); txt('✓', 1740, 490, 30, { w: 900, col: '#2f6b3b' }); }
      if (t > C.detour - 0.2) { txt('一共 2 步，没绕远路', 1230, 570, 28, {}); txt('✓', 1740, 570, 30, { w: 900, col: '#2f6b3b' }); txt('系统里的状态 + 中间的过程', 1490, 670, 24, { align: 'center', col: P.soft }); } });
    ctx.restore(); }
  if (t > G[5] - 0.3) {
    withPop(t, C.diff - 0.2, 1200, 210, () => txt('同一道题，每次结果不完全一样', 1200, 220, 40, { w: 900, align: 'center' }));
    withPop(t, C.once - 0.1, 1100, 400, () => { txt('跑 1 次', 800, 410, 34, { w: 900 }); runMarks(990, 400, '1', 1); txt('说明不了什么', 1080, 410, 28, { col: P.soft }); });
    if (t > C.many - 0.2) withPop(t, C.many - 0.1, 1100, 540, () => { txt('跑 10 次', 800, 550, 34, { w: 900 }); runMarks(990, 540, '1010000011', Math.floor((t - C.many) * 5) + 1);
      if (t > C.every - 0.1) { fs(RR(980, 600, 520, 6, 3), P.red, 0); txt('10 次只对 3 次 → 有问题', 1240, 660, 30, { w: 900, align: 'center', col: P.red }); } });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.last, POSE.point], [C.did, POSE.point], [G[5] - 0.3, POSE.raise], [C.many, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneSource(t) {
  const G = C.g, k = eo(prog(t, C.turn, .9));
  withPop(t, C.src - 0.2, 1200, 200, () => txt('题从哪来？', 1200, 210, 46, { w: 900, align: 'center' }));
  if (t > C.fail - 0.2) withPop(t, C.fail - 0.1, 820, 430, () => { sticky(820, 430, -0.06, '事故：退错了票', { w: 300, h: 120, size: 34, col: '#fbd0c8' }); txt('真实的失败', 820, 540, 28, { w: 900, align: 'center', col: P.red }); });
  withPop(t, C.turn + 0.6, 1600, 560, () => paperStack(1590, 570, 7, '评测集'));
  if (t > C.turn - 0.1) { hArrow(1000, 1120, 430, P.red); const x = lerp(1200, 1600, k), y = lerp(430, 330, k);
    examCard(x - 150, y - 110, 300, [['输入', '退周五那张'], ['判分', '查状态']], { title: '新题', lh: 60, size: 22, rot: 0.04 * (1 - k), head: P.red }); }
  if (t > C.gate - 0.1) withPop(t, C.gate, 1120, 600, () => txt('以后每次改动都要过这一关', 1120, 610, 28, { f: 'ZK', w: 400, align: 'center', col: P.soft }));
  if (t > C.n30 - 0.2) withPop(t, C.n30 - 0.1, 1000, 760, () => { fs(RR(640, 700, 540, 80, 40), '#eef6ea', 4, '#2f6b3b'); txt('二三十道，认真挑', 910, 752, 32, { w: 900, align: 'center', col: '#2f6b3b' }); });
  if (t > C.feel - 0.2) withPop(t, C.feel - 0.1, 1000, 850, () => { txt('＞  凭感觉试几次', 1260, 752, 32, { w: 900, col: P.grey }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.fail, POSE.point], [C.n30, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.feel + 0.4 && !speaking(t) ? 'happy' : 'open' });
}
function sceneRhyme26(t) {
  mnemonic(t, C.rhyme - 0.1, '改一次，跑一遍，分数说话');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
