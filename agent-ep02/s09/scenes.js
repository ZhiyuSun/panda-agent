// ---------- section 4 · who decides on risky actions ----------
function sceneAsk(t) {
  withPop(t, C.pay - 0.1, 900, 400, () => llm(900, 400, t, { write: t < C.amt + 0.8 }));
  if (t > C.amt - 0.2) withPop(t, C.amt - 0.2, 1400, 400, () => slipNote(1400, 400, 380, 150, -0.03, [['pay', 30, { f: 'JB', w: 500 }], ['￥2,380 · 出差费用', 32, { f: FJ, w: 900, col: P.red }]]));
  if (t > C.self_ - 0.1) withPop(t, C.self_, 1150, 640, () => txt('让它自己直接付？', 1150, 660, 60, { w: 900, align: 'center' }));
  host(t, { armR: poseAt([[0, POSE.hang], [C.pay, POSE.point], [C.self_ - 0.2, POSE.think]], t), armL: poseAt([[0, POSE.hang]], t), eyes: t > C.self_ ? 'up' : 'open', brows: t > C.self_ ? -1 : 0 });
  if (t > C.self_) qmarks(t, C.self_, 99);
}
function sceneTiers(t) {
  const G = C.g;
  withPop(t, C.tier - 0.1, 1180, 200, () => txt('给工具分级', 1180, 210, 56, { w: 900, align: 'center' }));
  // read-only lane
  if (t > C.ro - 0.2) { withPop(t, C.ro - 0.2, 720, 360, () => { label('只读', 640, 340, 34, '#3f8f4e'); });
    [['查航班', 0], ['查酒店', 0.25]].forEach(([s, d], i) => { const u = eio(prog(t, C.pass_ - 0.2 + d, 1.4)); chip(lerp(860, 1760 - i * 150, u), 360, s, '#3f8f4e'); });
    withPop(t, C.pass_, 1300, 300, () => { fs(E(1300, 300, 18, 18), '#4caf62', 3); label('直接放行', 1340, 312, 30, '#3f8f4e'); }); }
  // irreversible lane: stops at the gate
  if (t > C.irr - 0.3) { withPop(t, C.irr - 0.3, 720, 560, () => label('收不回来', 640, 540, 34, P.red));
    [['付款', 0], ['发邮件', 0.15], ['删文件', 0.3]].forEach(([s, d], i) => { const u = eio(prog(t, C.irr + d, 0.9)); chip(lerp(700, 1050 - i * 150, u), 560, s, P.red); });
    ctx.fillStyle = P.ink; ctx.fillRect(1130, 470, 10, 190); fs(RR(1110, 450, 50, 40, 6), P.fill, 4); }
  if (t > C.sure - 0.2 && t < G[5] - 0.1) dialog(1480, 580, 460, '出差助手想要付款', '确定付款 ￥2,380？', C.sure - 0.2, t, t > C.sure + 1.2 ? 'ok' : null);
  // the budget cap
  if (t > G[5] - 0.1) {
    withPop(t, C.budget - 0.1, 1480, 560, () => { ctx.fillStyle = P.red; ctx.fillRect(1460, 470, 14, 260); fs(RR(1300, 440, 340, 60, 30), P.red, 0); txt('预算上限 ￥3,000', 1470, 482, 30, { align: 'center', col: P.fill }); });
    const u = prog(t, C.block - 0.6, .9), bx = u < 0.6 ? lerp(1180, 1380, eio(u / 0.6)) : lerp(1380, 1250, eo((u - 0.6) / 0.4));
    if (t > C.k3) withPop(t, C.k3, 1180, 640, () => slipNote(bx, 640, 220, 110, 0.04, [['账单', 26, { f: 'ZK', w: 400 }], ['￥3,500', 34, { f: FJ, w: 900, col: P.red }]]));
    stamp('超预算 · 拦下', 1440, 760, C.block + 0.1, t, -0.08);
  }
  const guard = t > C.stop - 0.3 && t < G[5] - 0.1;
  host(t, { armR: poseAt([[0, POSE.hang], [C.tier, POSE.raise], [C.ro - 0.2, POSE.point], [C.stop - 0.3, POSE.raise], [G[5] - 0.1, POSE.point], [C.block, POSE.raise]], t),
    armL: poseAt([[0, POSE.hang], [C.stop - 0.3, POSE.hip], [C.block, POSE.hip]], t), brows: guard ? 1 : 0, mouth: guard ? 'smirk' : 'smile',
    held: guard ? (ax, ay) => placard(ax - 6, ay + 6, '需确认', 0.05 * Math.sin(t * 6)) : null });
}
function sceneWhere(t) {
  const G = C.g;
  withPop(t, C.prompt - 0.2, 860, 400, () => { paperCard(640, 280, 440, 220, -0.03); txt('提示词', 40, 60, 30, { f: 'ZK', w: 400, col: P.soft }); txt('请不要乱花钱，', 40, 120, 36); txt('拜托了 🙏', 40, 176, 36); endCard(); });
  if (t > C.self2) { ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 9; ctx.lineCap = 'round'; const k = eo(prog(t, C.self2, .4)); ctx.beginPath(); ctx.moveTo(640, 290); ctx.lineTo(640 + 440 * k, 290 + 220 * k); ctx.stroke(); ctx.restore(); }
  withPop(t, C.code - 0.2, 1460, 400, () => { fs(RR(1180, 300, 560, 200, 14), P.code.bg, 3); ctx.save(); ctx.font = '500 28px JB'; [[['kw', 'if '], ['txt', 'tool '], ['kw', 'in '], ['fn', 'DANGEROUS'], ['txt', ':']], [['txt', '    '], ['fn', 'ask_user'], ['txt', '()']], [['kw', 'if '], ['txt', 'amount > '], ['fn', 'BUDGET'], ['txt', ': block']]].forEach((row, i) => {
    let x = 1210; for (const [c, s] of row) { ctx.fillStyle = P.code[c]; ctx.fillText(s, x, 360 + i * 48); x += ctx.measureText(s).width; } }); ctx.restore(); label('写在代码里 ✓', 1460, 550, 34, '#3f8f4e', 'center'); });
  if (t > C.wrong - 0.2) withPop(t, C.wrong - 0.2, 1100, 700, () => { llm(1000, 700, t, { s: 0.5 }); bubble(1180, 670, '理解错', C.wrong, t, 30, P.red); bubble(1400, 690, '被人骗', C.fooled, t, 30, P.red); });
  host(t, { armR: poseAt([[0, POSE.hang], [G[6], POSE.point], [C.self2, POSE.shrug], [C.code + 0.5, POSE.point], [C.wrong, POSE.cheeks]], t), armL: poseAt([[0, POSE.hang], [C.self2, POSE.shrug], [C.code + 0.5, POSE.hang], [C.wrong, POSE.cheeks]], t) });
}
function sceneRhyme4(t) { mnemonic(t, C.rhyme - 0.1, '看的随便看，动的要确认，花钱有上限');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' }); }
