// ---------- section 17 · too many tools: groups, and search-then-load ----------
function sceneSixty(t) {
  const G = C.g;
  desk(620, 720, 1200, { leg: 110 });
  for (let i = 0; i < 60; i++) { const c = i % 10, r = Math.floor(i / 10), t0 = C.sixty - 0.3 + i * 0.03, x = 690 + c * 118, y = 690 - r * 46;
    if (t < t0) continue; const bad = i === 23 && t > C.netd - 0.2, cal = i === 6 && t > C.wrong - 0.3;
    toolChip(x, lerp(y - 120, y, eo(prog(t, t0, .3))), bad ? '网盘搜索' : cal ? '日历' : '工具', { size: 18, w: 108, rot: ((i * 7) % 5 - 2) * 0.015, fill: bad ? '#fbe2dd' : cal ? '#e3f0dc' : P.fill, stroke: bad ? P.red : P.ink, tc: bad ? P.red : P.ink }); }
  if (t > C.ctx - 0.1) { const k = eo(prog(t, C.tok - 0.6, 1.2)); withPop(t, C.ctx, 1220, 230, () => { fs(RR(1000, 180, 440, 90, 16), P.fill, 4, P.red);
    txt(k < 1 ? `说明就占 ≈ ${Math.round(lerp(0, 15000, k)).toLocaleString('en-US')} token` : '说明就占 ≈ 一两万 token', 1220, 238, 32, { w: 900, align: 'center', col: P.red }); }); }
  if (t > C.wrong - 0.4) { withPop(t, C.wrong - 0.4, 1600, 330, () => bubble(1640, 340, '查一下日历', C.wrong - 0.4, t, 30));
    arrow([[1560, 380], [1300, 430], [1120, 520], [1060, 575]], eo(prog(t, C.netd - 0.3, .6)), P.red, 5); }
  stamp('选错了', 1500, 520, C.netd + 0.5, t, -0.08);
  host(t, { armR: poseAt([[0, POSE.point], [C.tok, POSE.cheeks], [C.wrong, POSE.point], [C.netd + 0.4, POSE.scratch]], t), armL: poseAt([[0, POSE.hang], [C.tok, POSE.cheeks], [C.wrong, POSE.hang]], t),
    eyes: t > C.tok && t < C.wrong ? 'swirl' : 'open', mouth: t > C.tok && t < C.wrong ? 'o' : 'smile' });
}
const CALL = (tools, hl) => [[['fn', 'llm'], ['txt', '(messages,']], [['txt', '    '], ['kw', 'tools'], ['txt', '=['], ...tools.map((s, i) => [['str', s + (i < tools.length - 1 ? ', ' : '')]]).flat(), ['txt', '])']]];
function sceneParam(t) {
  const G = C.g, r2 = t > C.code + 0.8;
  withPop(t, C.key - 0.1, 1200, 200, () => pillTxt('先说一个关键', 1200, 206, P.red, 34));
  withPop(t, C.key + 0.3, 1200, 420, () => codePanel(640, 300, 1140, CALL(r2 ? ['list_events'] : ['search_flights', 'book_flight'], []).map(r => r.flat()), { title: r2 ? '第 2 轮' : '第 1 轮', size: 32, hl: [0, t > C.param - 0.2 ? 1 : 0] }));
  if (t > C.param) withPop(t, C.param, 1200, 560, () => label('tools 就是一个参数', 1200, 600, 34, P.red, 'center'));
  if (t > C.code - 0.1) withPop(t, C.code, 1200, 680, () => { fs(RR(870, 640, 660, 76, 38), P.ink, 0); txt('放哪些，由代码决定；每轮都可以不一样', 1200, 690, 30, { align: 'center', col: P.fill }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.param, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function drawer(x, y, title, items, o = {}) {   // a labelled group of tools
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; fs(RR(x - 150, y - 30, 300, 66 + items.length * 50, 14), o.fill || P.fill, 4, o.stroke || P.ink);
  fs(RR(x - 150, y - 30, 300, 50, [14, 14, 0, 0]), o.head || P.ink, 0); txt(title, x, y + 5, 26, { align: 'center', col: P.fill });
  items.forEach((s, i) => toolChip(x, y + 60 + i * 50, s[0], { size: 20, w: 240, a: s[1] ?? 1, fill: s[2], stroke: s[3], tc: s[3] })); ctx.restore();
}
function sceneGroups(t) {
  const G = C.g;
  withPop(t, C.group - 0.1, 1200, 190, () => pillTxt('办法一 · 分组', 1200, 196, P.ink, 34));
  // ① per agent
  withPop(t, C.g1 - 0.1, 760, 420, () => { txt('① 按 Agent 固定', 760, 290, 30, { w: 900, align: 'center' });
    agentBox(760, 370, '订票 Agent', { w: 240, h: 80, size: 26, f: SANS }); drawer(760, 470, '订票服务器', [['search_flights'], ['book_flight']]); });
  // ② classify first
  if (t > C.g2 - 0.2) withPop(t, C.g2 - 0.1, 1200, 420, () => { txt('② 先判断场景', 1200, 290, 30, { w: 900, align: 'center' });
    fs(RR(1060, 330, 280, 60, 30), '#fbe9e5', 3, P.red); txt('「订周五的机票」', 1200, 370, 24, { align: 'center' });
    arrow([[1200, 396], [1200, 410], [1200, 420], [1200, 432]], 1, P.ink, 4);
    fs(RR(1080, 436, 240, 64, 12), t > C.small ? '#e7eef5' : P.fill, 4); txt(t > C.small ? '规则 / 小模型' : '判断', 1200, 478, 26, { align: 'center' });
    if (t > C.small + 1.2) { arrow([[1200, 506], [1200, 520], [1200, 530], [1200, 544]], 1, P.ink, 4); drawer(1200, 580, '订票组', [['search_flights'], ['book_flight']]); } });
  // ③ by stage
  if (t > C.g3 - 0.2) withPop(t, C.g3 - 0.1, 1640, 420, () => { txt('③ 按流程阶段', 1640, 290, 30, { w: 900, align: 'center' });
    fs(RR(1500, 330, 280, 60, 30), P.fill, 3); txt('还没付款', 1640, 370, 26, { align: 'center', col: P.soft });
    drawer(1640, 440, '这一阶段', [['search_flights'], ['book_flight'], [t > C.refund ? '🔒 refund_ticket' : 'refund_ticket', t > C.refund ? 0.35 : 1]]);
    if (t > C.refund + 1.2) label('= 第 2 集的权限', 1640, 680, 28, P.red, 'center'); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.g1, POSE.point], [C.g3 + 1.5, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneLazy(t) {
  const G = C.g, hit = prog(t, C.put - 0.2, .8);
  withPop(t, G[9] - 0.1, 1200, 190, () => pillTxt('办法二 · 按需加载', 1200, 196, P.ink, 34));
  // a short catalogue and the tool-finding tool
  if (t < C.two - 0.3) {
    withPop(t, C.dir_ - 0.1, 800, 470, () => { fs(RR(660, 300, 280, 360, 12), '#fffaf0', 4); txt('工具目录', 800, 350, 30, { w: 900, align: 'center' });
      ['日历 · 2 个', '报销 · 2 个', '订票 · 3 个', '网盘 · 12 个', '邮箱 · 11 个', '……'].forEach((s, i) => txt(s, 690, 400 + i * 42, 24, { col: P.soft })); });
    withPop(t, C.finder - 0.1, 1060, 520, () => { toolChip(1080, 560, 'find_tool', { size: 24, w: 200, stroke: P.red }); magnifier(1080, 470, 0.6); });
    if (t > C.search - 0.2) withPop(t, C.search, 1500, 300, () => { fs(RR(1300, 270, 400, 60, 30), P.fill, 3); txt('搜：「日程 安排」', 1500, 310, 26, { align: 'center' }); });
    // the model's tool list gets just three
    withPop(t, C.search, 1500, 560, () => { fs(RR(1320, 380, 360, 340, 14), P.fill, LW); txt('这一轮的 tools', 1500, 425, 28, { w: 900, align: 'center' });
      toolChip(1500, 480, 'find_tool', { size: 20, w: 260 });
      ['list_events', 'create_event'].forEach((s, i) => { if (hit > 0) toolChip(lerp(1080, 1500, eo(clamp(hit * 1.4 - i * 0.3))), 540 + i * 58, s, { size: 20, w: 260, fill: '#e3f0dc' }); }); });
    if (t > C.extra - 0.1) withPop(t, C.extra, 1500, 790, () => label('多一轮调用，之后每轮都省地方', 1500, 790, 28, '#2f6b3b', 'center'));
  }
  // two more things: names that clash, and not changing tools mid-task (cache)
  if (t > C.two - 0.3) {
    withPop(t, C.name - 0.2, 860, 420, () => { toolChip(780, 380, 'search', { size: 26, w: 170 }); toolChip(960, 380, 'search', { size: 26, w: 170 }); txt('？', 870, 300, 60, { w: 900, align: 'center', col: P.red });
      txt('名字和说明要分得开', 870, 480, 28, { col: P.soft, align: 'center' }); });
    if (t > C.early - 0.2) withPop(t, C.early - 0.1, 1460, 420, () => { const broke = t > C.cache;
      [0, 1].forEach(r => { const y = 340 + r * 70; fs(RR(1250, y, 210, 46, 8), broke && r ? '#e4ddd0' : '#cfe5c9', 3, broke && r ? P.grey : '#2f6b3b'); txt(r && broke ? 'tools 换了' : 'tools 前缀', 1355, y + 31, 22, { align: 'center', col: broke && r ? P.grey : '#2f6b3b' });
        fs(RR(1466, y, 200, 46, 8), P.fill, 3); });
      txt(broke ? '缓存失效' : '任务开始时定好', 1460, 520, 30, { f: 'ZK', w: 400, align: 'center', col: broke ? P.red : P.ink }); });
    if (t > C.few - 0.1) withPop(t, C.few, 1160, 700, () => { [0, 1, 2, 3].forEach(i => toolChip(960 + i * 130, 680, '工具', { size: 20, w: 110 })); txt('只有几个？全给它', 1160, 770, 30, { f: 'ZK', w: 400, align: 'center', col: '#2f6b3b' }); });
  }
  host(t, { armR: poseAt([[0, POSE.point], [C.two, POSE.raise], [C.name, POSE.point], [C.few, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.few, POSE.hip]], t),
    eyes: t > C.name && t < C.early ? 'up' : 'open' });
}
function sceneRhyme17(t) {
  mnemonic(t, C.rhyme - 0.1, '工具不在多，要用再去找');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
