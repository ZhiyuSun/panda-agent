// ---------- section 18 · Skills: a manual you open only when you need it ----------
function sceneHow(t) {
  const G = C.g, grow = eo(prog(t, C.sysp - 0.2, 2.2));
  withPop(t, 0.2, 800, 330, () => { toolChip(800, 300, 'read_invoice', { size: 24, w: 250 }); toolChip(800, 370, 'submit_expense', { size: 24, w: 250 }); label('能做什么 ✓', 800, 450, 32, '#2f6b3b', 'center'); });
  if (t > C.how - 0.1) withPop(t, C.how, 1200, 340, () => { txt('？', 1180, 380, 110, { w: 900, align: 'center', col: P.red }); label('在你们公司该怎么做', 1180, 450, 30, P.red, 'center'); });
  if (t > C.ex - 0.2 && t < C.sysp) withPop(t, C.ex - 0.1, 1600, 400, () => { fs(RR(1440, 270, 330, 260, 12), '#fffaf0', 4); txt('报销的做法', 1605, 320, 28, { w: 900, align: 'center' });
    ['① 先核对发票抬头', '② 超标要附说明', '③ 提交前让员工确认'].forEach((s, i) => withPop(t, C.ex + 0.8 + i * 1.0, 1460, 380 + i * 50, () => txt(s, 1460, 380 + i * 50, 26, { col: P.soft }))); });
  // stuffing every procedure into the system prompt
  if (t > C.sysp - 0.2) { const secs = ['报销的做法', '签证的做法', '订会议室的做法', '写周报的做法', '合同审批的做法', '……'], n = Math.ceil(grow * secs.length), h = 90 + n * 70;
    fs(RR(1420, 800 - h, 360, h, 12), P.fill, 4, grow > 0.95 ? P.red : P.ink); txt('系统提示词', 1600, 800 - h + 46, 28, { w: 900, align: 'center' });
    secs.slice(0, n).forEach((s, i) => { fs(RR(1445, 800 - h + 80 + i * 70, 310, 54, 8), '#efe9dd', 0); txt(s, 1600, 800 - h + 116 + i * 70, 24, { align: 'center', col: P.soft }); }); }
  stamp('又满了', 1600, 250, C.full + 0.2, t, -0.08);
  host(t, { armR: poseAt([[0, POSE.point], [C.how, POSE.scratch], [C.ex, POSE.point], [C.full, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.full, POSE.cheeks]], t),
    eyes: t > C.full ? 'big' : t > C.how && t < C.ex ? 'up' : 'open', mouth: t > C.full ? 'o' : 'smile' });
}
const BOOKS = [['报销', '#c94f3d'], ['签证', '#3f7cc4'], ['会议室', '#5a9b5a'], ['周报', '#e8b33c'], ['合同', '#8a6bb8']];
const DESC = ['报销：差旅报销流程，要报销时用', '签证：出国出差的签证准备', '会议室：订会议室的规矩', '周报：按团队模板写周报', '合同：合同审批流程'];
function sceneShelf(t) {
  const G = C.g, pull = eo(prog(t, C.match, .7));
  withPop(t, G[4], 900, 600, () => { fs(RR(630, 700, 540, 26, 6), '#b3ab9d', LW); txt('Skills', 900, 780, 30, { f: 'JB', w: 700, align: 'center', col: P.soft }); });
  BOOKS.forEach(([n, c], i) => withPop(t, G[4] + 0.1 + i * 0.08, 690 + i * 100, 590, () => { const out = i === 0 ? pull : 0; spine(650 + i * 100, 700 - out * 60, 84, 230, n, c, { rot: out * -0.1 }); }));
  // the folder: SKILL.md + references + scripts
  if (t > C.folder - 0.2 && t < C.start - 0.2) withPop(t, C.folder - 0.1, 1540, 430, () => { fs(RR(1330, 260, 440, 340, 14), P.fill, LW);
    txt('📁 expense/', 1360, 310, 30, { f: FJ, w: 700 });
    [['SKILL.md', t > C.md - 0.1], ['references/', false], ['scripts/', false]].forEach(([s, hot], i) => { if (hot) fs(RR(1380, 336 + i * 60, 260, 46, 8), '#fbe2dd', 0); txt('├ ' + s, 1390, 370 + i * 60, 28, { f: FJ, w: 700, col: hot ? P.red : P.ink }); });
    if (t > C.md + 0.6) txt('开头：名字 + 简介', 1550, 560, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  // what's in the context: just the one-liners, then the matched manual
  if (t > C.start - 0.3) { const fullK = eo(prog(t, C.read - 0.2, .6));
    withPop(t, C.start - 0.2, 1540, 440, () => { const h = 280 + fullK * 230; fs(RR(1290, 250, 520, h, 14), P.fill, LW); txt('上下文', 1550, 296, 28, { w: 900, align: 'center' });
      DESC.forEach((s, i) => withPop(t, C.names - 0.2 + i * 0.12, 1320, 340, () => txt(s, 1320, 340 + i * 38, 22, { col: i === 0 && t > C.match ? P.red : P.soft })));
      if (fullK > 0) { ctx.save(); ctx.globalAlpha *= fullK; fs(RR(1310, 535, 480, 200, 10), '#fbe9e5', 3, P.red); txt('报销 · 完整说明', 1550, 572, 26, { w: 900, align: 'center', col: P.red });
        ['① 读发票，核对抬头', '② 超标写说明', '③ 员工确认后提交', '④ 合计用 scripts/total.py'].forEach((s, i) => txt(s, 1335, 612 + i * 32, 22, { col: P.soft })); ctx.restore(); } });
    if (t > C.user - 0.3 && t < C.prog) withPop(t, C.user - 0.2, 1000, 300, () => bubble(1000, 300, '我要报销', C.user - 0.2, t, 32));
    [['policy.md', 1100, C.use - 0.2], ['total.py', 1100, C.use + 0.4]].forEach(([s, x, t0], i) => { if (t > t0 && t < C.prog) withPop(t, t0, x, 470 + i * 70, () => toolChip(x - 30, 460 + i * 70, s, { size: 24, w: 170, fill: '#fffaf0' })); });
  }
  // three tiers
  if (t > C.prog - 0.2 && t < C.q - 0.2) withPop(t, C.prog - 0.1, 1000, 250, () => { pillTxt('渐进式加载', 980, 230, P.red, 30);
    [['① 名字 + 简介', '一直在'], ['② 完整说明', '对上了才读'], ['③ 资料和脚本', '用到才开']].forEach(([a, b], i) => { txt(a, 760, 300 + i * 50, 26, { w: 900 }); txt(b, 1000, 300 + i * 50, 24, { col: P.soft }); }); });
  // how does it know? the one-line description
  if (t > C.q - 0.2) { redLoop(1450, 333, 190, 26, eo(prog(t, C.desc, .5)));
    if (t > C.what - 0.1) withPop(t, C.what, 980, 360, () => { fs(RR(760, 310, 440, 130, 14), '#fffaf0', 4, P.red); txt('简介 = 做什么', 980, 360, 30, { w: 900, align: 'center' }); if (t > C.when - 0.1) txt('+ 什么时候用', 980, 410, 30, { w: 900, align: 'center', col: P.red }); }); }
  host(t, { armR: poseAt([[0, POSE.point], [C.user, POSE.point], [C.prog, POSE.raise], [C.q, POSE.scratch], [C.desc, POSE.point]], t), armL: poseAt([[0, POSE.hang], [C.prog, POSE.hip], [C.q, POSE.hang]], t),
    eyes: t > C.q && t < C.desc ? 'up' : 'open' });
}
function sceneVs(t) {
  withPop(t, C.vs - 0.1, 1200, 200, () => txt('不冲突', 1200, 220, 56, { w: 900, align: 'center' }));
  withPop(t, C.hands - 0.3, 860, 480, () => { plug(880, 470, 0, 1.4); txt('MCP', 860, 640, 44, { f: 'JB', w: 700, align: 'center' }); txt('接上手脚：能做什么', 860, 700, 32, { f: 'ZK', w: 400, align: 'center', col: P.soft }); });
  withPop(t, C.howto - 0.3, 1540, 480, () => { spine(1500, 560, 84, 230, '报销', '#c94f3d'); txt('Skills', 1540, 640, 44, { f: 'JB', w: 700, align: 'center' }); txt('教它做法：该怎么干', 1540, 700, 32, { f: 'ZK', w: 400, align: 'center', col: P.soft }); });
  if (t > C.howto) txt('+', 1200, 500, 90, { w: 900, align: 'center', col: P.red });
  host(t, { armR: poseAt([[0, POSE.raise], [C.hands, POSE.point], [C.howto, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.howto + 0.6 && !speaking(t) ? 'happy' : 'open' });
}
function sceneRhyme18(t) {
  mnemonic(t, C.rhyme - 0.1, '手册放架上，用时再翻开');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
