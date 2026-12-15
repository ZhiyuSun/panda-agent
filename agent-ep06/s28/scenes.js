// ---------- section 28 · tracing: walk along one task's trace to the step that went wrong ----------
const ST = [[900, '只有一行日志'], [2900, '每一步都记下'], [4900, '一条轨迹'], [6900, '顺着查'], [9000, '标准和隐私']];
const at_ = i => ST[i][0] - 600;
const PATH = () => { const G = C.g; return [[0, at_(0), 0], [G[2] - 0.4, at_(1), 1.8], [G[3] - 0.4, at_(2), 1.8], [G[4] - 0.4, at_(3), 1.8], [G[6] - 0.4, at_(4), 1.8]]; };
function pathAt(t) {
  const K = PATH(); let x = K[0][1], step = 0;
  for (let i = 1; i < K.length; i++) { const [t0, x1, d] = K[i], x0 = K[i - 1][1]; if (t < t0) break; const u = clamp((t - t0) / d); x = lerp(x0, x1, eio(u)); if (u > 0 && u < 1) step = (t - t0) * 15 + 0.01; }
  return { x, step };
}
function post(x, name) {
  fs(RR(x - 8, 640, 16, 242, 4), P.fill, 4);
  ctx.save(); ctx.translate(x, 600); ctx.rotate(-0.02); shadowRect(-120, -40, 240, 80, 8); fs(RR(-120, -40, 240, 80, 8), P.fill, 4.5); txt(name, 0, 11, 28, { w: 900, align: 'center' }); ctx.restore();
}
// the trace rows used at stations 2 and 3: [depth, name, start, len, kind]
const ROWS = [[0, '退票任务', 0, 1, 'root'], [1, '模型 · 理解请求', 0.02, 0.16, 'm'], [1, '工具 · list_orders', 0.2, 0.1, 'tool'], [1, '子 Agent · 查退票规则', 0.32, 0.3, 'sub'], [2, '工具 · search_policy', 0.35, 0.12, 'tool'], [2, '模型 · 总结规则', 0.5, 0.1, 'm'],
  [1, '模型 · 选出要退的票', 0.64, 0.14, 'm'], [1, '工具 · refund(T2)', 0.8, 0.1, 'tool'], [1, '模型 · 回复用户', 0.92, 0.07, 'm']];
