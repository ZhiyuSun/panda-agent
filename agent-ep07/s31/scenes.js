// ---------- section 31 · the skeleton: mini-swe-agent's hundred lines ----------
const CODE_MINI = [
  ['kw', 'class ', 'fn', 'DefaultAgent', 'txt', ':'],
  ['kw', '  def ', 'fn', 'run', 'txt', '(self, task):'],
  ['kw', '    while ', 'txt', 'True:'],
  ['txt', '      self.', 'fn', 'step', 'txt', '()'],
  ['kw', '  def ', 'fn', 'step', 'txt', '(self):'],
  ['kw', '    return ', 'txt', 'self.', 'fn', 'execute_actions', 'txt', '('],
  ['txt', '        self.', 'fn', 'query', 'txt', '())'],
];
function sceneMini(t) {
  const G = C.g;
  withPop(t, C.name - 0.2, 900, 330, () => { shadowRect(640, 230, 560, 200, 14); fs(RR(640, 230, 560, 200, 14), P.fill, 4);
    txt('SWE-agent /', 680, 300, 30, { f: 'JB', w: 500, col: P.soft }); txt('mini-swe-agent', 680, 360, 46, { f: 'JB', w: 700 });
    txt('MIT 开源', 680, 405, 24, { col: P.soft }); });
  if (t > C.team - 0.2) withPop(t, C.team - 0.1, 900, 490, () => chip(800, 490, '做 SWE-bench 的团队', P.ink));
  if (t > C.fix - 0.2) withPop(t, C.fix - 0.1, 900, 570, () => chip(800, 570, '能自己修 GitHub 上的问题', '#2f6b3b'));
  if (t > C.core - 0.3) withPop(t, C.core - 0.2, 1520, 470, () => { codePanel(1260, 240, 560, CODE_MINI, { title: 'agents/default.py', size: 24, lh: 40, hl: [0, 0, t > C.hundred ? 1 : 0, 0] });
    if (t > C.hundred - 0.1) txt('一个类 · 一百来行', 1540, 640, 34, { w: 900, align: 'center', col: P.red }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.name, POSE.point], [C.core, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), held: screwdriverHeld });
}
function sceneLoop(t) {
  const G = C.g, k = eo(prog(t, C.loop, 1.2)), hl = t > C.back ? 2 : t > C.run ? 1 : t > C.ask ? 0 : -1;
  loopRing(1060, 480, 210, t, ['问模型', '执行命令', '贴回结果'], { k, hl: t < C.same ? hl : -1, center: t > C.bash - 0.1 ? 'bash' : '', cf: 'JB', csize: 52, ccol: P.red, size: 30 });
  if (t > C.same - 0.1) withPop(t, C.same, 1060, 820, () => { fs(RR(940, 790, 240, 56, 28), P.red, 0); txt('= 第 1 集的圈', 1060, 828, 28, { w: 900, align: 'center', col: P.fill }); });
  if (t > C.bash - 0.1) withPop(t, C.bash, 1500, 260, () => txt('唯一的工具', 1500, 260, 30, { w: 900, align: 'center', col: P.red }));
  [[C.see, 'cat agent.py', '看文件'], [C.edit, "sed -i 's/…/…/' agent.py", '改代码']].forEach(([t0, s, l], i) => { if (t > t0 - 0.1) withPop(t, t0, 1560, 340 + i * 90, () => { fs(RR(1360, 312 + i * 90, 470, 56, 10), P.code.bg, 0); txt('$ ' + s, 1380, 348 + i * 90, 22, { f: 'JB', w: 500, col: P.code.txt }); }); });
  if (t > C.proc - 0.2) { [0, 1, 2].forEach(i => { const t0 = C.proc + i * 0.8, a = clamp(prog(t, t0, .3)) * (1 - 0.6 * prog(t, t0 + 1.4, .4)); if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; fs(RR(1380 + i * 160, 560, 140, 90, 10), P.fill, 3.5); txt(`进程 ${i + 1}`, 1450 + i * 160, 600, 24, { w: 900, align: 'center' }); txt(t > t0 + 1.4 ? '结束' : '运行中', 1450 + i * 160, 632, 20, { align: 'center', col: P.soft }); ctx.restore(); });
    if (t > C.indep - 0.1) txt('每条命令一个新进程，互不影响', 1600, 700, 24, { f: 'ZK', w: 400, align: 'center', col: P.red }); }
  host(t, { armR: poseAt([[0, POSE.raise], [C.loop, POSE.point], [C.same, POSE.raise], [C.bash, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.same + 0.3 && t < C.bash && !speaking(t) ? 'happy' : 'open', held: screwdriverHeld });
}
function sceneBrakes(t) {
  const G = C.g;
  withPop(t, C.when - 0.2, 1200, 200, () => txt('什么时候停？', 1200, 210, 46, { w: 900, align: 'center' }));
  const out = 1 - prog(t, C.fmt - 0.3, .3);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    [[C.l1, '步数上限', 'step_limit'], [C.l2, '花费上限', 'cost_limit'], [C.l3, '时间上限', 'wall_time'], [C.done, '约定的结束命令', 'local.py']].forEach(([t0, s, code], i) => { if (t < t0 - 0.1) return;
      withPop(t, t0, 760 + i * 280, 470, () => { const x = 640 + i * 280; fs(RR(x, 330, 250, 260, 16), i === 3 ? '#eef6ea' : P.fill, 4, i === 3 ? '#2f6b3b' : P.ink);
        if (i < 3) { ctx.save(); ctx.strokeStyle = P.lgrey; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x + 125, 470, 70, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = P.red; ctx.beginPath(); ctx.arc(x + 125, 470, 70, Math.PI, Math.PI + Math.PI * clamp((t - t0) / 1.5) * 0.9); ctx.stroke(); ctx.restore(); }
        else { fs(RR(x + 20, 420, 210, 70, 10), P.code.bg, 0); txt('echo COMPLETE_…', x + 125, 464, 19, { f: 'JB', w: 500, align: 'center', col: '#9bd08a' }); }
        txt(s, x + 125, 540, 28, { w: 900, align: 'center' }); txt(code, x + 125, 575, 18, { f: 'JB', w: 500, align: 'center', col: P.soft }); }); });
    ctx.restore(); }
  if (t > C.fmt - 0.3) {
    withPop(t, C.fmt - 0.2, 1200, 380, () => { fs(RR(660, 320, 1100, 130, 16), P.fill, 4); txt('格式不对', 700, 400, 32, { w: 900 });
      for (let i = 0; i < 3; i++) { const ti = C.retry + i * 0.7; if (t < ti) continue; fs(E(940 + i * 90, 385, 30, 30), P.red, 0); txt('✗', 940 + i * 90, 397, 34, { w: 900, align: 'center', col: P.fill }); }
      txt(t > C.three ? '连错三次 → 停' : '错误告诉它，重来', 1520, 400, 30, { w: 900, align: 'center', col: P.red }); });
    if (t > C.long - 0.2) withPop(t, C.long - 0.1, 1200, 580, () => { txt('输出太长', 700, 560, 32, { w: 900 });
      const k = eo(prog(t, C.head, .8)); fs(RR(700, 590, 1060, 60, 10), '#ece6da', 3);
      fs(RR(700, 590, 300, 60, [10, 0, 0, 10]), P.code.bg, 0); fs(RR(1460, 590, 300, 60, [0, 10, 10, 0]), P.code.bg, 0);
      txt('开头 5000', 850, 630, 24, { f: 'JB', w: 700, align: 'center', col: P.fill }); txt('结尾 5000', 1610, 630, 24, { f: 'JB', w: 700, align: 'center', col: P.fill });
      ctx.save(); ctx.globalAlpha *= k; txt('…… 中间省略 ……', 1230, 630, 24, { align: 'center', col: P.soft }); ctx.restore();
      if (t > C.hint - 0.1) txt('「换个更精确的命令试试」', 1230, 710, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.l1, POSE.point], [C.fmt, POSE.point], [C.long, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), held: screwdriverHeld });
}
function sceneTraj(t) {
  const G = C.g, out = 1 - prog(t, C.sum - 0.3, .3);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.save - 0.2, 1100, 460, () => { const rows = [['system', '你是……'], ['user', '修这个问题……'], ['assistant', 'bash: ls'], ['tool', 'agent.py …'], ['assistant', 'bash: cat …'], ['tool', '…']];
      fs(RR(760, 220, 680, 480, 14), P.code.bg, 3); txt('trajectory.json', 790, 262, 24, { f: 'JB', w: 700, col: P.code.dim });
      const n = Math.min(6, Math.floor((t - C.save) * 3) + 1); rows.slice(0, n).forEach(([r, s], i) => { txt(r, 800, 330 + i * 60, 24, { f: 'JB', w: 700, col: P.code.kw }); txt(s, 960, 330 + i * 60, 24, { f: 'JB', w: 500, col: P.code.txt }); }); });
    if (t > C.replay - 0.2) withPop(t, C.replay - 0.1, 1640, 460, () => { fs(RR(1500, 380, 280, 160, 14), P.fill, 4); txt('◀  ▶', 1640, 455, 44, { w: 900, align: 'center' }); txt('一步一步回看', 1640, 510, 24, { align: 'center', col: P.soft }); });
    ctx.restore(); }
  if (t > C.sum - 0.3) {
    withPop(t, C.sum - 0.2, 1200, 230, () => txt('一百来行里，已经有了', 1200, 240, 44, { w: 900, align: 'center' }));
    [[C.e1, '第 1 集', '循环'], [C.e2, '第 2 集', '刹车'], [C.e3, '第 3 集', '上下文'], [C.e6, '第 6 集', '轨迹']].forEach(([t0, a, b], i) => { if (t > t0 - 0.1) withPop(t, t0, 760 + i * 300, 470, () => { const x = 650 + i * 300;
      fs(RR(x, 360, 240, 220, 16), P.fill, 4); txt(a, x + 120, 420, 26, { align: 'center', col: P.soft }); txt(b, x + 120, 490, 40, { w: 900, align: 'center' }); txt('✓', x + 120, 560, 44, { w: 900, align: 'center', col: P.red }); }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.save, POSE.point], [C.sum, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.e6 + 0.6 && !speaking(t) ? 'happy' : 'open', held: screwdriverHeld });
}
function sceneRhyme31(t) {
  mnemonic(t, C.rhyme - 0.1, '一个循环一个工具，刹车记录都不能少');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
