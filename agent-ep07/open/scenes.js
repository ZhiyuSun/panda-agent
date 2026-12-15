// ---------- episode 7 opener: opening a huge repo and drowning in it ----------
function repoWin(x, y, w, h, t, o = {}) {
  shadowRect(x, y, w, h, 14); fs(RR(x, y, w, h, 14), P.fill, 4); fs(RR(x, y, w, 52, [14, 14, 0, 0]), '#ece6da', 0);
  ['#e2412f', '#e8b33c', '#7cb46b'].forEach((c, i) => fs(E(x + 30 + i * 24, y + 26, 8, 8), c, 0));
  txt(o.title || 'openai / codex', x + 120, y + 35, 24, { f: 'JB', w: 700 });
}
function sceneRepo(t) {
  const G = C.g, NAMES = ['app-server', 'apply-patch', 'cli', 'codex-mcp', 'config', 'core', 'exec', 'execpolicy', 'hooks', 'linux-sandbox', 'login', 'memories', 'otel', 'protocol', 'rollout', 'sandboxing', 'skills', 'state', 'tools', 'tui'];
  const flood = t > C.click2;
  withPop(t, C.repo - 0.2, 1200, 470, () => { repoWin(660, 170, 1100, 640, t);
    const n = Math.floor(clamp((t - C.folders) / 1.6) * 20);
    for (let i = 0; i < 20; i++) { const c = i % 5, r = Math.floor(i / 5), x = 770 + c * 210, y = 300 + r * 135; if (i >= n && t > C.folders) continue; if (t < C.folders && i > 4) continue;
      ctx.save(); ctx.globalAlpha *= t < C.folders ? 0.5 : 1; folderIcon(x, y, 0.8, NAMES[i], { size: 18 }); ctx.restore(); }
    if (t > C.lines - 0.1) withPop(t, C.lines, 1580, 210, () => { fs(RR(1430, 192, 300, 46, 23), P.red, 0); txt('一百多万行 Rust', 1580, 224, 24, { w: 900, align: 'center', col: P.fill }); }); });
  if (t > C.click1 - 0.1) { const k = eo(prog(t, C.click1, .3)); ctx.save(); ctx.translate(lerp(1300, 1210, k), lerp(600, 610, k)); const cur = new Path2D(); cur.moveTo(0, 0); cur.lineTo(0, 44); cur.lineTo(12, 33); cur.lineTo(22, 54); cur.lineTo(30, 50); cur.lineTo(20, 30); cur.lineTo(36, 30); cur.closePath(); fs(cur, P.fill, 3.5); ctx.restore(); }
  if (flood) codePages(t, C.click2, 26, 1200, 500, 1000);
  if (t > C.half - 0.1) withPop(t, C.half, 1650, 760, () => { fs(RR(1520, 720, 260, 70, 35), P.ink, 0); txt('30 分钟后', 1650, 767, 32, { align: 'center', col: P.fill }); });
  if (t > C.where - 0.1) withPop(t, C.where, 900, 250, () => bubble(900, 250, '循环……在哪？', C.where, t, 36, P.red));
  const lost = t > C.click2 + 0.6;
  host(t, { armR: poseAt([[0, POSE.raise], [C.repo, POSE.point], [C.click2 + 0.5, POSE.cheeks]], t), armL: poseAt([[0, POSE.hip], [C.click2 + 0.5, POSE.cheeks]], t),
    eyes: lost ? 'swirl' : t > C.folders ? 'big' : 'open', mouth: lost ? 'o' : 'smile', brows: lost ? -1 : 0, tilt: lost ? 0.06 * Math.sin(t * 3) : 0 });
}
function sceneHello(t) {
  const G = C.g, out = 1 - prog(t, C.two - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.me - 0.1, 560, 520, () => { arrow([[470, 560], [450, 600], [430, 620], [410, 640]], 1, P.red, 5); ctx.save(); ctx.translate(560, 520); ctx.rotate(-0.06); fs(RR(-110, -50, 220, 100, 50), P.red, 0); txt('我是黑白', 0, 14, 40, { align: 'center', col: P.fill }); ctx.restore(); });
    withPop(t, C.title - 0.2, 1200, 400, () => txt('熊猫小课', 1200, 430, 150, { w: 900, align: 'center' }));
    withPop(t, C.title + 0.3, 1200, 560, () => { fs(RR(940, 510, 520, 80, 40), P.red, 0); txt('Agent 开发篇 · 第 7 集', 1200, 565, 40, { align: 'center', col: P.fill }); });
    withPop(t, C.fin - 0.1, 1200, 680, () => stamp('收官', 1480, 690, C.fin, t, -0.08));
    ctx.restore(); }
  if (t > C.two - 0.3) {
    withPop(t, C.two - 0.2, 1200, 210, () => txt('两个真实的开源 Agent', 1200, 220, 46, { w: 900, align: 'center' }));
    withPop(t, C.small - 0.1, 820, 470, () => { shadowRect(720, 380, 200, 180, 10); fs(RR(720, 380, 200, 180, 10), P.code.bg, 3); for (let j = 0; j < 6; j++) { ctx.fillStyle = [P.code.kw, P.code.fn, P.code.txt][j % 3]; ctx.fillRect(744 + (j % 2) * 16, 410 + j * 22, 100 + (j * 17) % 40, 8); }
      txt('mini-swe-agent', 820, 610, 28, { f: 'JB', w: 700, align: 'center' }); txt('一百来行', 820, 660, 32, { w: 900, align: 'center', col: P.red }); });
    withPop(t, C.big - 0.1, 1450, 470, () => { crateGrid(1120, 300, 14, 9, 42, 26, t, eo(prog(t, C.big, 1.2)));
      txt('Codex', 1450, 640, 30, { f: 'JB', w: 700, align: 'center' }); txt('一百多万行', 1450, 690, 32, { w: 900, align: 'center', col: P.red }); });
    if (t > C.bone - 0.1) withPop(t, C.bone, 820, 790, () => { magnifier(960, 560, 0.7, -0.5); txt('先认骨架', 820, 790, 30, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
    if (t > C.parts - 0.1) withPop(t, C.parts, 1450, 790, () => txt('再找零件', 1450, 790, 30, { f: 'ZK', w: 400, align: 'center', col: P.red }));
  }
  const hi = t < C.title + 1.0;
  host(t, { armR: poseAt([[0, POSE.wave], [C.title + 1.0, POSE.hang], [C.two - 0.3, POSE.raise], [C.parts - 0.2, POSE.raise]], t) + (hi ? 0.32 * Math.sin(t * 12) : 0),
    armL: poseAt([[0, POSE.hang], [C.two - 0.3, POSE.hip]], t), eyes: hi && !speaking(t) ? 'happy' : 'open', mouth: hi ? 'grin' : 'smile', held: t > C.parts - 0.2 ? screwdriverHeld : null });
}
