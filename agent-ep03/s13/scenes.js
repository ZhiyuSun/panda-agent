// ---------- section 13 · memory that lives outside the model ----------
function pill(s, x, y, col = P.ink) { ctx.save(); ctx.font = `700 34px ${SANS}`; const w = ctx.measureText(s).width + 60; ctx.restore(); fs(RR(x - w / 2, y - 38, w, 64, 32), col, 0); txt(s, x, y + 6, 34, { align: 'center', col: P.fill }); }
const WIN = (x, y, rot = -0.04, s = 1) => sticky(x, y, rot, '只坐靠窗', { w: 220 * s, h: 96 * s, size: 36 * s });
function sceneStore(t) {
  const G = C.g, fresh = t > C.newc - 0.1;
  desk(620, 700, 640, { leg: 120 });
  withPop(t, 0.1, 940, 200, () => pill(fresh ? '新对话' : '上下文', 940, 200, fresh ? P.red : P.ink));
  if (!fresh) [['订机票', 650], ['酒店', 830], ['发票', 1010]].forEach(([s, x], i) => withPop(t, 0.2 + i * 0.1, x + 75, 640, () => mcard(x, 700, 150, 100, s, { size: 26 })));
  // the cabinet outside the model
  const into = eio(prog(t, C.ltm, .9)), bk = eio(prog(t, C.read, .9)), open = t > C.ltm - 0.2 && t < C.ltm + 1.2 ? 1 : t > C.read - 0.3 && t < C.read + 0.6 ? 1 : 0;
  if (t > C.ltm - 0.3) withPop(t, C.ltm - 0.3, 1560, 520, () => cabinet(1560, 520, '长期记忆', t > C.file - 0.1 ? 'memory.json / 数据库' : '', { open: 0, openK: open }));
  if (t > C.out - 0.1) withPop(t, C.out, 1560, 260, () => label('模型外面', 1560, 270, 32, P.red, 'center'));
  // the note: floating → into the cabinet → (new day) back onto the desk
  if (t < C.ltm + 0.9) { const x = lerp(960, 1560, into), y = lerp(400, 420, into) - Math.sin(Math.PI * into) * 120; withPop(t, 0.3, 960, 400, () => WIN(x, y, -0.04, 1 - 0.5 * into)); }
  if (t < C.ltm && t > C.where - 0.2) bubble(1100, 300, '放哪？', C.where, t, 34, P.soft);
  if (t > C.read - 0.1) { const x = lerp(1560, 900, bk), y = lerp(420, 640, bk) - Math.sin(Math.PI * bk) * 160; WIN(x, y, 0.03, lerp(0.5, 1, bk));
    if (bk > 0.9) withPop(t, C.put, 1230, 470, () => label('读出来，放进上下文', 1230, 480, 32, P.red, 'center')); }
  if (fresh && t < C.read) withPop(t, C.newc, 940, 640, () => label('（桌上是空的）', 940, 650, 30, P.grey, 'center'));
  const noted = t > C.know - 0.2;
  if (t > C.day - 0.2) withPop(t, C.day - 0.2, 1230, 330, () => { fs(RR(1110, 288, 240, 70, 35), P.fill, 4); txt('换了一天', 1230, 335, 32, { align: 'center' }); });
  host(t, { armR: poseAt([[0, POSE.hang], [C.where - 0.2, POSE.scratch], [C.ltm, POSE.point], [C.read - 0.2, POSE.point], [C.know - 0.2, POSE.raise]], t),
    armL: poseAt([[0, POSE.hang], [C.know - 0.2, POSE.hip]], t), eyes: noted && !speaking(t) ? 'happy' : (t < C.ltm && t > C.where ? 'up' : 'open'),
    note: noted ? '只坐靠窗' : null, noteK: back(prog(t, C.know - 0.2, .5)) });
}
function sceneTwo(t) {
  const G = C.g;
  withPop(t, C.stm - 0.1, 860, 470, () => { shadowRect(640, 250, 440, 460, 16); fs(RR(640, 250, 440, 460, 16), P.fill, LW);
    fs(RR(640, 250, 440, 70, [16, 16, 0, 0]), P.ink, 0); txt('短期记忆', 860, 298, 36, { align: 'center', col: P.fill });
    [['订上海的机票', 680, 360], ['好的，查到 3 个航班', 760, 450], ['要 10 点那班', 680, 540]].forEach(([s, x, y], i) => { fs(RR(x, y, 290, 66, 33), i % 2 ? '#fbe9e5' : P.fill, 3.5, i % 2 ? P.red : P.ink); txt(s, x + 145, y + 43, 26, { align: 'center' }); });
    if (t > C.hist - 0.1) txt('这次的对话历史', 860, 670, 30, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  withPop(t, C.ltm2 - 0.1, 1520, 500, () => { cabinet(1520, 500, '长期记忆', '', { w: 280, h: 300 });
    if (t > C.fetch - 0.2) txt('存在外面，用时取回', 1520, 720, 30, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  if (t > C.fetch) arrow([[1380, 400], [1300, 380], [1200, 380], [1090, 400]], eo(prog(t, C.fetch, .5)), P.red, 5);
  host(t, { armR: poseAt([[0, POSE.raise], [C.stm, POSE.point], [C.ltm2, POSE.raise]], t), armL: poseAt([[0, POSE.hip]], t), note: '只坐靠窗' });
}
const ROWS13 = [['座位', '只坐靠窗'], ['饮食', '不吃辣'], ['邮箱', 'boss@old.com']];
function sceneWhat(t) {
  const G = C.g, R = [C.seat, C.food, C.mail];
  withPop(t, G[5] - 0.1, 1080, 480, () => {
    ctx.save(); ctx.translate(1080, 480); ctx.rotate(-0.01); shadowRect(-330, -280, 660, 520, 8); fs(RR(-330, -280, 660, 520, 8), '#fffaf0', 4);
    ctx.fillStyle = P.red; ctx.fillRect(-270, -276, 3, 512); txt('长期记忆', -240, -220, 40, { f: 'ZK', w: 400 }); txt('memory.json', 300, -222, 24, { f: 'JB', w: 500, col: P.grey, align: 'right' });
    if (t > C.stable - 0.2) txt('只记：稳定的事实和偏好', -240, -150, 28, { col: P.red });
    ROWS13.forEach(([k, v], i) => { if (t < R[i] - 0.15) return; const y = -60 + i * 90, a = eo(prog(t, R[i] - 0.15, .3)); ctx.save(); ctx.globalAlpha *= a;
      txt(k, -240, y, 34, { col: P.soft }); const old = i === 2 && t > C.upd - 0.3;
      const w = txt(v, -100, y, 34, { f: FJ, w: 700, col: old ? P.grey : P.ink });
      if (old) { const k2 = eo(prog(t, C.upd - 0.3, .4)); ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-104, y - 12); ctx.lineTo(-104 + (w + 8) * k2, y - 12); ctx.stroke();
        if (k2 >= 1) withPop(t, C.upd + 0.1, 0, y + 60, () => txt('new-boss@co.com', -100, y + 60, 34, { f: FJ, w: 700, col: P.red })); }
      else txt('✓', 270, y, 34, { w: 900, col: '#3f8f4e' });
      ctx.restore(); });
    ctx.restore(); });
  // things that should NOT be remembered bounce off
  [[C.mood, '今天好累', 1640, 330], [C.once, '这周想早点出发', 1640, 520]].forEach(([t0, s, x, y]) => { if (t < t0 - 0.2) return; const u = eio(prog(t, t0 - 0.2, .6));
    withPop(t, t0 - 0.2, x, y, () => { chip(lerp(1900, x, u), y, s, P.grey); }); if (u >= 1) txt('✗', x + 170, y + 14, 40, { w: 900, col: P.red }); });
  stamp('不记', 1640, 680, C.mis - 0.1, t, -0.08);
  if (t > C.edit - 0.1) withPop(t, C.edit, 1080, 820, () => { fs(RR(910, 786, 340, 66, 33), P.red, 0); txt('能改 · 能删', 1080, 830, 34, { align: 'center', col: P.fill }); });
  host(t, { armR: poseAt([[0, POSE.point], [C.mood - 0.3, POSE.give], [C.edit - 0.3, POSE.point]], t), armL: poseAt([[0, POSE.hang], [C.mood - 0.3, POSE.cross], [C.edit - 0.3, POSE.hang]], t),
    eyes: t > C.mood && t < C.edit ? 'flat' : 'open', note: '只坐靠窗' });
}
function sceneRhyme13(t) {
  mnemonic(t, C.rhyme - 0.1, '要紧的事写下来，过时的事划掉');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open', note: '只坐靠窗' });
}
