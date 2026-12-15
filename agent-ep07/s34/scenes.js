// ---------- section 34 · trade-offs: one keeps it simple, one keeps it safe ----------
function sceneScale(t) {
  const G = C.g, lv = eo(prog(t, C.ends, .8)), tilt = (1 - lv) * 0.12;
  withPop(t, C.why - 0.2, 1210, 170, () => txt('为什么一个一百来行，一个一百多万行？', 1210, 180, 36, { w: 900, align: 'center' }));
  balance(1210, 300, tilt, () => { fs(RR(-70, 50, 140, 60, 8), P.code.bg, 0); txt('mini', 0, 90, 26, { f: 'JB', w: 700, align: 'center', col: P.code.txt }); if (t < C.docker) txt('mini-swe-agent', 0, 185, 22, { f: 'JB', w: 700, align: 'center' });
      if (t > C.docker - 0.1) { ctx.save(); ctx.globalAlpha *= eo(prog(t, C.docker, .4)); ctx.strokeStyle = '#2f7fb5'; ctx.lineWidth = 5; ctx.setLineDash([12, 8]); ctx.strokeRect(-95, 30, 190, 95); ctx.restore(); txt('Docker', 0, 185, 22, { f: 'JB', w: 700, align: 'center', col: '#2f7fb5' }); } },
    () => { crateGrid(-105, 30, 7, 3, 22, 18, t, 1); txt('Codex', 0, 185, 22, { f: 'JB', w: 700, align: 'center' }); });
  if (t > C.simple - 0.2) withPop(t, C.simple - 0.1, 850, 560, () => { txt('求简单', 850, 560, 40, { w: 900, align: 'center', col: '#2f6b3b' });
    [[C.anym, '一个 bash，什么模型都能接'], [C.read, '好读、好改'], [C.eval, '研究人员拿它跑评测'], [C.outside, '安全交给外面的容器'], [C.confirm, '交互模式：命令先让你确认']].forEach(([t0, s], i) => { if (t > t0 - 0.1) txt('· ' + s, 650, 620 + i * 46, 26, {}); }); });
  if (t > C.stable - 0.2) withPop(t, C.stable - 0.1, 1570, 560, () => { txt('求稳', 1570, 560, 40, { w: 900, align: 'center', col: P.red });
    [[C.users, '装在用户自己的电脑上跑'], [C.parts, '沙箱、审批、权限都自己做'], [C.os3, '三种操作系统各做一遍']].forEach(([t0, s], i) => { if (t > t0 - 0.1) txt('· ' + s, 1390, 620 + i * 46, 26, {}); }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.simple, POSE.point], [C.stable, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), held: screwdriverHeld });
}
function sceneChoose(t) {
  const G = C.g, out = 1 - prog(t, C.found - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.noright - 0.2, 1210, 210, () => txt('没有谁对谁错，看场景', 1210, 220, 44, { w: 900, align: 'center' }));
    if (t > C.res - 0.2) withPop(t, C.res - 0.1, 900, 470, () => { fs(RR(680, 330, 440, 280, 18), '#eef6ea', 4, '#2f6b3b'); txt('做研究、做评测', 900, 410, 34, { w: 900, align: 'center' }); txt('↓', 900, 470, 40, { w: 900, align: 'center', col: P.soft }); txt('选简单的', 900, 550, 40, { w: 900, align: 'center', col: '#2f6b3b' }); });
    if (t > C.user - 0.2) withPop(t, C.user - 0.1, 1520, 470, () => { fs(RR(1300, 330, 440, 280, 18), '#fbe9e5', 4, P.red); txt('装在用户电脑上', 1520, 410, 34, { w: 900, align: 'center' }); txt('↓', 1520, 470, 40, { w: 900, align: 'center', col: P.soft }); txt('安全自己扛', 1520, 550, 40, { w: 900, align: 'center', col: P.red }); });
    ctx.restore(); }
  if (t > C.found - 0.3) {
    withPop(t, C.found - 0.2, 1210, 200, () => txt('还有一个小发现', 1210, 210, 42, { w: 900, align: 'center' }));
    if (t > C.doc - 0.2) withPop(t, C.doc - 0.1, 900, 450, () => { fs(RR(660, 300, 480, 300, 14), P.fill, 4); txt('README · FAQ', 690, 350, 24, { f: 'JB', w: 700, col: P.soft });
      txt('「它不用模型的', 690, 430, 32, {}); txt('  工具调用接口」', 690, 480, 32, {}); if (t > C.now) stamp('过时', 1000, 540, C.now + 0.3, t, -0.1); });
    if (t > C.now - 0.2) withPop(t, C.now - 0.1, 1520, 450, () => { codePanel(1280, 300, 480, [['dim', '# v2 默认'], ['txt', 'tools=[', 'fn', 'BASH_TOOL', 'txt', ']'], ['dim', '# 旧写法：mini_textbased.yaml']], { title: 'litellm_model.py', size: 24, lh: 46, hl: [0, 1, t > C.old ? 1 : 0] }); txt('代码 ✓', 1520, 560, 32, { w: 900, align: 'center', col: '#2f6b3b' }); });
    if (t > C.moral - 0.1) withPop(t, C.moral, 1210, 720, () => { fs(RR(860, 680, 700, 76, 38), P.red, 0); txt('文档会过时，代码才是准的', 1210, 730, 36, { w: 900, align: 'center', col: P.fill }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.res, POSE.point], [C.found, POSE.raise], [C.doc, POSE.point], [C.moral, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t),
    eyes: t > C.now && t < C.moral ? 'big' : 'open', mouth: t > C.now + 0.3 && t < C.moral ? 'o' : 'smile', held: t > C.found ? magnifierHeld : null });
}
function sceneRhyme34(t) {
  mnemonic(t, C.rhyme - 0.1, '简单好改，结实好用，看场景挑');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
