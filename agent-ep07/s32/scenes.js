// ---------- section 32 · scale it up: Codex has the same loop ----------
const PARTS7 = ['在哪运行', '能不能碰文件', '出了错怎么办', '上下文满了', '接别的工具', '怎么分工', '怎么留痕'];
function sceneCodex(t) {
  const G = C.g;
  withPop(t, C.codex - 0.2, 900, 330, () => { shadowRect(640, 230, 520, 200, 14); fs(RR(640, 230, 520, 200, 14), P.fill, 4);
    txt('openai /', 680, 300, 30, { f: 'JB', w: 500, col: P.soft }); txt('codex', 680, 365, 52, { f: 'JB', w: 700 });
    if (t > C.oss - 0.1) txt('Apache-2.0 开源', 680, 405, 24, { col: P.soft }); });
  if (t > C.rust - 0.2) withPop(t, C.rust - 0.1, 900, 500, () => chip(800, 500, 'Rust 编写的编程 Agent', '#a14a1f'));
  if (t > C.core - 0.3) withPop(t, C.core - 0.2, 1500, 440, () => { crateGrid(1240, 230, 12, 10, 38, 26, t, eo(prog(t, C.core, 1.0)), { hl: t > C.lines - 0.2 ? [5, 4] : null, hlLabel: 'core' });
    if (t > C.lines - 0.1) withPop(t, C.lines, 1500, 620, () => { fs(RR(1300, 590, 400, 60, 30), P.red, 0); txt('core：十几万行（不算测试）', 1500, 630, 26, { w: 900, align: 'center', col: P.fill }); }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.codex, POSE.point], [C.core, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.lines && t < G[2] ? 'big' : 'open', held: screwdriverHeld });
}
const CODE_TURN = [
  ['dim', '/// … at each sampling request,'],
  ['dim', '/// the model replies with either:'],
  ['dim', '/// - requested function calls'],
  ['dim', '/// - an assistant message'],
  ['dim', '/// If the model requests a function call,'],
  ['dim', '///   we execute it and send the output back …'],
  ['dim', '/// If the model sends only an assistant message,'],
  ['dim', '///   … consider the turn complete.'],
  ['kw', 'pub(crate) async fn ', 'fn', 'run_turn', 'txt', '(…)'],
];
function sceneTurn(t) {
  const G = C.g;
  withPop(t, C.where - 0.2, 1200, 200, () => txt('它的循环在哪？', 1200, 210, 44, { w: 900, align: 'center' }));
  if (t > C.fn - 0.3) withPop(t, C.fn - 0.2, 1000, 500, () => {
    const hl = CODE_TURN.map((_, i) => (i === 8 && t > C.fn) || (i >= 1 && i <= 3 && t > C.either && t < C.call) || (i >= 4 && i <= 5 && t > C.call && t < C.only) || (i >= 6 && i <= 7 && t > C.only) ? 1 : 0);
    codePanel(620, 270, 760, CODE_TURN, { title: 'core/src/session/turn.rs', size: 21, lh: 40, hl }); });
  if (t > C.call - 0.2) withPop(t, C.call - 0.1, 1620, 420, () => { loopRing(1620, 450, 150, t, ['问模型', '执行', '发回'], { size: 24, k: eo(prog(t, C.call, .8)), hl: t < C.next ? 1 : -1 });
    if (t > C.next - 0.1) txt('下一轮', 1620, 460, 28, { w: 900, align: 'center', col: P.red }); });
  if (t > C.only - 0.2) withPop(t, C.only - 0.1, 1620, 720, () => { arrow([[1620, 640], [1620, 660], [1620, 680], [1620, 700]], 1, P.ink, 5); fs(RR(1490, 705, 260, 60, 30), P.ink, 0); txt('只回一段话 → 结束', 1620, 745, 24, { w: 900, align: 'center', col: P.fill }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.fn, POSE.point], [C.call, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), held: screwdriverHeld });
}
function sceneParts(t) {
  const G = C.g, two = 1 - prog(t, C.more - 0.4, .5);
  if (two > 0) { ctx.save(); ctx.globalAlpha *= two;
    loopRing(860, 470, 140, t, ['问', '执行', '贴回'], { size: 24 }); txt('mini-swe-agent', 860, 690, 28, { f: 'JB', w: 700, align: 'center' });
    loopRing(1560, 470, 140, t, ['问', '执行', '发回'], { size: 24 }); txt('Codex', 1560, 690, 28, { f: 'JB', w: 700, align: 'center' });
    withPop(t, C.same - 0.1, 1210, 470, () => { txt('=', 1210, 500, 110, { w: 900, align: 'center', col: P.red }); txt('同一个圈', 1210, 580, 30, { w: 900, align: 'center', col: P.red }); });
    ctx.restore(); }
  if (t > C.more - 0.3) {
    const k = eo(prog(t, C.more - 0.3, .6)); loopRing(1210, 520, 120 * k + 1, t, ['问', '执行', '发回'], { size: 22, k: 1, dot: k >= 1 });
    withPop(t, C.more, 1210, 200, () => txt(t > C.ans - 0.1 ? '多出来的，都是圈外面的零件' : '多出来的一百多万行，在干什么？', 1210, 210, 40, { w: 900, align: 'center' }));
    PARTS7.forEach((s, i) => { const t0 = C.list + i * 0.95; if (t < t0 - 0.1) return; const a = -Math.PI / 2 + i * TAU / 7, x = 1210 + Math.cos(a) * 400, y = 540 + Math.sin(a) * 250;
      withPop(t, t0, x, y, () => chip(x, y, s, P.ink)); });
    if (t > C.six - 0.1) withPop(t, C.six, 1210, 510, () => { fs(RR(1080, 477, 260, 66, 33), P.red, 0); txt('= 前六集', 1210, 522, 32, { w: 900, align: 'center', col: P.fill }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.same, POSE.point], [C.more, POSE.shrug], [C.list, POSE.point], [C.six, POSE.raise]], t), armL: poseAt([[0, POSE.hip], [C.more, POSE.shrug], [C.list, POSE.hip]], t),
    eyes: t > C.six + 0.3 && !speaking(t) ? 'happy' : 'open', held: t > C.more && t < C.list ? null : screwdriverHeld });
}
function sceneRhyme32(t) {
  mnemonic(t, C.rhyme - 0.1, '骨架都一样，差别在零件');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
