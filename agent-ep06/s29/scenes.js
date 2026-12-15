// ---------- section 29 · fast, cheap, good ----------
function sceneTri(t) {
  const G = C.g;
  withPop(t, C.boss - 0.2, 800, 400, () => person(780, 420, '老板', {}));
  if (t > C.cheap - 0.3) withPop(t, C.cheap - 0.2, 900, 260, () => bubble(980, 260, '能换个便宜点的模型吗？', C.cheap - 0.2, t, 32));
  if (t > C.three - 0.3) withPop(t, C.three - 0.2, 1400, 520, () => { tri3(1400, 540, 200, ['好', '快', '便宜'], [t > C.good, t > C.fast, t > C.price]);
    if (t > C.hard - 0.1) withPop(t, C.hard, 1400, 820, () => txt('很难三样全占', 1400, 830, 34, { w: 900, align: 'center', col: P.red })); });
  host(t, { armR: poseAt([[0, POSE.hang], [C.boss, POSE.point], [C.three, POSE.raise], [C.good, POSE.point], [C.hard, POSE.shrug]], t), armL: poseAt([[0, POSE.hang], [C.three, POSE.hip], [C.hard, POSE.shrug]], t), eyes: t > C.hard + 0.3 && t < G[2] ? 'flat' : 'open' });
}
function waitBar(x, y, s, k = 1) {   // one round: wait | write | tool
  const segs = [[110, '#cfc8bb'], [200, '#7aa7c7'], [130, '#e8b33c']]; let xx = x;
  segs.forEach(([w, c], i) => { const ww = w * s * clamp(k * 3 - i); if (ww > 0) fs(RR(xx, y - 22, ww, 44, 6), c, 2.5); xx += w * s; });
  return xx;
}
function sceneWait(t) {
  const G = C.g, out = 1 - prog(t, C.rounds - 0.4, .3);
  withPop(t, C.sf - 0.2, 1200, 200, () => pillTxt('先说快', 1200, 206, P.red, 40));
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    if (t > C.wait - 0.2) withPop(t, C.wait - 0.1, 1200, 330, () => txt('用户等的时间 = ', 1200, 340, 36, { w: 900, align: 'center' }));
    const L = [[C.w1, '模型开口前的等待', 640, 220, '#cfc8bb'], [C.w2, '一个字一个字往外写', 880, 400, '#7aa7c7'], [C.w3, '调用工具', 1300, 260, '#e8b33c']];
    L.forEach(([t0, s, x, w, c]) => { if (t > t0 - 0.2) withPop(t, t0 - 0.1, x + w / 2, 480, () => { fs(RR(x, 450, w - 10, 70, 8), c, 3); txt(s, x + w / 2 - 5, 590, 26, { w: 900, align: 'center' }); }); });
    ctx.restore(); }
  if (t > C.rounds - 0.3) {
    withPop(t, C.rounds - 0.2, 1200, 330, () => txt('Agent 要跑好几轮', 1200, 340, 36, { w: 900, align: 'center' }));
    let x = 620; for (let r = 0; r < 3; r++) { const t0 = C.each + r * 0.6; if (t < t0) break; txt(`第 ${r + 1} 轮`, x + 110, 430, 22, { align: 'center', col: P.soft }); x = waitBar(x, 480, 0.85, prog(t, t0, .6)) + 8; }
    if (t > C.slower - 0.1) withPop(t, C.slower, 1200, 600, () => { arrow([[620, 570], [1000, 570], [1400, 570], [1800, 570]], 1, P.red, 5); txt('轮数越多，就越慢', 1200, 640, 32, { w: 900, align: 'center', col: P.red }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.wait, POSE.point], [C.slower, POSE.cheeks]], t), armL: poseAt([[0, POSE.hip], [C.slower, POSE.cheeks]], t), eyes: t > C.slower ? 'big' : 'open', mouth: t > C.slower + 0.3 ? 'o' : 'smile' });
}
function sceneFaster(t) {
  const G = C.g;
  withPop(t, C.tips - 0.2, 1200, 200, () => txt('让它快一点', 1200, 210, 46, { w: 900, align: 'center' }));
  const card = (x, title, fn) => { shadowRect(x - 180, 290, 360, 420, 14); fs(RR(x - 180, 290, 360, 420, 14), P.fill, 4); txt(title, x, 350, 30, { w: 900, align: 'center' }); fn(); };
  if (t > C.t1 - 0.2) withPop(t, C.t1 - 0.1, 760, 500, () => card(760, '边生成边显示', () => { const s = '您好，周五的票已退…', n = Math.min(s.length, Math.floor((t - C.t1) * 6)); fs(RR(610, 420, 300, 140, 12), '#f3efe6', 0); txt(s.slice(0, n), 625, 480, 24, {}); txt('不用等全写完', 760, 640, 24, { col: '#2f6b3b', align: 'center' }); }));
  if (t > C.t2 - 0.2) withPop(t, C.t2 - 0.1, 1200, 500, () => card(1200, '工具同时调用', () => { txt('一个一个', 1060, 440, 20, { col: P.soft }); [0, 1, 2].forEach(i => fs(RR(1060 + i * 90, 455, 84, 22, 5), '#e8b33c', 2));
    txt('同时', 1060, 530, 20, { col: P.soft }); [0, 1, 2].forEach(i => fs(RR(1060, 545 + i * 28, 84, 22, 5), '#e8b33c', 2)); txt('省下等待', 1200, 670, 24, { col: '#2f6b3b', align: 'center' }); }));
  if (t > C.t3 - 0.2) withPop(t, C.t3 - 0.1, 1640, 500, () => card(1640, '提示缓存', () => { fs(RR(1510, 430, 260, 60, 8), '#e7eef5', 3); txt('说明书 + 工具（缓存）', 1640, 468, 22, { align: 'center' }); fs(RR(1510, 500, 120, 50, 8), P.fill, 3); txt('新消息', 1570, 533, 20, { align: 'center' }); txt('第 3 集讲过', 1640, 620, 22, { col: P.red, align: 'center' }); txt('每轮更快开始', 1640, 670, 24, { col: '#2f6b3b', align: 'center' }); }));
  host(t, { armR: poseAt([[0, POSE.raise], [C.t1, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneChoose(t) {
  const G = C.g, out = 1 - prog(t, C.noev - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.pick - 0.2, 1200, 200, () => txt('同一套评测题，跑分', 1200, 210, 44, { w: 900, align: 'center' }));
    txt('分数', 1180, 300, 24, { col: P.soft, align: 'center' }); txt('每次成本', 1640, 300, 24, { col: P.soft, align: 'center' });
    const rows = [[C.best, '全用大模型', 0.95, '￥30', ''], [C.swap, '全换小模型', 0.68, '￥3', 'no'], [C.mix, '简单步骤用小模型', 0.95, '￥16.5', 'yes']];
    rows.forEach(([t0, n, sc, c, v], i) => { if (t < t0 - 0.2) return; const y = 390 + i * 130; withPop(t, t0 - 0.1, 1200, y, () => {
      scoreBar(1000, y, 360, sc * eo(prog(t, t0 + 0.3, .8)), n, { col: sc < 0.8 ? P.red : '#3f8f4e' }); txt(c, 1640, y + 10, 32, { f: 'JB', w: 700, align: 'center' });
      if (v === 'no' && t > C.little) txt('掉太多，不换 ✗', 1180, y + 64, 24, { w: 900, align: 'center', col: P.red });
      if (v === 'yes' && t > C.hard2) txt('分类、摘要 → 小模型；难的决定 → 大模型', 1180, y + 64, 24, { w: 900, align: 'center', col: '#2f6b3b' }); }); });
    if (t > C.little - 0.2 && t < C.mix) withPop(t, C.little - 0.1, 1200, 790, () => txt('规则：分数掉得不多，就可以换', 1200, 800, 28, { f: 'ZK', w: 400, align: 'center', col: P.soft }));
    ctx.restore(); }
  if (t > C.noev - 0.3) {
    withPop(t, C.noev - 0.2, 860, 450, () => { fs(RR(640, 330, 440, 260, 16), '#f3efe6', 4, P.grey); txt('没有评测集', 860, 390, 34, { w: 900, align: 'center', col: P.grey }); txt('凭感觉：应该……差不多？', 860, 470, 26, { align: 'center', col: P.grey }); txt('?', 860, 560, 60, { w: 900, align: 'center', col: P.grey }); });
    if (t > C.hasev - 0.2) withPop(t, C.hasev - 0.1, 1460, 450, () => { fs(RR(1220, 330, 480, 260, 16), '#eef6ea', 4, '#2f6b3b'); txt('有了评测集', 1460, 390, 34, { w: 900, align: 'center', col: '#2f6b3b' });
      paperStack(1360, 500, 4, null); txt('跑一遍', 1560, 470, 30, { w: 900, align: 'center' }); txt('就知道 ✓', 1560, 530, 30, { w: 900, align: 'center', col: '#2f6b3b' }); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.best, POSE.point], [C.noev - 0.3, POSE.shrug], [C.hasev, POSE.point]], t), armL: poseAt([[0, POSE.hip], [C.noev - 0.3, POSE.shrug], [C.hasev, POSE.hip]], t),
    eyes: t > C.noev - 0.2 && t < C.hasev ? 'flat' : t > C.once + 0.5 && !speaking(t) ? 'happy' : 'open' });
}
function sceneRhyme29(t) {
  mnemonic(t, C.rhyme - 0.1, '先求好，再求省，换不换，跑分说了算');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
