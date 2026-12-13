// ---------- section 21 · workflow or agent ----------
function sceneTwo21(t) {
  const G = C.g;
  // workflow: steps fixed in code
  withPop(t, C.wf - 0.1, 900, 230, () => { pillTxt('工作流', 900, 236, P.ink, 34); if (t > C.fixed) txt('步骤写死在代码里', 900, 300, 26, { f: 'ZK', w: 400, align: 'center', col: P.soft }); });
  [['查日历', 720, C.st1], ['查航班', 900, C.st2], ['订票', 1080, C.st3]].forEach(([s, x, t0], i) => { withPop(t, t0 - 0.1, x, 420, () => stepBox(x, 420, s, { fill: i === 1 && t > C.one ? '#fbe9e5' : P.fill, stroke: i === 1 && t > C.one ? P.red : P.ink }));
    if (i < 2 && t > t0 + 0.3) hArrow(x + 88, x + 92 + 0, 420); });
  if (t > C.st2) hArrow(808, 812, 420); if (t > C.st3) hArrow(988, 992, 420);
  if (t > C.one - 0.1) withPop(t, C.one, 900, 510, () => txt('模型只管这一步', 900, 520, 24, { f: 'ZK', w: 400, align: 'center', col: P.red }));
  if (t > C.stable - 0.1) withPop(t, C.stable, 900, 680, () => { fs(RR(700, 640, 400, 80, 14), '#eef6ea', 4, '#2f6b3b'); txt(t > C.cheap - 0.1 ? '稳 · 好测试 · 省钱' : t > C.test - 0.1 ? '稳 · 好测试' : '稳', 900, 692, 32, { w: 900, align: 'center', col: '#2f6b3b' }); });
  // agent: the model decides
  if (t > C.ag - 0.2) { withPop(t, C.ag - 0.1, 1500, 230, () => pillTxt('Agent', 1500, 236, P.red, 34));
    withPop(t, C.ag + 0.2, 1500, 430, () => loopIcon(1500, 430, 110, t));
    [[C.next, '下一步做什么？', 1500, 300], [C.ag + 1.2, '用哪个工具？', 1680, 520], [C.stop, '什么时候停？', 1330, 560]].forEach(([t0, s, x, y]) => { if (t > t0 - 0.1) withPop(t, t0, x, y, () => txt(s, x, y, 24, { f: 'ZK', w: 400, align: 'center', col: P.soft })); });
    if (t > C.loop - 0.1) withPop(t, C.loop, 1500, 610, () => txt('= 第 1 集的循环', 1500, 620, 24, { align: 'center', col: P.red })); }
  if (t > C.flex - 0.1) withPop(t, C.flex, 1500, 680, () => { fs(RR(1300, 640, 400, 80, 14), '#fbe9e5', 4, P.red); txt(t > C.turn - 0.1 ? '灵活 · 能换路' : '灵活', 1500, 692, 32, { w: 900, align: 'center', col: P.red }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.wf, POSE.point], [C.ag, POSE.point], [C.stable, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneRule(t) {
  const G = C.g;
  withPop(t, C.rule - 0.1, 1200, 200, () => pillTxt('能写死的就写死', 1200, 206, P.red, 40));
  if (t > C.exp - 0.2) { withPop(t, C.exp - 0.1, 950, 330, () => txt('报销：步骤固定', 950, 340, 32, { w: 900, align: 'center' }));
    ['核对', '填表', '确认', '提交'].forEach((s, i) => withPop(t, C.exp + 0.6 + i * 0.4, 680 + i * 180, 440, () => { stepBox(680 + i * 180, 440, s, { w: 140 }); if (i < 3) hArrow(752 + i * 180, 788 + i * 180, 440); }));
    if (t > C.towf - 0.1) withPop(t, C.towf, 950, 530, () => txt('→ 工作流 ✓', 950, 540, 30, { w: 900, align: 'center', col: '#2f6b3b' })); }
  if (t > C.vague - 0.2) { withPop(t, C.vague - 0.1, 950, 680, () => { fs(RR(660, 640, 380, 70, 35), '#fbe9e5', 3, P.red); txt('「帮我把团建安排好」', 850, 686, 26, { align: 'center' }); });
    withPop(t, C.toag - 0.2, 1240, 670, () => { loopIcon(1150, 675, 46, t, { size: 18, lw: 5 }); txt('→ Agent ✓', 1300, 686, 30, { w: 900, align: 'center', col: P.red }); }); }
  host(t, { armR: poseAt([[0, POSE.raise], [C.exp, POSE.point], [C.vague, POSE.point]], t), armL: poseAt([[0, POSE.hip], [C.exp, POSE.hang]], t) });
}
function sceneKinds(t) {
  const G = C.g, mixOn = t > C.mix - 0.3, out = 1 - prog(t, C.mix - 0.4, .3);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.kinds - 0.1, 1200, 200, () => txt('常见的工作流', 1200, 210, 44, { w: 900, align: 'center' }));
    withPop(t, C.chain - 0.1, 760, 450, () => { txt('串起来', 760, 320, 30, { w: 900, align: 'center' }); ['A', 'B', 'C'].forEach((s, i) => { stepBox(640 + i * 120, 440, s, { w: 80 }); if (i < 2) hArrow(682 + i * 120, 718 + i * 120, 440); }); });
    if (t > C.route - 0.2) withPop(t, C.route - 0.1, 1200, 450, () => { txt('先分类，再分支', 1200, 320, 30, { w: 900, align: 'center' }); stepBox(1080, 440, '分类', { w: 100 });
      arrow([[1132, 430], [1170, 400], [1210, 385], [1250, 380]], 1, P.ink, 4); arrow([[1132, 450], [1170, 480], [1210, 495], [1250, 500]], 1, P.ink, 4); stepBox(1300, 380, '订票', { w: 100 }); stepBox(1300, 500, '报销', { w: 100 });
      if (t > C.route + 1.5) txt('第 4 集的场景分组', 1200, 580, 22, { col: P.red, align: 'center' }); });
    if (t > C.par - 0.2) withPop(t, C.par - 0.1, 1640, 450, () => { txt('同时做，再汇总', 1640, 320, 30, { w: 900, align: 'center' });
      [370, 440, 510].forEach((y, i) => { stepBox(1580, y, ['北京', '上海', '广州'][i], { w: 100, h: 54, size: 22 }); });
      if (t > C.sum - 0.1) { [370, 440, 510].forEach(y => arrow([[1632, y], [1660, y], [1680, 440], [1700, 440]], 1, P.ink, 3)); stepBox(1760, 440, '汇总', { w: 100 }); } });
    ctx.restore(); }
  // mixing: a workflow with an agent inside one step, and an agent whose tool is a fixed pipeline
  if (mixOn) { withPop(t, C.mix - 0.2, 1200, 200, () => txt('混着用', 1200, 210, 44, { w: 900, align: 'center' }));
    withPop(t, C.inner - 0.3, 1000, 420, () => { stepBox(720, 420, '收集', { w: 130 }); hArrow(787, 843, 420); fs(RR(850, 340, 240, 160, 14), '#fbe9e5', 4, P.red); loopIcon(970, 420, 48, t, { size: 18, lw: 5, label: 'Agent', f: 'JB' }); hArrow(1092, 1148, 420); stepBox(1215, 420, '提交', { w: 130 });
      txt('流程里的一步是 Agent', 970, 560, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
    if (t > C.tool - 0.3) withPop(t, C.tool - 0.2, 1560, 660, () => { loopIcon(1420, 680, 60, t, { size: 20, lw: 5, label: 'Agent', f: 'JB' }); arrow([[1484, 680], [1500, 680], [1515, 680], [1530, 680]], 1, P.ink, 4);
      fs(RR(1540, 620, 280, 120, 14), P.fill, 4); txt('工具：报销流程', 1680, 660, 24, { w: 900, align: 'center' }); ['核', '填', '交'].forEach((s, i) => { stepBox(1600 + i * 80, 708, s, { w: 56, h: 40, size: 20 }); }); }); }
  host(t, { armR: poseAt([[0, POSE.raise], [C.chain, POSE.point], [C.mix, POSE.raise], [C.inner, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneRhyme21(t) {
  mnemonic(t, C.rhyme - 0.1, '能写死就写死，说不清再交给它');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
