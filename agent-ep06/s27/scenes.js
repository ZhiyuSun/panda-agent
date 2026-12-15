// ---------- section 27 · model as judge ----------
function mailCard(x, y, w, h, lines, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); shadowRect(-w / 2, -h / 2, w, h, 10); fs(RR(-w / 2, -h / 2, w, h, 10), o.fill || P.fill, 4, o.stroke || P.ink);
  if (o.title) { txt(o.title, -w / 2 + 24, -h / 2 + 44, 28, { w: 900, col: o.tc || P.ink }); }
  for (let i = 0; i < lines; i++) { ctx.fillStyle = P.lgrey; ctx.fillRect(-w / 2 + 24, -h / 2 + (o.title ? 72 : 30) + i * 24, (w - 48) * (i === lines - 1 ? 0.6 : 1), 9); }
  ctx.restore();
}
function sceneEmail(t) {
  const G = C.g, jk = t > C.other - 0.2;
  withPop(t, C.cant - 0.2, 820, 380, () => { fs(RR(640, 280, 360, 220, 14), P.code.bg, 3); txt('代码判分', 670, 330, 28, { w: 900, col: P.code.txt }); txt('邮件写得好不好？', 670, 400, 26, { col: P.code.dim }); txt('判不了 ✗', 670, 460, 30, { w: 900, col: P.red }); });
  if (t > C.mail - 0.2) withPop(t, C.mail - 0.1, 1260, 400, () => { mailCard(1260, 400, 420, 300, 6, { title: '✉ 回复用户的邮件' });
    if (t > C.tone - 0.1) txt('语气合不合适？', 1500, 300, 28, { f: 'ZK', w: 400, col: P.red }); if (t > C.rule - 0.1) txt('规则讲清楚了吗？', 1500, 520, 28, { f: 'ZK', w: 400, col: P.red }); });
  if (jk) withPop(t, C.other - 0.1, 1000, 720, () => { judgeBot(1000, 730, 0.75, t, { bang: t > C.judge ? t - C.judge : 0 }); if (t > C.judge - 0.1) txt('让模型当裁判', 1260, 750, 36, { w: 900, col: P.red }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.cant, POSE.shrug], [C.mail, POSE.point], [C.judge, POSE.raise]], t), armL: poseAt([[0, POSE.hip], [C.cant, POSE.shrug], [C.mail, POSE.hip]], t) });
}
function sceneRubric(t) {
  const G = C.g, k = prog(t, C.each, 2.2);
  withPop(t, C.rub - 0.2, 1000, 450, () => { const rows = [[C.r1, '退款金额说对了吗？', '2/2'], [C.r2, '说明手续费了吗？', '1/1'], [C.r3, '有没有乱承诺？', '0/1']];
    shadowRect(640, 220, 720, 430, 10); fs(RR(640, 220, 720, 430, 10), '#fffaf0', 4); ctx.fillStyle = P.red; ctx.fillRect(690, 222, 3, 426);
    txt('评分标准', 720, 280, 34, { f: 'ZK', w: 400 }); if (t > C.spec - 0.1) txt('越具体越好', 1080, 280, 26, { col: P.red });
    rows.forEach(([t0, s, sc], i) => { if (t < t0 - 0.1) return; const y = 370 + i * 90; txt(s, 720, y, 32, {}); fs(RR(1190, y - 36, 120, 52, 10), P.fill, 3);
      if (k > i / 3) txt(sc, 1250, y, 30, { f: 'JB', w: 700, align: 'center', col: sc[0] === '0' ? P.red : '#2f6b3b' }); });
    if (t > C.each) txt('每一项单独打分', 1000, 625, 26, { align: 'center', col: P.soft }); });
  withPop(t, C.rub, 1610, 400, () => judgeBot(1610, 420, 0.8, t, { bang: k > 0 && k < 1 ? t : 0 }));
  [[C.fast, '快', 1500], [C.fast + 0.4, '便宜', 1650], [C.many, '几百道一会儿判完', 1600], [C.why, '还能写理由', 1600]].forEach(([t0, s, x], i) => { if (t > t0 - 0.1) withPop(t, t0, x, 0, () => chip(x, i < 2 ? 650 : i === 2 ? 740 : 830 - 0, s, '#2f6b3b')); });
  host(t, { armR: poseAt([[0, POSE.point], [C.fast, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.fast, POSE.hip]], t), eyes: t > C.why + 0.5 && !speaking(t) ? 'happy' : 'open' });
}
function sceneBias(t) {
  const G = C.g;
  withPop(t, C.bias - 0.2, 1200, 200, () => { txt('裁判也会偏心', 1200, 210, 46, { w: 900, align: 'center' }); });
  // 1: position
  if (t > C.b1 - 0.2) withPop(t, C.b1 - 0.1, 760, 470, () => { txt('① 看位置', 760, 320, 34, { w: 900, align: 'center', col: P.red });
    mailCard(690, 470, 120, 150, 3, { title: 'A' }); mailCard(830, 470, 120, 150, 3, { title: 'B' }); txt('前', 690, 580, 22, { align: 'center', col: P.soft }); txt('后', 830, 580, 22, { align: 'center', col: P.soft });
    if (t > C.front - 0.1) { redLoop(690, 470, 80, 100, eo(prog(t, C.front, .4))); txt('选前面的', 760, 660, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); }
    if (t > C.front + 1.4) txt('换成 B 在前，还是选前面', 760, 710, 24, { align: 'center', col: P.soft }); });
  // 2: length
  if (t > C.b2 - 0.2) withPop(t, C.b2 - 0.1, 1200, 470, () => { txt('② 看长短', 1200, 320, 34, { w: 900, align: 'center', col: P.red });
    mailCard(1120, 430, 120, 110, 2, { title: '短' }); mailCard(1270, 480, 130, 260, 8, { title: '长' });
    if (t > C.longer - 0.1) { txt('9 分', 1270, 660, 30, { f: 'JB', w: 700, align: 'center', col: P.red }); txt('6 分', 1120, 540, 30, { f: 'JB', w: 700, align: 'center', col: P.grey }); } });
  // 3: self-preference
  if (t > C.b3 - 0.2) withPop(t, C.b3 - 0.1, 1640, 470, () => { txt('③ 偏爱自己', 1640, 320, 34, { w: 900, align: 'center', col: P.red });
    judgeBot(1580, 480, 0.42, t, { fill: '#e7eef5' }); mailCard(1740, 500, 120, 150, 3, { title: '答', fill: '#e7eef5' });
    if (t > C.alike - 0.1) txt('风格相近，多给分', 1640, 660, 28, { f: 'ZK', w: 400, align: 'center', col: P.red }); });
  host(t, { armR: poseAt([[0, POSE.raise], [C.b1, POSE.point], [C.b3, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t), eyes: t > C.bias && t < C.b1 ? 'flat' : 'open' });
}
function sceneFix(t) {
  const G = C.g, out = 1 - prog(t, C.most - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.fix - 0.2, 1200, 200, () => txt('应对的办法', 1200, 210, 46, { w: 900, align: 'center' }));
    if (t > C.swap - 0.2) withPop(t, C.swap - 0.1, 1200, 340, () => { fs(RR(680, 290, 1040, 100, 20), P.fill, 4); txt('换顺序再判一次', 720, 352, 34, { w: 900 });
      const s = eo(prog(t, C.swap + 0.3, .6)); txt('A', lerp(1250, 1400, s), 352, 40, { f: 'JB', w: 700 }); txt('B', lerp(1400, 1250, s), 352, 40, { f: 'JB', w: 700, col: P.red }); txt('两次一致才算数', 1580, 352, 26, { col: '#2f6b3b', align: 'center' }); });
    if (t > C.notlong - 0.2) withPop(t, C.notlong - 0.1, 1200, 470, () => { fs(RR(680, 420, 1040, 100, 20), P.fill, 4); txt('标准里写清楚：长 ≠ 好', 720, 482, 34, { w: 900 }); });
    if (t > C.other2 - 0.2) withPop(t, C.other2 - 0.1, 1200, 600, () => { fs(RR(680, 550, 1040, 100, 20), P.fill, 4); txt('裁判换一个模型来当', 720, 612, 34, { w: 900 }); judgeBot(1580, 610, 0.3, t, { fill: '#fdf0d9' }); });
    ctx.restore(); }
  if (t > C.most - 0.3) {
    withPop(t, C.most - 0.2, 1200, 200, () => pillTxt('最重要的一条', 1200, 206, P.red, 38));
    if (t > C.human - 0.2) withPop(t, C.human - 0.1, 1200, 470, () => { const H = '1001101', J = '1101111', n = Math.min(7, Math.floor((t - C.human) * 4));
      person(760, 380, '人', { col: '#f6c9a8' }); judgeBot(770, 560, 0.42, t);
      for (let i = 0; i < n; i++) { const x = 900 + i * 110, diff = H[i] !== J[i];
        if (diff && t > C.agree) fs(RR(x - 40, 330, 80, 290, 14), '#fbe9e5', 3, P.red);
        runMarks(x, 390, H[i], 1); runMarks(x, 560, J[i], 1); }
      if (t > C.agree + 0.3) txt('7 道里 2 道对不上', 1240, 680, 30, { w: 900, align: 'center', col: P.red }); });
    if (t > C.repair - 0.1) withPop(t, C.repair, 1700, 470, () => { stamp('先修裁判', 1740, 560, C.repair, t, -0.08); });
  }
  host(t, { armR: poseAt([[0, POSE.raise], [C.swap, POSE.point], [C.most - 0.3, POSE.raise], [C.human, POSE.point]], t), armL: poseAt([[0, POSE.hip]], t) });
}
function sceneRhyme27(t) {
  mnemonic(t, C.rhyme - 0.1, '裁判也要考，标准人来定');
  host(t, { armR: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.raise]], t), armL: poseAt([[0, POSE.hang], [C.rhyme - 0.2, POSE.hip]], t), eyes: !speaking(t) ? 'happy' : 'open' });
}