function traceView(x0, y0, w, t, t0, o = {}) {   // label column + timeline bars (a waterfall)
  const LX = 400, TW = w - LX;
  if (t > t0) { ctx.save(); ctx.globalAlpha *= o.dim ?? 1; ctx.strokeStyle = P.lgrey; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + LX, y0 - 30); ctx.lineTo(x0 + LX, y0 + ROWS.length * 54 - 20); ctx.stroke(); ctx.restore(); }
  ROWS.forEach(([d, name, s, len, kind], i) => { const tt = t0 + i * (o.gap ?? 0.25); if (t < tt) return; const y = y0 + i * 54;
    ctx.save(); ctx.globalAlpha *= eo(prog(t, tt, .3)) * (o.dim ?? 1);
    const err = o.err && (i === 6 || i === 7) && t > o.err;
    txt((d === 2 ? '　└ ' : d === 1 ? '' : '') + name, x0 + d * 26, y + 8, 22, { w: 700, col: err ? P.red : kind === 'root' ? P.ink : P.soft });
    const col = err ? P.red : kind === 'tool' ? '#e8b33c' : kind === 'root' ? P.ink : kind === 'sub' ? '#9b7fc4' : '#7aa7c7';
    fs(RR(x0 + LX + 10 + s * (TW - 20), y - 14, Math.max(12, len * (TW - 20)), 28, 6), col, 0);
    ctx.restore(); });
}
function sceneTrace(t) {
  const G = C.g, me = pathAt(t), fade = 1 - prog(t, G[8] - 0.4, .4);
  ctx.save(); ctx.globalAlpha *= fade; ctx.translate(-me.x, 0);
  // --- 0: one line of log; a plane with only its landing time
  const W0 = ST[0][0];
  withPop(t, C.one - 0.3, W0 + 300, 300, () => { fs(RR(W0 + 20, 200, 560, 200, 14), P.code.bg, 3); txt('agent.log', W0 + 44, 238, 22, { f: 'JB', w: 500, col: P.code.dim }); txt('[12:03] ✓ 任务完成', W0 + 50, 320, 34, { f: 'JB', w: 700, col: '#9bd08a' }); });
  if (t > C.many - 0.2) withPop(t, C.many - 0.1, W0 + 300, 500, () => { txt('中间其实有：', W0 + 30, 470, 28, { col: P.soft }); txt('模型 × 5    工具 × 4', W0 + 30, 530, 32, { w: 900 }); if (t > C.last) txt('都没记', W0 + 420, 530, 30, { f: 'ZK', w: 400, col: P.red }); });
  if (t > C.plane - 0.3) { const k = eo(prog(t, C.plane - 0.2, 1.2)); withPop(t, C.plane - 0.2, W0 + 950, 330, () => { plane(lerp(W0 + 750, W0 + 1000, k), lerp(260, 360, k), 1, 0.12);
    ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = P.lgrey; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W0 + 640, 230); ctx.quadraticCurveTo(W0 + 800, 220, lerp(W0 + 750, W0 + 1000, k) - 90, lerp(260, 360, k)); ctx.stroke(); ctx.restore();
    if (t > C.land - 0.1) { fs(RR(W0 + 860, 440, 300, 70, 10), P.fill, 4); txt('降落 18:05', W0 + 1010, 486, 32, { f: 'JB', w: 700, align: 'center' }); txt('只剩这一条', W0 + 1010, 550, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); } }); }
  // --- 1: record every step
  const W1 = ST[1][0];
  withPop(t, C.tr - 0.2, W1 + 560, 190, () => pillTxt('追踪：每一步都记下来', W1 + 560, 196, P.red, 36));
  [[C.e1, '发给模型什么', '「用户：帮我退掉周五那张票 …」'], [C.e2, '模型回了什么', '「调用 list_orders」'], [C.e3, '用了哪个工具', 'refund'], [C.e4, '参数和结果', 'order=T2 → 成功'], [C.e5, '花了多长时间', '1.2 s'], [C.e6, '用了多少 token', '613']].forEach(([t0, k, v], i) => {
    if (t > t0 - 0.2) withPop(t, t0 - 0.1, W1 + 500, 290 + i * 76, () => { const y = 300 + i * 76; fs(RR(W1 + 60, y - 32, 1000, 60, 10), i % 2 ? P.fill : '#fffaf0', 3); txt(k, W1 + 90, y + 8, 26, { w: 900 }); txt(v, W1 + 420, y + 8, 26, { f: FJ, w: 500, col: P.soft }); }); });
  // --- 2: the trace as a tree
  const W2 = ST[2][0];
  if (t > C.chain - 0.3) { withPop(t, C.chain - 0.2, W2 + 560, 190, () => txt(t > C.trace - 0.1 ? '一条轨迹 = 一次任务' : '按顺序串起来', W2 + 560, 200, 40, { w: 900, align: 'center' }));
    traceView(W2 + 40, 300, 1100, t, C.chain, { gap: 0.3 });
    if (t > C.sub) redLoop(W2 + 200, 300 + 4 * 54, 200, 95, eo(prog(t, C.sub, .5)));
    if (t > C.under) withPop(t, C.under, W2 + 600, 770, () => txt('子 Agent 和它的每一步，挂在主任务下面', W2 + 600, 790, 26, { f: 'ZK', w: 400, align: 'center', col: P.red })); }
  // --- 3: follow it to the bad step
  const W3 = ST[3][0];
  if (t > G[4] - 0.4) { withPop(t, C.follow - 0.2, W3 + 560, 190, () => txt('顺着轨迹往下看', W3 + 560, 200, 40, { w: 900, align: 'center' }));
    const dim = 1 - 0.65 * prog(t, C.src - 0.3, .4);
    traceView(W3 + 40, 300, 1100, t, G[4] - 0.3, { gap: 0.05, err: C.where, dim });
    const k = eo(prog(t, C.follow, C.where - C.follow)); if (dim > 0.5) magnifier(W3 + 920, lerp(300, 300 + 6 * 54, k), 1, -0.6);
    if (t > C.where && dim > 0.5) withPop(t, C.where + 0.2, W3 + 560, 250, () => txt('选票这一步错了：退成了周日那张', W3 + 560, 258, 28, { w: 900, align: 'center', col: P.red }));
    [[C.w1, '检索没搜到'], [C.w2, '工具报了错'], [C.w3, '模型理解错了']].forEach(([t0, s], i) => { if (t > t0 - 0.1 && t < C.src - 0.3) withPop(t, t0, W3 + 300 + i * 280, 830, () => chip(W3 + 300 + i * 280, 830, s, i === 2 ? P.red : P.grey)); });
    if (t > C.src - 0.3) withPop(t, C.src - 0.2, W3 + 700, 450, () => { examCard(W3 + 560, 330, 340, [['输入', '退周五那张'], ['判分', '查订单状态']], { title: '新评测题', lh: 62, size: 24, head: P.red });
      if (t > C.turn) txt('失败的轨迹 → 一道评测题', W3 + 730, 620, 28, { w: 900, align: 'center', col: P.red }); }); }
  // --- 4: standards and privacy
  const W4 = ST[4][0];
  if (t > C.std - 0.3) { withPop(t, C.std - 0.2, W4 + 360, 200, () => pillTxt('通用标准', W4 + 360, 206, P.ink, 34));
    withPop(t, C.otel - 0.1, W4 + 360, 320, () => { fs(RR(W4 + 110, 280, 500, 80, 16), '#eef1f7', 4, '#4b5fa0'); txt('OpenTelemetry', W4 + 360, 334, 38, { f: 'JB', w: 700, align: 'center', col: '#4b5fa0' }); });
    if (t > C.same - 0.2) [0, 1, 2].forEach(i => withPop(t, C.same - 0.1 + i * 0.25, W4 + 160 + i * 200, 480, () => { const x = W4 + 80 + i * 200; fs(RR(x, 420, 170, 130, 10), P.fill, 3.5); fs(RR(x, 420, 170, 26, [10, 10, 0, 0]), P.lgrey, 0);
      [0.9, 0.5, 0.35, 0.6].forEach((w, j) => { ctx.fillStyle = j === 0 ? '#7aa7c7' : j % 2 ? '#e8b33c' : '#7aa7c7'; ctx.fillRect(x + 14 + (j ? 20 : 0), 462 + j * 20, (140 - (j ? 20 : 0)) * w, 12); });
      txt(['工具 A', '工具 B', '工具 C'][i], x + 85, 590, 22, { align: 'center', col: P.soft }); }));
    if (t > C.noself - 0.1) txt('不用从零造', W4 + 360, 650, 28, { f: 'ZK', w: 400, align: 'center', col: '#2f6b3b' }); }
  if (t > C.priv - 0.3) { withPop(t, C.priv - 0.2, W4 + 1000, 330, () => { fs(RR(W4 + 760, 260, 480, 150, 14), P.fill, 4); txt('用户：张三', W4 + 790, 315, 28, {});
      const m = t > C.mask; txt(m ? '电话：138****5678' : '电话：13812345678', W4 + 790, 375, 28, { f: FJ, w: 700, col: m ? '#2f6b3b' : P.red }); if (m) txt('脱敏 ✓', W4 + 1140, 375, 24, { w: 900, col: '#2f6b3b' }); });
    if (t > C.who - 0.2) withPop(t, C.who - 0.1, W4 + 860, 520, () => { lockIcon(W4 + 860, 510, 1); txt('谁能看', W4 + 860, 600, 28, { w: 900, align: 'center' }); });
    if (t > C.keep - 0.2) withPop(t, C.keep - 0.1, W4 + 1110, 520, () => { clock(W4 + 1110, 505, 40, 3); txt('存多久', W4 + 1110, 600, 28, { w: 900, align: 'center' }); }); }
  ctx.restore();
  if (t > G[8] - 0.3) mnemonic(t, C.rhyme - 0.1, '每一步都留痕，出了事顺着查');
  const walking = me.step > 0;
  host(t, { step: me.step, armR: walking ? POSE.hang : poseAt([[0, POSE.raise], [C.one, POSE.point], [C.plane, POSE.point], [C.tr, POSE.raise], [C.e1, POSE.point], [C.follow, POSE.point], [C.std, POSE.raise], [C.priv, POSE.point], [G[8] - 0.2, POSE.raise]], t),
    armL: walking ? POSE.hang : poseAt([[0, POSE.hip], [C.e1, POSE.hip]], t), eyes: t > C.one + 0.3 && t < C.many ? 'flat' : t > G[8] && !speaking(t) ? 'happy' : 'open',
    held: t > C.follow - 0.2 && t < C.src - 0.2 && !walking ? null : null });
}
