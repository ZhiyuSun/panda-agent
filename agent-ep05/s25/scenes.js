// ---------- section 25 · long tasks: a timeline from afternoon to the next morning ----------
const ST = [[900, '下午 3:00', 15], [2900, '后台', 16], [4900, '夜里 2:00', 2], [7050, '第二天 9:00', 9], [9050, '更省的做法', 10]];
const at_ = i => ST[i][0] - 600;
const PATH = () => { const G = C.g; return [[0, at_(0), 0], [G[3] - 0.4, at_(1), 1.8], [G[5] - 0.4, at_(2), 1.8], [G[7] - 0.4, at_(3), 1.8], [G[9] - 0.4, at_(4), 1.8]]; };
function pathAt(t) {
  const K = PATH(); let x = K[0][1], step = 0;
  for (let i = 1; i < K.length; i++) { const [t0, x1, d] = K[i], x0 = K[i - 1][1]; if (t < t0) break; const u = clamp((t - t0) / d); x = lerp(x0, x1, eio(u)); if (u > 0 && u < 1) step = (t - t0) * 15 + 0.01; }
  return { x, step };
}
function sign(x, name, h) {
  fs(RR(x - 8, 580, 16, 302, 4), P.fill, 4);
  ctx.save(); ctx.translate(x, 540); ctx.rotate(-0.02); shadowRect(-130, -46, 260, 92, 8); fs(RR(-130, -46, 260, 92, 8), P.fill, 4.5); txt(name, 18, 13, 30, { w: 900, align: 'center' }); ctx.restore();
  clock(x - 96, 540, 28, h);
}
function sceneLong(t) {
  const G = C.g, me = pathAt(t), fade = 1 - prog(t, G[11] - 0.4, .4);
  ctx.save(); ctx.globalAlpha *= fade; ctx.translate(-me.x, 0);
  // night sky behind the 2 a.m. stretch
  ctx.fillStyle = 'rgba(40,52,96,0.10)'; ctx.fillRect(ST[2][0] - 300, 120, 1650, 760); for (let i = 0; i < 14; i++) txt('✦', ST[2][0] - 200 + i * 130, 170 + (i * 53) % 120, 22, { col: 'rgba(60,70,120,0.35)' });
  ST.forEach(([x, n, h]) => sign(x, n, h));
  // --- 0: tasks that take a while; don't make the user wait
  const W0 = ST[0][0];
  withPop(t, C.watch - 0.1, W0 + 500, 300, () => { fs(RR(W0 + 300, 230, 420, 120, 14), P.fill, 4); txt('机票 ￥980', W0 + 330, 285, 32, { w: 900 }); txt('降到 ￥800 就买', W0 + 330, 330, 26, { col: P.red }); });
  if (t > C.batch - 0.2) withPop(t, C.batch - 0.1, W0 + 1000, 300, () => { for (let i = 0; i < 6; i++) fs(RR(W0 + 860 + i * 8, 230 - i * 8, 260, 120, 8), '#fffaf0', 2.5); txt('全公司报销', W0 + 1000, 260, 28, { w: 900, align: 'center' }); txt('上个月 · 一大堆', W0 + 1000, 300, 22, { align: 'center', col: P.soft }); });
  if (t > C.nowait - 0.2) withPop(t, C.nowait - 0.1, W0 + 700, 560, () => { browserWin(W0 + 480, 430, 460, 260, '聊天窗口'); txt('思考中……', W0 + 530, 540, 28, { col: P.grey }); spinner(W0 + 760, 600, 18, t);
    person(W0 + 1050, 560, '你', { col: '#f6c9a8' }); txt('干等？', W0 + 1050, 470, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  // --- 1: run it in the background
  const W1 = ST[1][0];
  withPop(t, C.bg - 0.2, W1 + 500, 520, () => { server(W1 + 500, 520, { blink: t, label: '服务器 · 后台任务' }); miniPanda(W1 + 500, 400, 0.22, { armR: POSE.raise, armL: POSE.raise }); });
  if (t > C.free - 0.3) withPop(t, C.free - 0.2, W1 + 950, 560, () => { person(W1 + 950, 520, '你', { col: '#f6c9a8' }); txt('该干嘛干嘛 ☕', W1 + 950, 650, 28, { f: 'ZK', w: 400, align: 'center', col: '#2f6b3b' }); });
  if (t > G[4] - 0.1) withPop(t, G[4], W1 + 750, 240, () => { txt('后台任务的四件事', W1 + 750, 250, 36, { w: 900, align: 'center' }); ['记账', '边界', '通知', '查进度 · 取消'].forEach((s, i) => chip(W1 + 470 + i * 190 + (i === 3 ? 40 : 0), 320, s, P.ink)); });
  // --- 2: 2 a.m.: ledger + restart; limits
  const W2 = ST[2][0], boot = t > C.reboot - 0.1 && t < C.reboot + 0.5;
  withPop(t, G[5], W2 + 450, 520, () => { ctx.save(); if (boot) ctx.globalAlpha *= 0.3 + 0.7 * Math.abs(Math.sin(t * 30)); server(W2 + 450, 520, { blink: t }); ctx.restore(); if (t > C.reboot) txt(t < C.resume ? '重启了…' : '从账本接着跑 ✓', W2 + 450, 750, 26, { f: 'ZK', w: 400, align: 'center', col: t < C.resume ? P.red : '#2f6b3b' }); });
  if (t > C.ledger - 0.2) withPop(t, C.ledger - 0.1, W2 + 820, 420, () => checklist(W2 + 680, 260, 340, [['查价 #1 ￥980', 'done'], ['查价 #2 ￥960', 'done'], ['查价 #3 ￥910', 'done'], ['……', '']], { title: '账本', size: 24, lh: 50 }));
  if (t > C.f2 - 0.2) withPop(t, C.f2 - 0.1, W2 + 1250, 430, () => { fs(RR(W2 + 1100, 300, 300, 230, 12), '#fff3c4', 4); txt('边界', W2 + 1250, 350, 30, { w: 900, align: 'center' });
    if (t > C.tlim - 0.1) txt('最多跑 24 小时', W2 + 1250, 410, 26, { align: 'center' }); if (t > C.mlim - 0.1) txt('最多花 ￥50', W2 + 1250, 460, 26, { align: 'center' }); if (t > C.halt - 0.1) txt('到了就停', W2 + 1250, 505, 24, { align: 'center', col: P.red }); });
  // --- 3: next morning: notifications, progress, cancel
  const W3 = ST[3][0];
  withPop(t, C.f3 - 0.2, W3 + 400, 470, () => phone(W3 + 400, 470, '机票 ￥780\n已买好\n附：行程单', { rot: -0.04 }));
  if (t > C.stuck - 0.2) withPop(t, C.stuck - 0.1, W3 + 720, 470, () => phone(W3 + 720, 470, '报销卡住了\n需要你登录\n报销系统', { rot: 0.04 }));
  if (t > C.f4 - 0.2) withPop(t, C.f4 - 0.1, W3 + 1080, 470, () => { fs(RR(W3 + 950, 380, 260, 70, 35), P.ink, 0); txt('查进度', W3 + 1080, 426, 28, { w: 900, align: 'center', col: P.fill });
    if (t > C.cancel - 0.1) { fs(RR(W3 + 950, 480, 260, 70, 35), P.red, 0); txt('取消', W3 + 1080, 526, 28, { w: 900, align: 'center', col: P.fill }); } });
  // --- 4: cheaper: a plain timer checks the price, wakes the agent only when it's time
  const W4 = ST[4][0], hour = clamp((t - C.cron) / 3.0), k = Math.floor(hour * 6), prices = [980, 960, 910, 880, 820, 780];
  withPop(t, C.cheap - 0.1, W4 + 600, 240, () => pillTxt('不用让模型一直盯着', W4 + 600, 246, P.ink, 32));
  if (t > C.cron - 0.2) withPop(t, C.cron - 0.1, W4 + 450, 520, () => { clock(W4 + 400, 470, 70, 9 + hour * 6); txt('定时程序：每小时查一次', W4 + 400, 600, 26, { align: 'center', col: P.soft });
    txt(`￥${prices[Math.min(k, 5)]}`, W4 + 560, 490, 44, { f: FJ, w: 900, col: k >= 5 ? P.red : P.ink }); });
  if (t > C.wake - 0.2) withPop(t, C.wake - 0.1, W4 + 950, 560, () => { miniPanda(W4 + 950, 700, 0.3, { eyes: 'big', armR: POSE.raise }); txt('叫醒 Agent 去下单', W4 + 950, 760, 26, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  if (t > C.back - 0.1) withPop(t, C.back, W4 + 700, 360, () => label('能写死的就写死（第一节）', W4 + 700, 370, 30, P.red, 'center'));
  ctx.restore();
  if (t > G[11] - 0.3) mnemonic(t, C.rhyme - 0.1, '放后台要记账，有边界，有通知');
  host(t, { dx: 0, step: me.step,
    armR: poseAt([[0, POSE.point], [C.nowait, POSE.shrug], [G[3] - 0.4, POSE.hang], [G[3] + 1.5, POSE.point], [G[5] - 0.4, POSE.hang], [G[5] + 1.5, POSE.point], [G[7] - 0.4, POSE.hang], [G[7] + 1.5, POSE.point],
      [G[9] - 0.4, POSE.hang], [G[9] + 1.5, POSE.point], [C.back, POSE.raise], [C.rhyme - 0.2, POSE.raise]], t),
    armL: poseAt([[0, POSE.hang], [C.nowait, POSE.shrug], [G[3] - 0.4, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t),
    eyes: t > C.reboot - 0.1 && t < C.resume ? 'big' : (t > G[5] - 0.4 && t < G[7] - 0.4 && !speaking(t) ? 'closed' : 'open') });
}
