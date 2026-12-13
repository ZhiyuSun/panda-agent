// ---------- episode 4 opener: more systems, more glue, more tools, an old web page ----------
const SYS4 = [['报销系统', 230], ['日历', 410], ['邮箱', 590], ['网盘', 770]];
const WC = ['#e2412f', '#3f7cc4', '#e8b33c', '#5a9b5a'];
function sceneWires(t) {
  const G = C.g, fw = t > C.fw - 0.1, snap = prog(t, C.fw, .6);
  withPop(t, 0.2, 860, 500, () => agentBox(860, 500, fw ? '框架 B' : 'Agent', { sub: '出差助手' }));
  SYS4.forEach(([n, y], i) => withPop(t, C.sys - 0.2 + i * 0.25, 1600, y, () => sysBox(1600, y, n)));
  // glue code: one messy cable per system
  SYS4.forEach(([n, y], i) => { const t0 = C.glue - 0.1 + i * 0.3, k = eo(prog(t, t0, .7)) * (fw ? 1 - snap : 1);
    wire(975, 480 + i * 14, 1490, y, k, WC[i], 60, 5, i * 1.7);
    if (k > 0.9) txt('对接代码', lerp(975, 1490, 0.5), lerp(480, y, 0.5) - 26 + i * 4, 22, { align: 'center', col: WC[i] }); });
  if (fw) { SYS4.forEach(([n, y], i) => wire(975, 480 + i * 14, 1490, y, eo(prog(t, C.rew - 0.2 + i * 0.15, .6)), WC[i], 70, 5, i * 2.9 + 1)); }
  stamp('再写一遍', 860, 720, C.rew + 0.2, t, -0.07);
  const tied = clamp(prog(t, C.glue + 0.8, .8)) * (1 - prog(t, G[3] - 0.6, .4));
  setFront(() => tangle(tied, t));
  host(t, { armR: poseAt([[0, POSE.hang], [C.sys - 0.2, POSE.point], [C.glue + 0.8, POSE.cheeks], [C.rew + 0.3, POSE.shrug]], t),
    armL: poseAt([[0, POSE.hang], [C.glue + 0.8, POSE.cheeks], [C.rew + 0.3, POSE.shrug]], t),
    eyes: t > C.glue + 0.8 ? 'big' : 'open', brows: t > C.glue + 0.8 ? 1 : 0, mouth: t > C.glue + 0.8 ? 'o' : 'smile' });
}
function sceneMess(t) {
  const G = C.g;
  // sixty tools pile up
  for (let i = 0; i < 60; i++) { const c = i % 6, r = Math.floor(i / 6), t0 = C.sixty - 0.3 + i * 0.025, x = 640 + c * 92, y = 230 + r * 46;
    if (t < t0) continue; const u = eo(prog(t, t0, .3)), bad = i === 27 && t > C.wrong - 0.1, cal = i === 8 && t > C.wrong - 0.6;
    toolChip(x, lerp(y - 80, y, u), bad ? '网盘' : cal ? '日历' : '工具', { size: 18, w: 82, rot: ((i * 13) % 5 - 2) * 0.02, fill: bad ? '#fbe2dd' : cal ? '#e3f0dc' : P.fill, stroke: bad ? P.red : P.ink, tc: bad ? P.red : P.ink }); }
  withPop(t, C.sixty, 900, 760, () => txt('60 个工具', 870, 790, 40, { w: 900, align: 'center' }));
  if (t > C.wrong - 0.6) { withPop(t, C.wrong - 0.6, 700, 170, () => bubble(760, 170, '查一下日历', C.wrong - 0.6, t, 30));
    arrow([[900, 175], [960, 230], [950, 330], [925, 395]], eo(prog(t, C.wrong, .5)), P.red, 5); }
  stamp('选错了', 900, 715, C.wrong + 0.6, t, -0.08);
  // an old web page about visas
  if (t > C.visa - 0.3) withPop(t, C.visa - 0.3, 1520, 470, () => {
    browserWin(1260, 240, 520, 430, 'travel-blog.example', { rot: 0.02 });
    txt('签证攻略', 1300, 340, 40, { w: 900 }); txt('只要护照 + 一张照片', 1300, 410, 30, { col: P.soft });
    if (t > C.old - 0.1) { fs(RR(1300, 450, 190, 56, 10), '#fbe2dd', 3, P.red); txt('2023 年', 1395, 488, 30, { f: FJ, w: 900, align: 'center', col: P.red }); }
    if (t > C.mat) txt('☑ 护照  ☑ 照片', 1300, 600, 30, { col: P.ink });
  });
  stamp('过期了', 1520, 740, C.mat + 0.5, t, 0.06);
  host(t, { armR: poseAt([[0, POSE.point], [C.wrong + 0.4, POSE.scratch], [C.visa - 0.3, POSE.point], [C.mat + 0.4, POSE.cheeks]], t),
    armL: poseAt([[0, POSE.hang], [C.mat + 0.4, POSE.cheeks]], t), eyes: t > C.mat + 0.4 ? 'swirl' : t > C.wrong ? 'big' : 'open', mouth: t > C.mat + 0.4 ? 'o' : 'smile' });
}
function sceneHello(t) {
  const G = C.g, out = 1 - prog(t, C.last - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.me - 0.1, 560, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.3, 1200, 560, () => { fs(RR(940, 510, 520, 80, 40), P.red, 0); txt('Agent 开发篇 · 第 4 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    ctx.restore(); }
  if (t > C.last - 0.3 && t < C.this - 0.2) {
    withPop(t, C.last - 0.2, 1200, 290, () => txt('前三集', 1200, 300, 40, { align: 'center', col: P.soft }));
    [['循环', 880], ['保险', 1200], ['记性', 1520]].forEach(([s, x], i) => withPop(t, C.last + 0.6 + i * 0.7, x, 480, () => { fs(RR(x - 120, 430, 240, 100, 50), P.fill, 4); txt(s + ' ✓', x, 498, 44, { w: 900, align: 'center' }); }));
  }
  if (t > C.this - 0.3) {
    withPop(t, C.this - 0.2, 1200, 330, () => txt('工具从哪来', 1200, 370, 110, { w: 900, align: 'center' }));
    [[C.k1, '怎么接', 820], [C.k2, '接多了', 1200], [C.k3, '上网查', 1580]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 600, () => { fs(RR(x - 130, 556, 260, 88, 44), P.fill, 4, P.red); txt(s, x, 614, 42, { align: 'center', col: P.red }); }));
  }
  const hi = t < C.title + 1.0;
  host(t, { armR: poseAt([[0, POSE.wave], [C.title + 1.0, POSE.hang], [C.last - 0.3, POSE.point], [C.this - 0.4, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.this - 0.4, POSE.hip]], t), eyes: hi && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile' });
}
