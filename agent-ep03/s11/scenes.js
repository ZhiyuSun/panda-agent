// ---------- section 11 · the context window: the model's workbench ----------
function sceneNoMem(t) {
  const G = C.g;
  withPop(t, 0.2, 1500, 430, () => llm(1500, 430, t, { think: t > C.r19 }));
  withPop(t, C.nomem - 0.1, 1500, 250, () => { fs(RR(1330, 200, 340, 64, 32), P.red, 0); txt('自己没有记忆', 1500, 244, 32, { align: 'center', col: P.fill }); });
  // twenty rounds of chat; the first nineteen are gone for the model
  if (t > C.r20 - 0.3) {
    const rows = ['第 1 轮', '第 2 轮', '第 3 轮', '……', '第 19 轮'], gone = prog(t, C.r19 + 0.2, .8);
    rows.forEach((s, i) => withPop(t, C.r20 - 0.3 + i * 0.08, 820, 210 + i * 92, () => {
      ctx.save(); ctx.globalAlpha *= lerp(1, 0.28, gone); if (gone > 0.5) ctx.setLineDash([10, 8]);
      fs(RR(660, 176 + i * 92, 320, 66, 33), P.fill, 3.5, gone > 0.5 ? P.grey : P.ink); txt(s, 820, 220 + i * 92, 28, { align: 'center', col: gone > 0.5 ? P.grey : P.ink }); ctx.restore(); }));
    withPop(t, C.r20, 820, 690, () => { fs(RR(660, 656, 320, 66, 33), '#fbe2dd', 4, P.red); txt('第 20 轮', 820, 700, 28, { align: 'center', col: P.red }); });
    arrow([[990, 690], [1120, 660], [1230, 600], [1330, 520]], eo(prog(t, C.r20 + 0.3, .5)), P.ink, 5);
  }
  if (t > C.r19 + 0.4) withPop(t, C.r19 + 0.4, 1560, 640, () => bubble(1580, 660, '前十九轮？', C.r19 + 0.4, t, 34, P.soft));
  host(t, { armR: poseAt([[0, POSE.hang], [0.3, POSE.point], [C.r19, POSE.scratch]], t), armL: poseAt([[0, POSE.hang], [C.r19, POSE.shrug]], t),
    eyes: t > C.r19 + 0.3 ? 'up' : 'open', brows: t > C.r19 + 0.3 ? -1 : 0 });
}
function stackCard(x, y, n, o = {}) {   // the whole conversation, as one growing sheet; (x, y) = top-left
  const h = 50 + n * 30; shadowRect(x, y, 260, h, 8); fs(RR(x, y, 260, h, 8), P.fill, 3.5, o.col || P.ink);
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? '#f6d2cb' : '#d9d3c7'; ctx.fillRect(x + (i % 2 ? 60 : 24), y + 28 + i * 30, 170, 14); }
  return h;
}
function sceneResend(t) {
  const G = C.g;
  withPop(t, G[2] - 0.2, 720, 200, () => { fs(RR(600, 150, 240, 96, 14), P.code.bg, 3); txt('你的代码', 720, 210, 34, { align: 'center', col: P.fill }); });
  withPop(t, G[2], 1600, 430, () => llm(1600, 430, t, { think: true }));
  // three rounds: the sheet grows, and every round the whole sheet is sent again
  const R = [C.every - 0.2, C.all + 0.2, C.resend + 0.3], r = R.filter(x => t > x).length;
  if (r > 0) {
    const n = 2 * r - 1; withPop(t, R[0], 790, 400, () => { stackCard(600, 330, n); });
    txt(`第 ${r} 轮`, 720, 300, 30, { align: 'center', col: P.red });
    R.forEach((t0, i) => { const u = prog(t, t0 + 0.25, 0.9); if (u <= 0 || u >= 1) return;
      ctx.save(); ctx.globalAlpha *= Math.min(1, (1 - u) * 4); const x = lerp(620, 1300, eio(u)); stackCard(x, 330 - 40 * Math.sin(Math.PI * u), 2 * i + 1, { col: P.red }); ctx.restore(); });
    if (t > C.resend) withPop(t, C.resend, 1100, 640, () => label('整段，每轮都重新发一遍', 1100, 660, 34, P.red, 'center'));
  }
  if (t > C.ctxw - 0.1) withPop(t, C.ctxw - 0.1, 600, 500, () => { const h = 50 + 5 * 30; ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(580, 330); ctx.lineTo(560, 330); ctx.lineTo(560, 330 + h); ctx.lineTo(580, 330 + h); ctx.stroke();
    fs(RR(870, 380, 170, 70, 35), P.red, 0); txt('上下文', 955, 427, 34, { align: 'center', col: P.fill }); });
  host(t, { armR: poseAt([[0, POSE.point], [C.resend, POSE.raise], [C.ctxw - 0.2, POSE.point]], t), armL: poseAt([[0, POSE.hang]], t) });
}
const TOK = '只坐靠窗'.split('');
function sceneDesk(t) {
  const G = C.g, demo = clamp(1 - prog(t, C.tool - 0.5, .4));
  withPop(t, G[4], 1560, 330, () => llm(1560, 330, t, { s: 0.85 }));
  desk(620, 640, 1200, { label: '模型的工作台' });
  // what's on the desk is all the model can see this round
  const base = [['用户：订机票', 200], ['助手：好的', 180], ['工具结果', 170]];
  let x = 650; base.forEach(([s, w], i) => { withPop(t, G[4] + 0.2 + i * 0.15, x + w / 2, 590, () => mcard(x, 640, w, 100, s, { size: 24 })); x += w + 16; });
  if (t > C.see - 0.1 && t < C.limit) { const k = eo(prog(t, C.see, .5)); ctx.save(); ctx.setLineDash([10, 9]); [760, 960, 1150].forEach(cx => arrow([[1480, 420], [lerp(1480, cx, 0.4), 470], [lerp(1480, cx, 0.7), 510], [cx, 530]], k, P.grey, 3.5)); ctx.restore();
    withPop(t, C.see + 0.3, 1220, 470, () => label('桌上有的，它才看得到', 900, 470, 32, P.red, 'center')); }
  // the desk has a size: the context window
  if (t > C.limit - 0.1) { const k = eo(prog(t, C.limit, .6)); ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(620, 720); ctx.lineTo(lerp(620, 1820, k), 720); ctx.stroke(); [620, 1820].forEach(xx => { ctx.beginPath(); ctx.moveTo(xx, 700); ctx.lineTo(xx, 740); ctx.stroke(); }); ctx.restore();
    if (t > C.win - 0.1) withPop(t, C.win, 1220, 760, () => { fs(RR(1050, 732, 340, 60, 30), P.red, 0); txt('上下文窗口', 1220, 774, 32, { align: 'center', col: P.fill }); }); }
  // tokens
  if (demo > 0 && t > C.words - 0.2) { ctx.save(); ctx.globalAlpha *= demo;
    withPop(t, C.words - 0.1, 820, 260, () => { txt('字数', 700, 260, 34, { col: P.grey }); ctx.strokeStyle = P.red; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(690, 250); ctx.lineTo(780, 250); ctx.stroke(); });
    if (t > C.tok - 0.1) withPop(t, C.tok, 900, 260, () => txt('按 token 算', 810, 262, 40, { w: 900, col: P.red }));
    if (t > C.han - 0.2) { TOK.forEach((c, i) => withPop(t, C.han - 0.1 + i * 0.12, 700 + i * 84, 370, () => { fs(RR(664 + i * 84, 332, 72, 72, 12), i % 2 ? '#fbe2dd' : '#e7eef5', 3.5); txt(c, 700 + i * 84, 382, 36, { align: 'center' }); }));
      withPop(t, C.han + 0.6, 1130, 370, () => txt('≈ 4 个 token', 1020, 382, 34, { f: FJ, w: 900 })); }
    if (t > C.diff - 0.1) withPop(t, C.diff, 900, 470, () => txt('不同模型，算法不太一样', 664, 480, 28, { col: P.soft }));
    ctx.restore(); }
  // tool results, web pages, files: the desk fills up fast
  const drops = [[C.tool, 1260, 230, 200, '工具结果'], [C.web, 1500, 210, 190, '网页'], [C.file, 1700, 200, 180, '文件'], [C.full - 0.4, 1060, 190, 170, '日志'], [C.full - 0.15, 1350, 180, 150, '网页'], [C.full + 0.1, 1860, 170, 140, '文件']];
  drops.forEach(([t0, dx, w, h, s], i) => { if (t < t0 - 0.1) return; const u = eo(prog(t, t0 - 0.1, .4)); ctx.save(); ctx.translate(0, lerp(-500, 0, u));
    mcard(dx - w / 2, 640, w, h, s, { size: 30, rot: i === 5 ? 0.35 : (i % 2 ? 0.04 : -0.03), bar: P.red }); ctx.restore(); });
  if (t > C.full) stamp('满了', 1200, 420, C.full, t, -0.08);
  const dizzy = t > C.full - 0.2;
  host(t, { armR: poseAt([[0, POSE.point], [C.limit - 0.2, POSE.raise], [C.tok - 0.2, POSE.point], [C.tool - 0.3, POSE.point], [C.full - 0.3, POSE.cheeks]], t),
    armL: poseAt([[0, POSE.hang], [C.limit - 0.2, POSE.hip], [C.tok - 0.2, POSE.hang], [C.full - 0.3, POSE.cheeks]], t),
    eyes: dizzy ? 'swirl' : 'open', mouth: dizzy ? 'o' : 'smile', tilt: dizzy ? 0.06 * Math.sin(t * 5) : 0.02 * Math.sin(t * 1.3) });
}
function sceneRhyme11(t) {
  mnemonic(t, C.rhyme - 0.1, '模型不记事，记事的是上下文');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
