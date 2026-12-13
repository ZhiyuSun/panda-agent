// ---------- section 19 · let it write and run code — inside a sandbox ----------
const BILL = [['部门', '月份', '金额'], ['销售', '10', '3200'], ['研发', '10', '1800'], ['销售', '11', '4100'], ['研发', '11', '2600'], ['…', '…', '…']];
function billTable(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fs(RR(-200, -170, 400, 340, 12), P.fill, LW);
  BILL.forEach((r, i) => r.forEach((c, j) => txt(c, -150 + j * 125, -120 + i * 52, 26, { f: FJ, w: i ? 500 : 900, col: i ? P.soft : P.ink }))); ctx.restore(); }
function bars(x, y, k, s = 1) { const H = [0.55, 0.3, 0.75, 0.45, 0.7, 0.38]; H.forEach((h, i) => fs(RR(x + i * 44 * s, y - h * 200 * s * k, 32 * s, h * 200 * s * k, 4), i % 2 ? '#3f7cc4' : P.red, 2.5)); }
function sceneStats(t) {
  const G = C.g;
  withPop(t, C.bill - 0.2, 860, 470, () => { billTable(860, 470); txt('一个季度的差旅账单', 860, 700, 28, { f: 'ZK', w: 400, align: 'center', col: P.soft }); });
  if (t > C.chart - 0.2) withPop(t, C.chart - 0.1, 1480, 470, () => { fs(RR(1300, 300, 360, 300, 12), P.fill, LW); bars(1345, 560, eo(prog(t, C.chart, .8))); txt('按部门 · 按月份', 1480, 345, 26, { align: 'center', col: P.soft }); });
  const want = ['按部门统计', '按月份统计', '部门 × 月份', '算环比', '画柱状图', '画饼图', '去掉退票', '……'];
  if (t > C.never - 1.6) want.forEach((s, i) => { const t0 = C.never - 1.6 + i * 0.2; if (t < t0) return; const u = eo(prog(t, t0, .35));
    toolChip(1180 + (i % 2) * 240 + ((i * 37) % 30), lerp(120, 790 - Math.floor(i / 2) * 48, u), s, { size: 22, w: 200, rot: ((i * 7) % 5 - 2) * 0.05 }); });
  stamp('做不完', 1720, 700, C.never + 0.3, t, -0.07);
  host(t, { armR: poseAt([[0, POSE.hang], [C.bill - 0.2, POSE.point], [C.never, POSE.shrug]], t), armL: poseAt([[0, POSE.hang], [C.never, POSE.shrug]], t), eyes: t > C.never ? 'flat' : 'open' });
}
const V1 = [[['kw', 'for'], ['txt', ' r '], ['kw', 'in'], ['txt', ' rows:']], [['txt', '  total += r['], ['str', "'amount'"], ['txt', ']']]];
const V2 = [[['kw', 'for'], ['txt', ' r '], ['kw', 'in'], ['txt', ' rows:']], [['txt', '  by_dept[r['], ['str', "'部门'"], ['txt', ']] += r['], ['str', "'金额'"], ['txt', ']']]];
function sceneRun(t) {
  const G = C.g, v2 = t > C.fix - 0.2;
  withPop(t, G[3] - 0.2, 760, 300, () => llm(760, 300, t, { s: 0.8, write: t > C.write - 0.3 && t < C.look }));
  withPop(t, C.runner - 0.1, 760, 560, () => toolChip(760, 560, 'run_code', { size: 30, w: 230, stroke: P.red }));
  if (t > C.write - 0.2) withPop(t, C.write - 0.1, 1290, 300, () => codePanel(1000, 200, 660, (v2 ? V2 : V1).map(r => r.flat()), { title: v2 ? 'main.py · 第 2 版' : 'main.py · 第 1 版', size: 26 }));
  arrow([[1000, 300], [940, 380], [880, 470], [860, 530]], eo(prog(t, C.look - 0.6, .5)), P.ink, 4);
  // result back to the model
  if (t > C.out - 0.3) withPop(t, C.out - 0.2, 1330, 560, () => { const ok = v2 && t > C.fix + 0.4;
    fs(RR(1000, 470, 660, 190, 12), ok ? '#eef6ea' : '#fbe2dd', 4, ok ? '#2f6b3b' : P.red); txt(ok ? '输出' : '报错', 1030, 512, 26, { w: 900, col: ok ? '#2f6b3b' : P.red });
    if (ok) bars(1080, 640, eo(prog(t, C.fix + 0.4, .7)), 0.55); else txt("KeyError: 'amount'", 1030, 580, 30, { f: FJ, w: 700, col: P.red }); });
  if (t > C.out + 0.3) arrow([[1000, 560], [960, 480], [900, 400], [870, 360]], eo(prog(t, C.out + 0.3, .5)), P.red, 4);
  if (t > C.loop - 0.2) withPop(t, C.loop - 0.1, 760, 760, () => label('还是第 1 集那个循环', 760, 790, 30, P.red, 'center'));
  host(t, { armR: poseAt([[0, POSE.point], [C.loop, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.loop, POSE.hip]], t) });
}
function sceneBox(t) {
  const G = C.g, gone = prog(t, C.oops + 0.4, .6), outside = 1 - prog(t, C.host - 0.3, .4);
  withPop(t, C.strong - 0.2, 1200, 190, () => pillTxt('能力最强的一种工具', 1200, 196, P.red, 34));
  if (outside > 0) { ctx.save(); ctx.globalAlpha *= outside;
    if (t > C.box - 0.2) withPop(t, C.box - 0.1, 1130, 560, () => {
      dome(1130, 830, 620, 470, { label: '沙箱' });
      if (t > C.files - 0.2 && gone < 1) { ctx.save(); ctx.globalAlpha *= 1 - gone; toolChip(1010, 760, 'bills.csv（副本）', { size: 24, w: 280, fill: '#fffaf0' }); ctx.restore(); }
      if (t > C.oops - 0.2) { fs(RR(980, 520, 320, 60, 10), P.code.bg, 0); txt("os.remove('bills.csv')", 1000, 560, 22, { f: FJ, w: 500, col: P.code.txt }); }
      if (gone > 0.3) txt('只删了副本', 1130, 680, 30, { f: 'ZK', w: 400, align: 'center', col: P.red });
      [[C.net, '不能联网', 620], [C.lim - 0.4, '限时', 700], [C.lim, '限内存', 780]].forEach(([t0, s, y]) => { if (t > t0 - 0.1) withPop(t, t0, 1580, y, () => pillTxt(s, 1600, y, '#5b8db3', 28)); });
    });
    if (t > C.iso - 0.1) withPop(t, C.iso, 1600, 470, () => label('隔离的环境', 1610, 500, 30, '#2f5f86', 'center'));
    if (t > C.cont - 0.1) withPop(t, C.cont, 760, 320, () => { fs(RR(600, 280, 330, 70, 35), P.ink, 0); txt('容器 / 沙箱服务', 765, 326, 28, { align: 'center', col: P.fill }); });
    if (t > C.copy - 0.2) withPop(t, C.copy, 1680, 300, () => { toolChip(1690, 310, 'bills.csv', { size: 24, w: 200 }); txt('原文件 ✓', 1690, 380, 28, { f: 'ZK', w: 400, align: 'center', col: '#2f6b3b' }); });
    ctx.restore(); }
  // don't run it on your own machine
  if (t > C.host - 0.3) withPop(t, C.host - 0.2, 1200, 520, () => {
    fs(RR(920, 340, 520, 330, 16), '#e7eef5', LW); fs(RR(1150, 670, 60, 70, 4), '#b3ab9d', 4); fs(RR(1080, 740, 200, 20, 6), '#b3ab9d', 4);
    txt('你的电脑 / 服务器', 1180, 510, 34, { w: 900, align: 'center' });
    if (t > C.keys - 0.2) { ctx.strokeStyle = '#b08a2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1640, 430, 36, 0, TAU); ctx.stroke(); [0, 1, 2].forEach(i => { ctx.save(); ctx.translate(1640, 466); ctx.rotate(-0.5 + i * 0.5); fs(RR(-8, 0, 16, 90, 6), '#e8b33c', 3); fs(RR(-8, 70, 30, 12, 3), '#e8b33c', 3); ctx.restore(); });
      txt('整台机器的钥匙', 1650, 640, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); }
    redLoop(1180, 500, 330, 220, eo(prog(t, C.host + 0.6, .5))); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.box, POSE.point], [C.oops, POSE.cheeks], [C.copy, POSE.point], [C.host, POSE.shrug]], t), armL: poseAt([[0, POSE.hip], [C.oops, POSE.cheeks], [C.copy, POSE.hang], [C.host, POSE.shrug]], t),
    eyes: t > C.oops && t < C.copy ? 'big' : t > C.copy && t < C.host && !speaking(t) ? 'happy' : 'open', mouth: t > C.oops && t < C.copy ? 'o' : 'smile' });
}
function sceneRhyme19(t) {
  mnemonic(t, C.rhyme - 0.1, '代码随便写，只在沙箱跑');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
