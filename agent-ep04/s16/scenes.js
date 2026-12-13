// ---------- section 16 · MCP: one socket for every agent ----------
const TOOLDEF = [[['kw', 'name'], ['txt', ': '], ['str', '"submit_expense"']], [['kw', 'description'], ['txt', ': '], ['str', '"提交一张报销单"']], [['kw', 'params'], ['txt', ': { '], ['fn', 'invoice_id'], ['txt', ' }']]];
const rowsOf = R => R.map(r => r.flat());
function sceneNxM(t) {
  const G = C.g, out = 1 - prog(t, C.each - 0.5, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.fn - 0.1, 1000, 420, () => codePanel(720, 280, 620, rowsOf(TOOLDEF), { title: '第 1 集 · 一个工具', size: 28, hl: [0, t > C.desc ? 1 : 0, t > C.desc + 1.5 ? 1 : 0] }));
    withPop(t, C.fn + 0.3, 1520, 350, () => { fs(RR(1420, 300, 220, 90, 16), '#e7eef5', 4); txt('def 函数()', 1530, 356, 28, { f: 'JB', w: 700, align: 'center' }); });
    ctx.restore(); }
  if (t > C.each - 0.4) {
    const FW = ['框架 A', '框架 B', '框架 C'], SY = ['报销', '日历', '邮箱', '网盘'];
    FW.forEach((f, i) => withPop(t, C.each - 0.3 + i * 0.15, 760, 270 + i * 200, () => agentBox(760, 270 + i * 200, f, { w: 200, h: 96, size: 32, f: SANS })));
    SY.forEach((s, j) => withPop(t, C.each + j * 0.12, 1560, 220 + j * 150, () => sysBox(1560, 220 + j * 150, s, { w: 190, h: 84, size: 30 })));
    FW.forEach((f, i) => SY.forEach((s, j) => wire(862, 270 + i * 200, 1463, 220 + j * 150, eo(prog(t, C.again - 0.6 + (i * 4 + j) * 0.08, .5)), WC4[(i + j) % 4], 26, 3.5, i * 4 + j)));
    if (t > C.x30 - 0.2) withPop(t, C.x30 - 0.1, 1160, 820, () => { fs(RR(860, 780, 600, 70, 35), P.red, 0); txt('10 个系统 × 3 个框架 = 30 份', 1160, 827, 32, { align: 'center', col: P.fill }); });
  }
  host(t, { armR: poseAt([[0, POSE.point], [C.each, POSE.point], [C.x30 - 0.2, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.x30 - 0.2, POSE.cheeks]], t),
    eyes: t > C.x30 ? 'big' : 'open', mouth: t > C.x30 ? 'o' : 'smile' });
}
const WC4 = ['#e2412f', '#3f7cc4', '#e8b33c', '#5a9b5a'];
function sceneMCP(t) {
  const G = C.g;
  withPop(t, C.mcp - 0.1, 1200, 170, () => { pillTxt('MCP · 模型上下文协议', 1200, 176, P.red, 36); if (t > C.open_ && t < C.ask - 0.3) txt('公开的标准', 1200, 248, 28, { f: 'ZK', w: 400, align: 'center', col: P.soft }); });
  // the server: the expense system with a socket
  withPop(t, C.srv - 0.1, 1600, 560, () => { sysBox(1610, 560, '报销系统', { port: true, w: 240, h: 110 }); txt('MCP 服务器', 1610, 680, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  if (t > C.local - 0.1) withPop(t, C.local, 1520, 780, () => { fs(RR(1430, 745, 170, 54, 27), P.fill, 3); txt('本地电脑', 1515, 782, 24, { align: 'center', col: P.soft }); });
  if (t > C.remote - 0.1) withPop(t, C.remote, 1720, 780, () => { fs(RR(1630, 745, 170, 54, 27), P.fill, 3); txt('远程服务', 1715, 782, 24, { align: 'center', col: P.soft }); });
  // the agent with its MCP client, and the model above it
  withPop(t, C.cli - 0.2, 780, 560, () => { agentBox(780, 560, 'Agent', { w: 230 }); fs(RR(900, 532, 110, 56, 12), P.red, 0); txt('客户端', 955, 568, 24, { align: 'center', col: P.fill }); });
  const plugged = eo(prog(t, C.cli + 0.2, .6)); wire(1010, 560, lerp(1010, 1460, plugged), 560, 1, P.ink, 0, 5); if (plugged > 0) plug(lerp(1050, 1460, plugged) - 30, 560, 0, 0.8);
  withPop(t, C.give - 0.3, 780, 330, () => llm(780, 330, t, { s: 0.75, think: t > C.call && t < C.fwd }));
  // tools/list → the list comes back → handed to the model
  if (t > C.ask - 0.2 && t < C.give + 0.4) withPop(t, C.ask - 0.1, 1230, 460, () => bubble(1230, 500, '你有哪些工具？', C.ask - 0.1, t, 30));
  if (t > C.list_ - 0.3) { const u = eio(prog(t, C.give, 1.0)), x = lerp(1230, 1060, u), y = lerp(350, 300, u);
    withPop(t, C.list_ - 0.2, x, y, () => { ctx.save(); ctx.translate(x, y); ctx.scale(lerp(1, 0.72, u), lerp(1, 0.72, u));
      fs(RR(-170, -100, 340, 200, 12), P.fill, 4); txt('工具清单', 0, -58, 28, { w: 900, align: 'center' });
      ['名字', '说明', '参数格式'].forEach((s, i) => { fs(E(-120, -14 + i * 40, 8, 8), P.red, 0); txt(s, -100, -4 + i * 40, 26, { col: P.soft }); }); ctx.restore(); });
    if (t > C.same - 0.1 && t < C.give) withPop(t, C.same, 1230, 540, () => label('= 第 1 集手写的说明', 1230, 650, 28, P.red, 'center')); }
  // a call goes out and the result comes back into the conversation
  const go = prog(t, C.fwd - 0.3, 1.0), back = prog(t, C.back - 0.2, 1.0);
  if (go > 0 && go < 1) toolChip(lerp(900, 1450, eio(go)), 520 - Math.sin(Math.PI * go) * 50, 'submit_expense', { size: 20, stroke: P.red });
  if (back > 0 && back < 1) toolChip(lerp(1450, 900, eio(back)), 600 + Math.sin(Math.PI * back) * 50, '{ ok: true }', { size: 20, fill: '#e3f0dc' });
  if (t > C.plain - 0.1) withPop(t, C.plain, 780, 840, () => label('对模型来说：还是普通的工具', 780, 850, 30, P.soft, 'center'));
  host(t, { armR: poseAt([[0, POSE.point], [C.cli, POSE.point], [C.plain, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.plain, POSE.hip]], t) });
}
function sceneOnce(t) {
  const G = C.g, sys = [['报销', 260], ['日历', 430], ['邮箱', 600]], ag = [['Agent A', 330], ['Agent B', 530]];
  sys.forEach(([s, y], i) => withPop(t, G[8] + i * 0.1, 1600, y, () => sysBox(1610, y, s, { port: true, w: 200, h: 90, size: 30 })));
  ag.forEach(([a, y], i) => { withPop(t, G[8] + 0.3 + i * 0.1, 800, y, () => agentBox(800, y, a, { w: 210, h: 100, size: 32 }));
    sys.forEach(([s, sy], j) => wire(906, y, 1486, sy, eo(prog(t, C.once + (i * 3 + j) * 0.12, .5)), '#6f6c66', 0, 3.5)); });
  if (t > C.plug - 0.2) withPop(t, C.plug - 0.1, 1200, 740, () => { plug(1150, 750, 0, 0.9); txt('同一种接口', 1260, 762, 32, { f: 'ZK', w: 400 }); });
  if (t > C.res - 0.3) { ctx.fillStyle = `rgba(244,241,234,${0.75 * eo(prog(t, C.res - 0.3, .3))})`; ctx.fillRect(560, 150, 1360, 700); }
  // more than tools
  if (t > C.res - 0.2) { ctx.save(); ctx.globalAlpha *= 1 - prog(t, C.warn - 0.3, .3);
    withPop(t, C.res - 0.1, 1200, 450, () => { fs(RR(860, 300, 680, 310, 16), P.fill, LW); txt('MCP 服务器还能提供', 1200, 360, 32, { w: 900, align: 'center' });
      [['工具', 990, C.res - 0.1], ['资料', 1200, C.res + 0.5], ['提示词模板', 1410, C.tmpl - 0.1]].forEach(([s, x, t0]) => withPop(t, t0, x, 480, () => { fs(RR(x - 95, 430, 190, 90, 12), '#e7eef5', 4); txt(s, x, 486, 30, { align: 'center' }); })); });
    ctx.restore(); }
  // only plug in what you trust
  if (t > C.warn - 0.2) withPop(t, C.warn - 0.1, 1200, 460, () => { fs(RR(900, 330, 600, 270, 16), P.fill, LW, P.red);
    txt('接上 = 把它的工具交给 Agent', 1200, 400, 32, { w: 900, align: 'center' });
    if (t > C.trust - 0.1) txt('🔒 只接信得过的', 1200, 470, 34, { align: 'center', col: P.red });
    if (t > C.perm - 0.1) txt('权限 · 确认（第 2 集）', 1200, 540, 30, { col: P.soft, align: 'center' }); });
  host(t, { armR: poseAt([[0, POSE.point], [C.warn - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.warn - 0.2, POSE.hip]], t),
    held: t > C.plug - 0.2 && t < C.res - 0.3 ? (ax, ay) => plug(ax + 20, ay - 10, -0.4, 0.6) : null, eyes: t > C.once + 1 && t < C.res && !speaking(t) ? 'happy' : 'open' });
}
function sceneRhyme16(t) {
  mnemonic(t, C.rhyme - 0.1, '工具包一次，哪里都能接');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open',
    held: (ax, ay) => plug(ax + 20, ay - 10, -0.4, 0.6) });
}
