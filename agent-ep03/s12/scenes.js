// ---------- section 12 · the desk is nearly full: truncate, summarize, compress ----------
const OLD = [['第一天\n只坐靠窗', 1], ['北京高铁', 0], ['酒店多远', 0], ['会改下午', 0], ['发票抬头', 0], ['深圳航班', 0]];
function pill(s, x, y, col = P.ink) { ctx.save(); ctx.font = `700 34px ${SANS}`; const w = ctx.measureText(s).width + 60; ctx.restore(); fs(RR(x - w / 2, y - 38, w, 64, 32), col, 0); txt(s, x, y + 6, 34, { align: 'center', col: P.fill }); }
function oldCard(i, x, o = {}) { const [s, hot] = OLD[i]; mcard(x, 700, 170, 120, s, { size: 26, bar: hot ? P.red : null, tc: hot ? P.red : P.ink, ...o }); }
function sceneTrunc(t) {
  const G = C.g;
  withPop(t, 0.1, 1220, 200, () => pill('办法一 · 截断', 1220, 200));
  desk(620, 700, 1200, { leg: 120 });
  trash(560, 860, t > C.toss && t < C.toss + 1.4 ? Math.abs(Math.sin((t - C.toss) * 8)) : 0);
  OLD.forEach((_, i) => {
    const x0 = 640 + i * 190, out = i < 2, t0 = C.toss + i * 0.45, u = out ? eio(prog(t, t0, .7)) : 0;
    const shift = eio(prog(t, C.toss + 1.0, .6)) * 380, x = out ? lerp(x0, 475, u) : x0 - shift;
    if (out && u >= 1) return;
    withPop(t, 0.2 + i * 0.08, x0 + 85, 640, () => { ctx.save(); if (out) ctx.translate(0, -Math.sin(Math.PI * u) * 160 + u * 150); oldCard(i, x, { rot: out ? -u * 1.2 : 0, a: 1 - u * 0.3 }); ctx.restore(); });
  });
  if (t > C.toss + 0.2) withPop(t, C.toss + 0.2, 560, 960, () => {});
  if (t > C.lost - 0.1) { withPop(t, C.lost, 560, 640, () => { fs(RR(440, 560, 240, 70, 10), '#fbe2dd', 3.5, P.red); txt('只坐靠窗', 560, 607, 32, { align: 'center', col: P.red }); });
    redLoop(560, 790, 140, 120, eo(prog(t, C.lost, .5))); }
  stamp('扔掉了！', 820, 460, C.lost2, t, -0.08);
  const shock = t > C.lost - 0.1;
  host(t, { armR: poseAt([[0, POSE.hang], [0.2, POSE.point], [C.lost - 0.2, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.lost - 0.2, POSE.cheeks]], t),
    eyes: shock ? 'big' : 'open', brows: shock ? 1 : 0, mouth: shock ? 'o' : 'smile' });
}
function sceneSum(t) {
  const G = C.g, k = eio(prog(t, C.squeeze, .9));
  withPop(t, G[2] - 0.1, 1220, 200, () => pill('办法二 · 摘要', 1220, 200));
  desk(620, 700, 1200, { leg: 120 });
  // the four oldest cards squeeze into one note
  OLD.forEach((_, i) => { const x0 = 640 + i * 190;
    if (i < 4) { if (k >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - k; const x = lerp(x0, 650, k); ctx.translate(x + 85, 700); ctx.scale(1 - 0.7 * k, 1); ctx.translate(-x - 85, -700); oldCard(i, x); ctx.restore(); }
    else oldCard(i, lerp(x0, 1000 + (i - 4) * 190, eio(prog(t, C.squeeze + 0.6, .6)))); });
  if (k > 0.6) withPop(t, C.squeeze + 0.6, 800, 640, () => mcard(640, 700, 320, 140, '摘要：聊了行程、\n酒店，在意价格', { size: 28, fill: '#fffaf0', bar: P.ink }));
  if (t > C.save - 0.1) withPop(t, C.save, 800, 500, () => label('省了地方 ✓', 800, 520, 32, '#2f6b3b', 'center'));
  // details crumble away
  if (t > C.drop - 0.1) ['靠窗', '12A', '早餐？'].forEach((s, i) => { const u = prog(t, C.drop + i * 0.25, 1.6); if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - u;
    txt(s, 700 + i * 90, 760 + u * 120, 26, { f: FJ, w: 700, col: P.grey, align: 'center' }); ctx.restore(); });
  if (t > C.drop + 0.3 && t < C.pin) withPop(t, C.drop + 0.3, 800, 860, () => label('细节可能丢了', 980, 880, 30, P.soft, 'center'));
  // the constraint that matters is pinned separately, within reach
  if (t > C.pin - 0.1) withPop(t, C.pin - 0.1, 1500, 420, () => { sticky(1500, 420, -0.05, '只坐靠窗', { w: 280, h: 120, size: 44, col: '#fbe2dd', tc: P.red }); fs(E(1500, 368, 12, 12), P.red, 3.5); });
  if (t > C.alone - 0.1) withPop(t, C.alone, 1500, 540, () => label('要紧约束，单独留着', 1500, 560, 32, P.red, 'center'));
  host(t, { armR: poseAt([[0, POSE.point], [C.drop, POSE.shrug], [C.pin - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.drop, POSE.shrug], [C.pin - 0.2, POSE.hip]], t),
    eyes: t > C.alone + 0.4 && !speaking(t) ? 'happy' : 'open' });
}
function sceneComp(t) {
  const G = C.g, k = eio(prog(t, C.lines - 0.2, .8));
  withPop(t, G[4] - 0.1, 1220, 200, () => pill('办法三 · 压缩工具结果', 1220, 200));
  // a long web page
  withPop(t, G[4] + 0.2, 800, 520, () => { ctx.save(); ctx.translate(800, 520); ctx.rotate(-0.02); shadowRect(-170, -260, 340, 520, 8); fs(RR(-170, -260, 340, 520, 8), P.fill, 3.5);
    fs(RR(-170, -260, 340, 44, [8, 8, 0, 0]), '#e4ddd0', 0); txt('酒店页面', -150, -228, 22, { col: P.soft });
    for (let i = 0; i < 17; i++) { const hot = i === 7 || i === 11; ctx.fillStyle = hot ? (k > 0 ? P.red : '#cfc8bb') : '#d9d3c7'; ctx.globalAlpha = hot ? 1 : lerp(1, 0.35, k); ctx.fillRect(-140, -190 + i * 26, hot ? 250 : 270 - (i % 4) * 30, 10); }
    ctx.restore(); txt('整页：41 行', 800, 830, 30, { f: FJ, w: 700, align: 'center', col: P.soft }); });
  if (t > C.lines - 0.3) { arrow([[1000, 500], [1100, 500], [1180, 500], [1250, 500]], k, P.ink, 6);
    withPop(t, C.lines + 0.3, 1520, 500, () => { mcard(1300, 600, 440, 200, '外滩商务 ￥560/晚\n江景豪华 ￥980/晚', { size: 32, bar: P.red });
      txt('只留有用的 2 行', 1520, 660, 30, { f: 'ZK', w: 400, align: 'center', col: '#2f6b3b' }); }); }
  if (t > C.whole - 0.1) stamp('别整页塞', 800, 400, C.whole, t, -0.1);
  host(t, { armR: poseAt([[0, POSE.point], [C.lines, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.lines, POSE.hip]], t) });
}
function sceneMiss(t) {
  const G = C.g;
  withPop(t, G[5] - 0.2, 1180, 230, () => llm(1180, 230, t, { s: 0.7, think: true }));
  desk(620, 720, 1200, { leg: 110 }); withPop(t, G[5] + 0.3, 800, 330, () => label('桌子没满，但东西太多', 800, 340, 34, P.soft, 'center'));
  for (let i = 0; i < 12; i++) { const x = 640 + (i % 6) * 192, row = Math.floor(i / 6), hot = i === 8;
    withPop(t, G[5] + i * 0.05, x + 85, 650, () => mcard(x, row ? 720 : 560, 172, row ? 140 : 130, hot ? '只坐靠窗' : null, { size: 26, tc: P.red, bar: hot ? P.red : null, rot: ((i * 37) % 7 - 3) * 0.01 })); }
  // the model's gaze skims across and skips the one that matters
  if (t > C.miss - 0.6) { const u = prog(t, C.miss - 0.6, 1.4); ctx.save(); ctx.setLineDash([10, 9]); ctx.strokeStyle = P.grey; ctx.lineWidth = 4;
    const tx = lerp(700, 1760, u); ctx.beginPath(); ctx.moveTo(1180, 320); ctx.lineTo(tx, 520); ctx.stroke(); ctx.restore(); }
  if (t > C.miss + 0.6) { withPop(t, C.miss + 0.6, 1100, 630, () => { redLoop(1100, 640, 120, 90); txt('看漏了', 1100, 790, 30, { f: 'ZK', w: 400, align: 'center', col: P.red }); }); }
  if (t > C.longer - 0.1) withPop(t, C.longer, 1500, 330, () => { fs(RR(1330, 290, 380, 70, 35), P.red, 0); txt('不是越长越好', 1520, 338, 34, { align: 'center', col: P.fill }); });
  host(t, { armR: poseAt([[0, POSE.hang], [C.miss, POSE.point], [C.longer - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.longer - 0.2, POSE.hip]], t),
    eyes: t > C.miss && t < C.longer ? 'big' : 'open' });
}
function sceneRhyme12(t) {
  mnemonic(t, C.rhyme - 0.1, '桌子要常收拾，要紧的东西放手边');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
