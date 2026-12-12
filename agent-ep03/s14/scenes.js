// ---------- section 14 · RAG: a long road — chunk & store → retrieve → onto the desk → answer with a source ----------
const ST = [[900, '差旅制度'], [2600, '① 切块入库'], [4400, '② 检索'], [6250, '③ 放上桌']];
const at_ = i => ST[i][0] - 600;
const PATH = () => { const G = C.g; return [[0, at_(0), 0], [G[2] - 0.4, at_(1), 1.6], [G[3] - 0.4, at_(2), 1.6], [G[4] - 0.4, at_(3), 1.5]]; };
function pathAt(t) {
  const K = PATH(); let x = K[0][1], step = 0;
  for (let i = 1; i < K.length; i++) { const [t0, x1, d] = K[i], x0 = K[i - 1][1]; if (t < t0) break; const u = clamp((t - t0) / d); x = lerp(x0, x1, eio(u)); if (u > 0 && u < 1) step = (t - t0) * 15 + 0.01; }
  return { x, step };
}
function sign(x, name) {
  fs(RR(x - 8, 580, 16, 302, 4), P.fill, 4);
  ctx.save(); ctx.translate(x, 540); ctx.rotate(-0.02); shadowRect(-120, -46, 240, 92, 8); fs(RR(-120, -46, 240, 92, 8), P.fill, 4.5); txt(name, 0, 13, 36, { w: 900, align: 'center' }); ctx.restore();
}
const IDX = [['第 3 条', '机票标准', 0.15], ['第 5 条', '住宿 · 一线城市', 0.95], ['第 6 条', '住宿 · 其他城市', 0.6], ['第 7 条', '餐饮补贴', 0.1], ['第 9 条', '报销时限', 0.05]];
function sceneRag(t) {
  const G = C.g, me = pathAt(t), cam = me.x, fade = 1 - prog(t, G[7] - 0.4, .4);
  ctx.save(); ctx.globalAlpha *= fade; ctx.translate(-cam, 0);
  ST.forEach(([x, n]) => sign(x, n));
  // --- 0: a 50-page policy won't fit on the desk; RAG
  const W0 = ST[0][0];
  withPop(t, 0.2, W0 + 330, 520, () => book(W0 + 330, 540, -0.05, '差旅制度', t > C.p50 - 0.2 ? '50 页' : ''));
  if (t > C.stuff - 0.3) { withPop(t, C.stuff - 0.3, W0 + 880, 640, () => { fs(RR(W0 + 760, 600, 240, 130, 12), P.fill, 4, P.red); txt('上下文', W0 + 880, 678, 32, { align: 'center', col: P.red }); });
    arrow([[W0 + 470, 560], [W0 + 580, 580], [W0 + 680, 610], [W0 + 750, 640]], eo(prog(t, C.stuff, .5)), P.ink, 5); }
  stamp('塞不下', W0 + 880, 560, C.stuff + 0.7, t, -0.1);
  if (t > C.rag - 0.2) { withPop(t, C.rag - 0.1, W0 + 880, 300, () => { txt('RAG', W0 + 880, 330, 110, { f: 'JB', w: 500, align: 'center', col: P.red }); txt('Retrieval-Augmented Generation', W0 + 880, 380, 22, { f: 'JB', w: 500, align: 'center', col: P.grey }); });
    [[C.ret, '先检索', W0 + 760], [C.gen, '再生成', W0 + 1010]].forEach(([t0, s, x]) => withPop(t, t0 - 0.1, x, 450, () => { fs(RR(x - 100, 418, 200, 64, 32), P.ink, 0); txt(s, x, 462, 32, { align: 'center', col: P.fill }); }));
    if (t > C.gen) arrow([[W0 + 862, 450], [W0 + 885, 450], [W0 + 895, 450], [W0 + 905, 450]], 1, P.ink, 4); }
  // --- 1: cut into chunks, store them in a searchable library
  const W1 = ST[1][0], cut = eo(prog(t, C.cut, .6)), sto = eio(prog(t, C.store + 0.5, 1.0));
  withPop(t, G[2] - 0.5, W1 + 260, 520, () => book(W1 + 260, 540, -0.05, '差旅制度', '50 页'));
  for (let i = 0; i < 4; i++) { if (cut <= 0 || sto >= 1) continue; const x = lerp(lerp(W1 + 260, W1 + 650, cut), W1 + 1100, sto), y = lerp(lerp(540, 260 + i * 150, cut), 500, sto);
    ctx.save(); ctx.globalAlpha *= 1 - sto * 0.8; ctx.translate(x, y); ctx.scale(1 - 0.6 * sto, 1 - 0.6 * sto); chunk(0, 0, (i % 2 ? 0.03 : -0.03), `第 ${i * 2 + 3} 条`, '', { w: 300, h: 110 }); ctx.restore(); }
  if (t > C.cut - 0.1 && t < C.store + 0.4) withPop(t, C.cut, W1 + 450, 250, () => txt('✂', W1 + 450, 260, 60, { align: 'center', col: P.red }));
  withPop(t, G[2] + 0.3, W1 + 1100, 500, () => cabinet(W1 + 1100, 520, '制度库', t > C.store + 0.6 ? '能搜索' : '', { w: 280, h: 300, n: 3, open: 1, openK: t > C.store - 0.2 && t < C.store + 1.0 ? 1 : 0 }));
  // --- 2: search the library with the question
  const W2 = ST[2][0];
  withPop(t, G[3] + 0.1, W2 + 450, 230, () => { fs(RR(W2 + 180, 190, 560, 74, 37), '#fbe9e5', 3.5, P.red); txt('上海住宿每晚能报多少？', W2 + 460, 238, 32, { align: 'center' }); });
  IDX.forEach(([n, s, sc], i) => { const y = 360 + i * 96, top = t > C.top - 0.1 && i < 3 && i > 0, best = t > C.sh && i === 1;
    withPop(t, G[3] + 0.3 + i * 0.07, W2 + 620, y, () => { fs(RR(W2 + 300, y - 40, 640, 76, 10), best ? '#fbe2dd' : P.fill, best ? 5 : 3.5, top ? P.red : P.ink);
      txt(n, W2 + 330, y + 10, 26, { f: FJ, w: 700, col: P.soft }); txt(s, W2 + 450, y + 10, 30, { col: top ? P.red : P.ink });
      if (t > C.q + 0.4) { const k = eo(prog(t, C.q + 0.4 + i * 0.1, .5)); ctx.fillStyle = top ? P.red : P.lgrey; ctx.fillRect(W2 + 760, y - 8, 150 * sc * k, 16); } }); });
  if (t > C.q - 0.1 && t < C.top + 0.6) { const u = prog(t, C.q, 1.6); magnifier(W2 + 1020, lerp(360, 700, Math.abs(Math.sin(u * Math.PI))), 0.9); }
  if (t > C.top) withPop(t, C.top, W2 + 1080, 450, () => label('最相关的几段', W2 + 1080, 470, 30, P.red, 'center'));
  // --- 3: onto the desk; answer with a source; and what a bad search does
  const W3 = ST[3][0], wrong = t > C.wrong - 0.1;
  withPop(t, G[4] - 0.1, W3 + 1170, 420, () => llm(W3 + 1170, 420, t, { s: 0.75, write: t > C.ans && t < C.ans + 1.5 }));
  desk(W3 + 130, 720, 900, { leg: 110 });
  if (t > C.put - 0.4) { const k = eo(prog(t, C.put - 0.4, .6));
    if (!wrong) withPop(t, C.put - 0.3, W3 + 330, 640, () => chunk(W3 + 330, lerp(400, 650, k), -0.02, '第 5 条', '一线城市\n每晚上限 600 元', { w: 330, h: 150, hl: t > C.check }));
    chunk(W3 + 720, lerp(400, 650, k), 0.02, '第 6 条', '其他城市\n每晚上限 400 元', { w: 330, h: 150, hl: wrong }); }
  if (t > C.ans - 0.1) withPop(t, C.ans, W3 + 560, 330, () => { const bad = wrong; fs(RR(W3 + 240, 260, 660, 150, 22), bad ? '#fbe2dd' : P.fill, 4, bad ? P.red : P.ink);
    txt(bad ? '上海每晚上限 400 元' : '上海每晚上限 600 元', W3 + 570, 320, 38, { w: 900, align: 'center', col: bad ? P.red : P.ink });
    if (t > C.src - 0.1) txt(bad ? '出处：第 6 条' : '出处：第 5 条', W3 + 570, 378, 30, { f: FJ, w: 700, align: 'center', col: bad ? P.red : '#2f6b3b' }); });
  if (t > C.check && !wrong) { ctx.save(); ctx.setLineDash([9, 8]); arrow([[W3 + 500, 400], [W3 + 440, 450], [W3 + 380, 510], [W3 + 340, 560]], eo(prog(t, C.check, .5)), '#2f6b3b', 4); ctx.restore();
    withPop(t, C.check + 0.3, W3 + 120, 470, () => label('能核对 ✓', W3 + 140, 480, 32, '#2f6b3b', 'center')); }
  if (t > C.right - 0.2 && !wrong) withPop(t, C.nomem, W3 + 1170, 600, () => label('不用背整本', W3 + 1170, 610, 30, P.soft, 'center'));
  stamp('搜错了', W3 + 900, 470, C.wrong + 0.2, t, -0.08);
  if (t > C.qual - 0.1) withPop(t, C.qual, W3 + 600, 175, () => { fs(RR(W3 + 290, 140, 620, 70, 35), P.red, 0); txt('检索的质量 ＝ 回答的上限', W3 + 600, 187, 34, { align: 'center', col: P.fill }); });
  ctx.restore();
  if (t > G[7] - 0.3) mnemonic(t, C.rhyme - 0.1, '不会就先查，查到了要标出处');
  const walking = me.step > 0;
  host(t, { dx: 0, step: me.step,
    armR: poseAt([[0, POSE.point], [C.stuff + 0.6, POSE.shrug], [C.rag - 0.2, POSE.raise], [G[2] - 0.3, POSE.hang], [G[2] + 1.2, POSE.point], [G[3] - 0.3, POSE.hang], [G[3] + 1.2, POSE.point],
      [G[4] - 0.3, POSE.hang], [G[4] + 1.2, POSE.point], [C.check, POSE.raise], [C.wrong - 0.2, POSE.cheeks], [C.qual - 0.2, POSE.point], [C.rhyme - 0.2, POSE.raise]], t),
    armL: poseAt([[0, POSE.hang], [C.stuff + 0.6, POSE.shrug], [C.rag - 0.2, POSE.hip], [G[2] - 0.3, POSE.hang], [C.wrong - 0.2, POSE.cheeks], [C.qual - 0.2, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t),
    eyes: t > C.wrong && t < C.qual ? 'big' : (t > C.check && t < C.wrong && !speaking(t) ? 'happy' : 'open'), mouth: t > C.wrong && t < C.qual ? 'o' : 'smile', note: '只坐靠窗' });
}
