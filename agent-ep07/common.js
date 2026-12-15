// ---------- episode 2 · travel-assistant props ----------
function shield(x, y, s, on, n) {   // one of the five safeguards
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const p = new Path2D(); p.moveTo(0, -62); p.bezierCurveTo(30, -50, 46, -50, 56, -54); p.bezierCurveTo(60, 0, 40, 44, 0, 66); p.bezierCurveTo(-40, 44, -60, 0, -56, -54); p.bezierCurveTo(-46, -50, -30, -50, 0, -62); p.closePath();
  if (on) { ctx.fillStyle = 'rgba(60,50,35,0.13)'; ctx.translate(5, 7); ctx.fill(p); ctx.translate(-5, -7); }
  fs(p, on ? P.red : 'rgba(253,252,248,0.6)', 4.5, on ? P.ink : '#a59e92');
  if (on) { ctx.strokeStyle = P.fill; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-20, 2); ctx.lineTo(-4, 18); ctx.lineTo(24, -14); ctx.stroke(); }
  else if (n) txt(n, 0, 14, 40, { f: 'JB', w: 500, align: 'center', col: '#a59e92' });
  ctx.restore();
}
function ticket(x, y, rot, title, sub, col = P.ink) {   // a plane ticket / booking card
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(60,50,35,0.13)'; ctx.fill(RR(-140 + 6, -64 + 8, 280, 128, 10));
  const p = new Path2D(); p.moveTo(-140, -64); p.lineTo(140, -64); p.lineTo(140, -14); p.arc(140, 0, 14, -Math.PI / 2, Math.PI / 2, true); p.lineTo(140, 64); p.lineTo(-140, 64); p.lineTo(-140, 14); p.arc(-140, 0, 14, Math.PI / 2, -Math.PI / 2, true); p.closePath();
  fs(p, P.fill, 4, col);
  ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = '#a59e92'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(70, -56); ctx.lineTo(70, 56); ctx.stroke(); ctx.restore();
  txt(title, -110, -10, 34, { col }); txt(sub, -110, 34, 24, { f: FJ, w: 500, col: P.soft });
  txt('✈', 106, 12, 36, { align: 'center', col });
  ctx.restore();
}
function chat(x, y, w, text, who, t0, t, size = 32) {   // a chat bubble; who: 'user' | 'bot'
  if (t < t0) return; const n = Math.floor(clamp((t - t0) / (text.length * 0.055 + 0.2)) * text.length), s = text.slice(0, Math.max(1, n));
  ctx.save(); ctx.font = `700 ${size}px ${SANS}`;
  const lines = []; let cur = ''; for (const ch of s) { if (ctx.measureText(cur + ch).width > w - 50) { lines.push(cur); cur = ch; } else cur += ch; } lines.push(cur);
  ctx.restore();
  const h = lines.length * size * 1.4 + 34, user = who === 'user';
  shadowRect(x, y, w, h, 22); fs(RR(x, y, w, h, 22), user ? P.fill : '#fbe9e5', 3.5, user ? P.ink : P.red);
  lines.forEach((l, i) => txt(l, x + 25, y + 18 + size + i * size * 1.4 - 4, size, { col: P.ink }));
  return h;
}
function payBox(x, y, title = '支付系统', glyph = '￥') {   // a remote service box
  shadowRect(x - 150, y - 110, 300, 220, 14); fs(RR(x - 150, y - 110, 300, 220, 14), P.fill, LW);
  fs(RR(x - 150, y - 110, 300, 56, [14, 14, 0, 0]), P.ink, 0); txt(title, x, y - 70, 30, { align: 'center', col: P.fill });
  txt(glyph, x, y + 54, 90, { w: 900, align: 'center', col: '#d9d3c7' });
}
function wallet(x, y, s, fat) {   // a wallet that deflates
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * lerp(0.55, 1, fat));
  fs(RR(-70, -48, 140, 96, 16), '#c9853a', 4.5, P.ink); fs(RR(10, -22, 64, 44, 10), '#e0a45c', 4, P.ink); fs(E(34, 0, 8, 8), P.ink, 0);
  ctx.restore();
}
function moneyOut(x, y, t0, t, amt = '-￥2380') {   // a red charge that floats up
  if (t < t0) return; const u = prog(t, t0, 1.4); ctx.save(); ctx.globalAlpha *= 1 - Math.max(0, u - 0.7) / 0.3;
  txt(amt, x, y - u * 90, 40, { f: FJ, w: 900, col: P.red, align: 'center' }); ctx.restore();
}
function idCard(x, y, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); shadowRect(-90, -56, 180, 112, 10); fs(RR(-90, -56, 180, 112, 10), '#e8f0f7', 4, P.ink);
  fs(E(-48, -2, 24, 30), '#c9d6e2', 3, P.ink); ctx.fillStyle = P.ink; ctx.fillRect(-8, -24, 74, 7); ctx.fillRect(-8, -6, 60, 7); ctx.fillRect(-8, 12, 70, 7);
  txt('身份证', 30, 46, 20, { align: 'center', col: P.soft }); ctx.restore();
}
function envelope(x, y, rot, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fs(RR(-60, -40, 120, 80, 6), P.fill, 4);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-58, -38); ctx.lineTo(0, 6); ctx.lineTo(58, -38); ctx.stroke(); ctx.restore();
}
function mnemonic(t, t0, text) {   // the end-of-section rhyme card
  withPop(t, t0, 1200, 450, () => {
    ctx.save(); ctx.translate(1200, 450); ctx.rotate(-0.015);
    ctx.font = `900 56px ${SANS}`; const w = Math.max(760, ctx.measureText(text).width + 140);
    shadowRect(-w / 2, -110, w, 220, 10); fs(RR(-w / 2, -110, w, 220, 10), P.fill, 4.5);
    tape(-w / 2 + 70, -110, 110, -0.25); tape(w / 2 - 70, -110, 110, 0.25);
    fs(RR(-70, -140, 140, 56, 28), P.red, 0); txt('口诀', 0, -100, 30, { align: 'center', col: P.fill });
    txt(text, 0, 30, 56, { w: 900, align: 'center' });
    ctx.restore();
  });
}
function spinner(x, y, r, t, col = P.ink) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 5); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 1.5); ctx.stroke(); ctx.restore();
}

function dialog(x, y, w, title, body, t0, t, pick) {   // a confirm dialog; pick: null | 'ok' | 'no'
  withPop(t, t0, x, y, () => {
    shadowRect(x - w / 2, y - 110, w, 220, 16); fs(RR(x - w / 2, y - 110, w, 220, 16), P.fill, LW);
    fs(RR(x - w / 2, y - 110, w, 50, [16, 16, 0, 0]), '#e4ddd0', 0); txt(title, x - w / 2 + 24, y - 75, 24, { col: P.soft });
    txt(body, x, y + 2, 36, { w: 900, align: 'center' });
    [['取消', x - 110, 'no'], ['确定', x + 110, 'ok']].forEach(([s, bx, k]) => { const on = pick === k; fs(RR(bx - 90, y + 40, 180, 56, 28), on ? (k === 'ok' ? P.ink : P.red) : P.fill, 3.5); txt(s, bx, y + 78, 28, { align: 'center', col: on ? P.fill : P.ink }); });
  });
}
function chip(x, y, s, col) { ctx.save(); ctx.font = `700 30px ${SANS}`; const w = ctx.measureText(s).width + 40; ctx.restore(); fs(RR(x - w / 2, y - 30, w, 60, 30), P.fill, 4, col); txt(s, x, y + 10, 30, { align: 'center', col }); }

// ---------- episode 3 · memory props ----------
function swirlEye(x, y, sd) {   // 蚊香眼: a spiral, for when it's all too much (IP · ep3)
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = P.fill; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
  for (let a = 0; a < Math.PI * 5; a += 0.2) { const r = 1.2 + a * 1.1; const xx = sd * r * Math.cos(a), yy = r * Math.sin(a) * 1.05; a === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); }
  ctx.stroke(); ctx.restore();
}
function sticky(x, y, rot, text, o = {}) {   // a yellow sticky note
  const w = o.w || 200, h = o.h || 110, size = o.size || 32;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(60,50,35,0.14)'; ctx.fill(RR(-w / 2 + 5, -h / 2 + 8, w, h, 4));
  fs(RR(-w / 2, -h / 2, w, h, 4), o.col || '#ffe27a', 3.5);
  ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(-w / 2 + 2, -h / 2 + 2, w - 4, 22);
  txt(text, 0, size * 0.4 + 6, size, { align: 'center', col: o.tc || P.ink });
  ctx.restore();
}
function headNote(text, k) {   // 黑白的记事贴: a sticky note stuck on the head (IP · ep3), panda-local coords
  if (k <= 0) return; ctx.save(); ctx.translate(70, -455); ctx.scale(k, k); ctx.rotate(0.18); sticky(0, 0, 0, text, { w: 250, h: 96, size: 38 });
  fs(E(0, -40, 10, 10), P.red, 3); ctx.restore();
}
function desk(x, y, w, o = {}) {   // the model's workbench: a tabletop at y, legs below
  const top = o.top || 34, col = o.col || '#e9d9bd';
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  [x + 40, x + w - 64].forEach(lx => fs(RR(lx, y + top - 6, 24, o.leg || 150, 6), '#cdb894', 4));
  shadowRect(x, y, w, top, 10); fs(RR(x, y, w, top, 10), col, LW);
  if (o.label) txt(o.label, x + w / 2, y + top + (o.leg || 150) + 48, 32, { f: 'ZK', w: 400, align: 'center', col: o.lcol || P.soft });
  ctx.restore();
}
function mcard(x, y, w, h, text, o = {}) {   // a message card standing on a desk; (x, y) = bottom-left
  ctx.save(); ctx.translate(x + w / 2, y); ctx.rotate(o.rot || 0); ctx.globalAlpha *= o.a ?? 1;
  shadowRect(-w / 2, -h, w, h, 6); fs(RR(-w / 2, -h, w, h, 6), o.fill || P.fill, 3.5, o.stroke || P.ink);
  if (o.bar) { ctx.fillStyle = o.bar; ctx.fillRect(-w / 2 + 3, -h + 3, 8, h - 6); }
  if (text) { const size = o.size || 24; text.split('\n').forEach((l, i, L) => txt(l, 4, -h / 2 + size * 0.36 + (i - (L.length - 1) / 2) * size * 1.25, size, { align: 'center', col: o.tc || P.ink, f: o.f, w: o.fw })); }
  else for (let i = 0; i < Math.floor((h - 30) / 22); i++) { ctx.fillStyle = o.lc || '#cfc8bb'; ctx.fillRect(-w / 2 + 22, -h + 22 + i * 22, (w - 44) * (i % 3 === 2 ? 0.6 : 1), 7); }
  ctx.restore();
}
function cabinet(x, y, title, sub, o = {}) {   // a filing cabinet: long-term memory / the policy library
  const w = o.w || 300, h = o.h || 330, n = o.n || 3;
  shadowRect(x - w / 2, y - h / 2, w, h, 12); fs(RR(x - w / 2, y - h / 2, w, h, 12), o.col || '#d8dee6', LW);
  for (let i = 0; i < n; i++) { const yy = y - h / 2 + 22 + i * ((h - 44) / n), dh = (h - 44) / n - 14, open = o.open === i ? (o.openK || 0) * 60 : 0;
    ctx.save(); ctx.translate(open * 0.2, open); fs(RR(x - w / 2 + 20, yy, w - 40, dh, 8), P.fill, 4); fs(RR(x - 40, yy + dh / 2 - 9, 80, 18, 9), P.lgrey, 3); ctx.restore(); }
  if (title) { fs(RR(x - w / 2 + 10, y - h / 2 - 60, w - 20, 52, 26), P.ink, 0); txt(title, x, y - h / 2 - 22, 28, { align: 'center', col: P.fill }); }
  if (sub) txt(sub, x, y + h / 2 + 44, 26, { f: 'JB', w: 500, align: 'center', col: P.grey });
}
function book(x, y, rot, title, pages) {   // a thick rule book
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(60,50,35,0.14)'; ctx.fill(RR(-110 + 8, -150 + 10, 220, 300, 10));
  for (let i = 5; i > 0; i--) fs(RR(-110 + i * 4, -150 + i * 4, 220, 300, 8), P.fill, 3);
  fs(RR(-110, -150, 220, 300, 8), '#c94f3d', LW); fs(RR(-80, -110, 160, 80, 6), P.fill, 3.5);
  txt(title, 0, -60, 30, { align: 'center' }); if (pages) txt(pages, 0, 80, 36, { f: FJ, w: 900, align: 'center', col: P.fill });
  ctx.restore();
}
function chunk(x, y, rot, head, body, o = {}) {   // one policy chunk with its source tag
  const w = o.w || 360, h = o.h || 120;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= o.a ?? 1;
  shadowRect(-w / 2, -h / 2, w, h, 8); fs(RR(-w / 2, -h / 2, w, h, 8), o.fill || P.fill, o.hl ? 5 : 3.5, o.hl ? (o.hlc || P.red) : P.ink);
  fs(RR(-w / 2 + 14, -h / 2 + 14, 120, 36, 18), o.hl ? (o.hlc || P.red) : P.ink, 0); txt(head, -w / 2 + 74, -h / 2 + 41, 22, { align: 'center', col: P.fill });
  if (body) body.split('\n').forEach((l, i) => txt(l, -w / 2 + 20, -h / 2 + 84 + i * 32, 25, { col: P.soft }));
  ctx.restore();
}
function magnifier(x, y, s, rot = -0.6) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  fs(RR(-12, 50, 24, 90, 10), P.ink, 0); fs(E(0, 0, 58, 58), 'rgba(200,225,240,0.45)', 8); ctx.restore();
}
function trash(x, y, k = 0) {   // a bin; k wobbles the lid
  fs(RR(x - 70, y - 120, 140, 150, [6, 6, 18, 18]), '#c9c2b5', LW);
  for (let i = -1; i <= 1; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + i * 35, y - 95); ctx.lineTo(x + i * 32, y + 10); ctx.stroke(); }
  ctx.save(); ctx.translate(x, y - 124); ctx.rotate(-0.25 * k); fs(RR(-84, -16, 168, 22, 8), '#b3ab9d', LW); ctx.restore();
}
function coin(x, y, s = 1) { fs(E(x, y, 26 * s, 26 * s), '#f2c14e', 4); txt('￥', x, y + 10 * s, 28 * s, { w: 900, align: 'center', col: '#8a5a12' }); }

// ---------- episode 4 · connection props ----------
function sysBox(x, y, name, o = {}) {   // a company system; o.port draws the MCP socket on its left side
  const w = o.w || 210, h = o.h || 92;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  shadowRect(x - w / 2, y - h / 2, w, h, 14); fs(RR(x - w / 2, y - h / 2, w, h, 14), o.fill || P.fill, LW, o.stroke || P.ink);
  txt(name, x + (o.port ? 14 : 0), y + 12, o.size || 32, { align: 'center', col: o.tc || P.ink });
  if (o.port) { fs(RR(x - w / 2 - 22, y - 26, 40, 52, 8), o.portCol || P.red, 4); for (const dy of [-10, 10]) fs(RR(x - w / 2 - 12, y + dy - 4, 18, 8, 3), P.fill, 0); }
  if (o.tag) txt(o.tag, x, y + h / 2 + 34, 24, { align: 'center', col: P.grey });
  ctx.restore();
}
function agentBox(x, y, name = 'Agent', o = {}) {
  const w = o.w || 220, h = o.h || 120;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  shadowRect(x - w / 2, y - h / 2, w, h, 22); fs(RR(x - w / 2, y - h / 2, w, h, 22), o.fill || '#e7eef5', LW);
  txt(name, x, y + 12, o.size || 38, { f: o.f || 'JB', w: 700, align: 'center' });
  if (o.sub) txt(o.sub, x, y + h / 2 + 36, 24, { align: 'center', col: P.grey });
  ctx.restore();
}
function wire(x1, y1, x2, y2, k = 1, col = P.ink, wig = 0, w = 4, seed = 0) {   // a cable; wig > 0 makes it messy
  if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
  const N = 40; for (let i = 0; i <= N * k; i++) { const u = i / N, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(u * Math.PI) * wig * Math.sin(u * 9 + seed) + Math.sin(u * 23 + seed * 3) * wig * 0.35;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke(); ctx.restore();
}
function plug(x, y, rot = 0, s = 1, col = P.red) {   // 黑白's plug (IP · ep4)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const dy of [-12, 12]) fs(RR(30, dy - 5, 30, 10, 3), '#c9c2b5', 3);
  fs(RR(-34, -30, 66, 60, 14), col, 4); ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.bezierCurveTo(-70, 0, -70, 40, -110, 44); ctx.stroke(); ctx.restore();
}
function toolChip(x, y, name, o = {}) {   // a small tool card; (x, y) = centre
  const size = o.size || 22; ctx.save(); ctx.font = `700 ${size}px ${FJ}`; const w = o.w || ctx.measureText(name).width + 34; ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.globalAlpha *= o.a ?? 1;
  fs(RR(-w / 2, -size * 0.95, w, size * 1.9, 8), o.fill || P.fill, 3, o.stroke || P.ink);
  txt(name, 0, size * 0.36, size, { f: FJ, w: 700, align: 'center', col: o.tc || P.ink }); ctx.restore();
}
function dome(x, y, w, h, o = {}) {   // a glass sandbox; (x, y) = bottom centre
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  fs(RR(x - w / 2 - 20, y - 10, w + 40, 26, 8), '#b3ab9d', LW);
  ctx.fillStyle = 'rgba(190,220,240,0.28)'; ctx.fill(RR(x - w / 2, y - h, w, h, [40, 40, 0, 0]));
  ctx.strokeStyle = '#5b8db3'; ctx.lineWidth = 5; ctx.stroke(RR(x - w / 2, y - h, w, h, [40, 40, 0, 0]));
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - w / 2 + 30, y - h + 60); ctx.lineTo(x - w / 2 + 30, y - h + 180); ctx.stroke();
  if (o.label) { fs(RR(x - 90, y - h - 30, 180, 52, 26), '#5b8db3', 0); txt(o.label, x, y - h + 8, 28, { align: 'center', col: P.fill }); }
  ctx.restore();
}
function browserWin(x, y, w, h, url, o = {}) {   // a web page; (x, y) = top-left
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot || 0); ctx.translate(-x - w / 2, -y - h / 2); ctx.globalAlpha *= o.a ?? 1;
  shadowRect(x, y, w, h, 12); fs(RR(x, y, w, h, 12), P.fill, 4, o.stroke || P.ink);
  ctx.fillStyle = '#e4ddd0'; ctx.fill(RR(x + 2, y + 2, w - 4, 44, [10, 10, 0, 0]));
  ['#e2412f', '#e8b33c', '#7cb46b'].forEach((c, i) => fs(E(x + 24 + i * 20, y + 24, 6, 6), c, 0));
  fs(RR(x + 90, y + 10, w - 110, 26, 13), P.fill, 2); txt(url, x + 104, y + 30, 18, { f: 'JB', w: 500, col: P.soft });
  ctx.restore();
}
function spine(x, y, w, h, name, col, o = {}) {   // a book standing on a shelf; (x, y) = bottom-left
  ctx.save(); ctx.translate(x + w / 2, y); ctx.rotate(o.rot || 0); ctx.translate(-w / 2, 0); ctx.globalAlpha *= o.a ?? 1;
  fs(RR(0, -h, w, h, 6), col, 4); fs(RR(8, -h + 18, w - 16, 10, 3), 'rgba(255,255,255,0.5)', 0);
  ctx.save(); ctx.translate(w / 2, -h / 2); ctx.rotate(-Math.PI / 2); txt(name, 0, 12, o.size || 32, { align: 'center', col: P.fill }); ctx.restore();
  ctx.restore();
}
function tangle(k, t) {   // cables wrapped round 黑白 (IP · ep4); call inside setFront
  if (k <= 0) return; const cx = 290, cols = ['#e2412f', '#3f7cc4', '#e8b33c', '#5a9b5a'];
  ctx.save(); ctx.globalAlpha *= k; ctx.lineWidth = 6; ctx.lineCap = 'round';
  cols.forEach((c, i) => { ctx.strokeStyle = c; ctx.beginPath(); const y = 778 + i * 24;
    for (let a = 0; a <= TAU + 0.01; a += 0.15) { const xx = cx + Math.cos(a) * (100 - i * 2) + Math.sin(a * 3 + i + t) * 6, yy = y + Math.sin(a) * 26 + Math.cos(a * 2 + i) * 5; a === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); }
    ctx.stroke(); });
  ctx.restore();
}
function pillTxt(s, x, y, col = P.ink, size = 34, tc = P.fill) { ctx.save(); ctx.font = `700 ${size}px ${SANS}`; const w = ctx.measureText(s).width + 56; ctx.restore(); fs(RR(x - w / 2, y - size - 4, w, size * 1.9, size), col, 0); txt(s, x, y + 6, size, { align: 'center', col: tc }); return w; }

// ---------- episode 5 · teamwork props ----------
function miniPanda(x, y, s, o = {}) {   // a little 黑白 working as a sub-agent (IP · ep5)
  panda({ x, y, s, armR: o.armR ?? POSE.hang, armL: o.armL ?? POSE.hang, eyes: o.eyes || 'open', brows: 0, mouth: o.mouth || 'smile', look: [0, 0], amt: 0, bob: 0, tilt: o.tilt || 0, step: o.step || 0, held: o.held || null });
  if (o.tag) { const tw = Math.max(68, [...o.tag].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? 21 : 12), 24)); fs(RR(x - tw / 2, y - 150 * s / 0.32 - 4, tw, 30, 15), o.tagCol || P.red, 0); txt(o.tag, x, y - 150 * s / 0.32 + 18, 20, { w: 900, align: 'center', col: P.fill }); }
}
function person(x, y, name, o = {}) {   // a teammate: a round head with a name
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  fs(E(x, y, 34, 34), o.col || '#f2d5b8', 4, o.stroke || P.ink); fs(E(x - 11, y - 3, 4, 5), P.ink, 0); fs(E(x + 11, y - 3, 4, 5), P.ink, 0);
  ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y + 6, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  txt(name, x, y + 64, 24, { align: 'center', col: o.tc || P.ink }); if (o.x) { ctx.strokeStyle = P.red; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 30, y - 30); ctx.lineTo(x + 30, y + 30); ctx.moveTo(x + 30, y - 30); ctx.lineTo(x - 30, y + 30); ctx.stroke(); }
  ctx.restore();
}
function checklist(x, y, w, items, o = {}) {   // a plan: items = [[text, state]] with state '' | 'done' | 'struck' | 'new'
  const lh = o.lh || 58, h = 90 + items.length * lh;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(o.rot || 0);
  shadowRect(0, 0, w, h, 10); fs(RR(0, 0, w, h, 10), '#fffaf0', 4); ctx.fillStyle = P.red; ctx.fillRect(46, 2, 3, h - 4);
  txt(o.title || '计划', 70, 54, 32, { f: 'ZK', w: 400 });
  items.forEach(([s, st], i) => { const yy = 100 + i * lh; fs(RR(64, yy - 24, 30, 30, 6), st === 'done' ? '#3f8f4e' : P.fill, 3, st === 'done' ? '#2f6b3b' : P.ink);
    if (st === 'done') txt('✓', 79, yy - 1, 24, { w: 900, align: 'center', col: P.fill });
    const tw = txt(s, 110, yy, o.size || 26, { col: st === 'struck' ? P.grey : st === 'new' ? P.red : P.ink });
    if (st === 'struck') { ctx.strokeStyle = P.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(106, yy - 9); ctx.lineTo(114 + (tw || w - 140), yy - 9); ctx.stroke(); } });
  ctx.restore(); return h;
}
function zzz(x, y, t) { for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); ctx.save(); ctx.globalAlpha *= Math.sin(u * Math.PI); txt('z', x + u * 40, y - u * 70, 26 + i * 8, { f: 'JB', w: 700, col: P.soft }); ctx.restore(); } }
function server(x, y, o = {}) {   // a little server box in the back room
  shadowRect(x - 110, y - 160, 220, 320, 12); fs(RR(x - 110, y - 160, 220, 320, 12), '#3a3f4a', LW);
  for (let i = 0; i < 4; i++) { fs(RR(x - 90, y - 140 + i * 74, 180, 56, 8), '#4b5260', 0); fs(E(x + 66, y - 112 + i * 74, 7, 7), (o.blink && Math.floor(o.blink * 4 + i) % 2) ? '#7cdb7c' : '#2e5e2e', 0); }
  if (o.label) txt(o.label, x, y + 200, 26, { align: 'center', col: P.soft });
}
function phone(x, y, msg, o = {}) {   // a phone with a notification
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); shadowRect(-110, -200, 220, 400, 30); fs(RR(-110, -200, 220, 400, 30), P.ink, 0); fs(RR(-96, -180, 192, 360, 20), '#eef2f6', 0);
  if (msg) { fs(RR(-86, -140, 172, 150, 14), P.fill, 3); txt('出差助手', -70, -108, 18, { w: 900, col: P.soft }); msg.split('\n').forEach((l, i) => txt(l, -70, -76 + i * 28, 20, { w: 700 })); }
  ctx.restore();
}
function clock(x, y, r, h) {   // a clock face; h = hours (float)
  fs(E(x, y, r, r), P.fill, LW); ctx.strokeStyle = P.ink; ctx.lineCap = 'round';
  const a = (h % 12) / 12 * TAU - Math.PI / 2, m = (h % 1) * TAU - Math.PI / 2;
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(m) * r * 0.78, y + Math.sin(m) * r * 0.78); ctx.stroke(); fs(E(x, y, 6, 6), P.ink, 0);
}
function notebookHeld(ax, ay) { ctx.save(); ctx.translate(ax + 8, ay - 30); ctx.rotate(-0.15); fs(RR(-36, -48, 72, 96, 6), '#c94f3d', 4); fs(RR(-26, -36, 52, 72, 4), '#fffaf0', 0); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#d9d3c7'; ctx.fillRect(-20, -26 + i * 16, 40, 4); } ctx.restore(); }
function stepBox(x, y, s, o = {}) { const w = o.w || 170, h = o.h || 70; fs(RR(x - w / 2, y - h / 2, w, h, 12), o.fill || P.fill, 4, o.stroke || P.ink); txt(s, x, y + 10, o.size || 26, { align: 'center', col: o.tc || P.ink }); }
function hArrow(x1, x2, y, col = P.ink, k = 1) { arrow([[x1, y], [lerp(x1, x2, 0.33), y], [lerp(x1, x2, 0.66), y], [x2, y]], k, col, 4); }
function loopIcon(x, y, r, t, o = {}) {   // the agent loop: a circle with an arrowhead and the model at its centre
  ctx.save(); ctx.strokeStyle = o.col || P.red; ctx.lineWidth = o.lw || 6; ctx.lineCap = 'round'; const a0 = t * 1.2;
  ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + TAU * 0.85); ctx.stroke();
  const ae = a0 + TAU * 0.85, hx = x + Math.cos(ae) * r, hy = y + Math.sin(ae) * r, d = ae + Math.PI / 2;
  ctx.fillStyle = o.col || P.red; ctx.beginPath(); ctx.moveTo(hx + Math.cos(d) * 18, hy + Math.sin(d) * 18); ctx.lineTo(hx + Math.cos(d + 2.4) * 14, hy + Math.sin(d + 2.4) * 14); ctx.lineTo(hx + Math.cos(d - 2.4) * 14, hy + Math.sin(d - 2.4) * 14); ctx.fill();
  ctx.restore(); if (o.label !== false) txt(o.label || '模型', x, y + 10, o.size || 28, { f: o.f || SANS, w: 900, align: 'center' });
}

// ---------- episode 6 · shipping props ----------
function sweatDrop(k) {   // 冒汗: a sweat drop by the head (IP · ep6), panda-local coords inside the head transform
  if (k <= 0) return; ctx.save(); ctx.translate(128, -400); ctx.scale(k, k); ctx.rotate(0.25);
  const p = new Path2D(); p.moveTo(0, -30); p.bezierCurveTo(10, -10, 20, 4, 20, 16); p.bezierCurveTo(20, 30, 10, 38, 0, 38); p.bezierCurveTo(-10, 38, -20, 30, -20, 16); p.bezierCurveTo(-20, 4, -10, -10, 0, -30); p.closePath();
  fs(p, '#bfe3f2', 3.5, '#4a8fb0'); fs(E(-7, 14, 4, 7, 0.3), P.fill, 0); ctx.restore();
}
function judgeBot(x, y, s, t, o = {}) {   // the model as a judge: an LLM box wearing a judge's cap, with a gavel (IP · ep6)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadowRect(-130, -85, 260, 170, 24); fs(RR(-130, -85, 260, 170, 24), o.fill || P.fill, LW);
  txt(o.name || '裁判', 0, 16, 52, { f: 'ZK', w: 400, align: 'center' }); txt('模型', 0, 60, 24, { f: 'ZK', w: 400, align: 'center', col: P.soft });
  // cap: a black mortar-board-ish judge cap with a red tassel
  ctx.save(); ctx.translate(0, -96); ctx.rotate(-0.06);
  fs(RR(-70, -26, 140, 40, 10), P.ink, 0); const top = new Path2D(); top.moveTo(-120, -30); top.lineTo(0, -62); top.lineTo(120, -30); top.lineTo(0, 0); top.closePath(); fs(top, P.ink, 0);
  ctx.strokeStyle = P.red; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -31); ctx.quadraticCurveTo(80, -28, 96, 10 + 3 * Math.sin(t * 4)); ctx.stroke(); fs(E(96, 18 + 3 * Math.sin(t * 4), 7, 11), P.red, 0);
  ctx.restore();
  // gavel
  const g = o.bang ? Math.max(0, Math.sin(o.bang * 9)) : 0;
  ctx.save(); ctx.translate(150, 30); ctx.rotate(-0.5 + g * 0.6); fs(RR(-6, -70, 12, 80, 4), '#a86b3c', 3); ctx.translate(0, -70); fs(RR(-34, -16, 68, 32, 8), '#7a4a26', 3.5); ctx.restore();
  if (o.look) { const lx = o.look; fs(E(-40 + lx * 8, -38, 6, 6), P.ink, 0); fs(E(40 + lx * 8, -38, 6, 6), P.ink, 0); }
  ctx.restore();
}
function penHeld(ax, ay) {   // 黑白拿笔: a red marker in the paw (IP · ep6)
  ctx.save(); ctx.translate(ax + 10, ay - 26); ctx.rotate(0.5); fs(RR(-10, -54, 20, 84, 6), P.red, 3.5); fs(RR(-10, -54, 20, 18, [6, 6, 0, 0]), P.ink, 0);
  const tip = new Path2D(); tip.moveTo(-10, 30); tip.lineTo(10, 30); tip.lineTo(0, 48); tip.closePath(); fs(tip, P.fill, 3.5); ctx.restore();
}
function examCard(x, y, w, rows, o = {}) {   // one eval task: rows = [[label, text]]
  const lh = o.lh || 64, h = 76 + rows.length * lh;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(o.rot || 0);
  shadowRect(0, 0, w, h, 10); fs(RR(0, 0, w, h, 10), '#fffaf0', 4); fs(RR(0, 0, w, 56, [10, 10, 0, 0]), o.head || P.ink, 0);
  txt(o.title || '评测题', 24, 39, 28, { w: 900, col: P.fill }); if (o.no) txt(o.no, w - 24, 39, 24, { align: 'right', col: '#cfc8bb', f: 'JB', w: 500 });
  rows.forEach(([l, s, k = 1], i) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k); const yy = 104 + i * lh;
    fs(RR(20, yy - 32, 116, 44, 22), i === rows.length - 1 && o.redLast ? P.red : '#e9e3d6', 0); txt(l, 78, yy - 2, 22, { w: 900, align: 'center', col: i === rows.length - 1 && o.redLast ? P.fill : P.ink });
    txt(s, 156, yy, o.size || 26, {}); ctx.restore(); });
  ctx.restore(); return h;
}
function paperStack(x, y, n, label, o = {}) {   // the eval set: a stack of task cards
  for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(x + i * 5, y - i * 7); ctx.rotate(((i * 37) % 7 - 3) * 0.012); fs(RR(-110, -70, 220, 140, 8), '#fffaf0', 3); ctx.fillStyle = P.lgrey; for (let j = 0; j < 3; j++) ctx.fillRect(-80, -34 + j * 26, 150 - j * 30, 6); ctx.restore(); }
  if (label) txt(label, x + n * 2.5, y + 112, o.size || 30, { w: 900, align: 'center', col: o.col || P.ink });
}
function scoreBar(x, y, w, k, label, o = {}) {   // a horizontal score bar, k in 0..1
  const h = o.h || 40; fs(RR(x, y - h / 2, w, h, h / 2), '#ece6da', 3);
  if (k > 0) fs(RR(x, y - h / 2, Math.max(h, w * k), h, h / 2), o.col || '#3f8f4e', 0);
  if (label) txt(label, x - 20, y + 10, o.size || 28, { align: 'right', w: 700 });
  if (o.pct !== false) txt(Math.round(k * 100) + '%', x + w + 18, y + 10, o.size || 28, { f: 'JB', w: 700, col: o.col || '#2f6b3b' });
}
function runMarks(x, y, marks, k, o = {}) {   // a row of trial results ✓/✗, revealed one by one (k = how many shown)
  const d = o.d || 52; [...marks].forEach((m, i) => { if (i >= k) return; const ok = m === '1'; fs(E(x + i * d, y, 21, 21), ok ? '#3f8f4e' : P.red, 0); txt(ok ? '✓' : '✗', x + i * d, y + 9, 26, { w: 900, align: 'center', col: P.fill }); });
}
function spanBar(x, y, w, name, o = {}) {   // one span of a trace: a bar with its name, time and tokens
  const h = o.h || 46, col = o.err ? P.red : o.tool ? '#e8b33c' : '#7aa7c7';
  fs(RR(x, y - h / 2, w, h, 8), o.err ? '#fbe2dc' : P.fill, 3.5, o.err ? P.red : P.ink); ctx.fillStyle = col; ctx.fillRect(x + 3, y - h / 2 + 3, 10, h - 6);
  txt(name, x + 26, y + 9, o.size || 24, { f: o.f || SANS, w: 700, col: o.err ? P.red : P.ink });
  if (o.meta) txt(o.meta, x + w + 14, y + 8, 20, { col: P.soft });
}
function plane(x, y, s = 1, rot = 0) {   // a small line-art airplane
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot);
  const b = new Path2D(); b.moveTo(-90, 0); b.quadraticCurveTo(-90, -14, -70, -14); b.lineTo(70, -14); b.quadraticCurveTo(100, -12, 104, 0); b.quadraticCurveTo(100, 12, 70, 14); b.lineTo(-70, 14); b.quadraticCurveTo(-90, 14, -90, 0); fs(b, P.fill, 4);
  const w1 = new Path2D(); w1.moveTo(-10, -12); w1.lineTo(-40, -62); w1.lineTo(-20, -62); w1.lineTo(30, -12); fs(w1, P.fill, 4);
  const w2 = new Path2D(); w2.moveTo(-10, 12); w2.lineTo(-40, 62); w2.lineTo(-20, 62); w2.lineTo(30, 12); fs(w2, P.fill, 4);
  const tl = new Path2D(); tl.moveTo(-70, -14); tl.lineTo(-90, -46); tl.lineTo(-76, -46); tl.lineTo(-50, -14); fs(tl, P.fill, 4);
  for (let i = 0; i < 4; i++) fs(E(-30 + i * 22, -2, 5, 5), '#7aa7c7', 0); ctx.restore();
}
function tri3(x, y, r, labels, lit, o = {}) {   // the good / fast / cheap triangle
  const pts = [0, 1, 2].map(i => [x + r * Math.cos(-Math.PI / 2 + i * TAU / 3), y + r * Math.sin(-Math.PI / 2 + i * TAU / 3)]);
  const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); fs(p, '#fffaf0', 4);
  pts.forEach(([a, b], i) => { const on = lit[i]; fs(E(a, b, 62, 62), on ? P.red : P.fill, 4, on ? P.red : P.ink); txt(labels[i], a, b + 13, 36, { w: 900, align: 'center', col: on ? P.fill : P.ink }); });
}
function lockIcon(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = P.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -20, 20, Math.PI, 0); ctx.lineTo(20, 0); ctx.moveTo(-20, 0); ctx.lineTo(-20, -20); ctx.stroke(); fs(RR(-32, -4, 64, 50, 8), '#e8b33c', 4); fs(E(0, 18, 6, 6), P.ink, 0); ctx.restore(); }

// ---------- episode 7 · teardown props ----------
function folderIcon(x, y, s = 1, label, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tab = new Path2D(); tab.moveTo(-60, -40); tab.lineTo(-60, -52); tab.quadraticCurveTo(-60, -58, -54, -58); tab.lineTo(-18, -58); tab.lineTo(-8, -46); tab.lineTo(54, -46); tab.quadraticCurveTo(60, -46, 60, -40); tab.closePath();
  fs(tab, o.col || '#e8b33c', 3.5); fs(RR(-64, -42, 128, 86, 8), o.col2 || '#f3c95a', 3.5);
  if (label) txt(label, 0, 76, o.size || 20, { f: 'JB', w: 500, align: 'center', col: P.soft });
  ctx.restore();
}
function screwdriverHeld(ax, ay) {   // 黑白拿螺丝刀 (IP · ep7)
  ctx.save(); ctx.translate(ax + 8, ay - 20); ctx.rotate(0.55);
  fs(RR(-13, -10, 26, 64, 10), P.red, 3.5); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-4, -4, 3, 52); ctx.fillRect(4, -4, 3, 52);
  fs(RR(-4, -78, 8, 70, 2), '#b9b4aa', 3); fs(RR(-7, -90, 14, 14, 2), '#b9b4aa', 3); ctx.restore();
}
function magnifierHeld(ax, ay) { magnifier(ax + 26, ay - 70, 0.75, -0.4); }
function loopRing(x, y, r, t, nodes, o = {}) {   // the agent loop with labelled stations around it
  ctx.save(); ctx.strokeStyle = o.col || P.red; ctx.lineWidth = o.lw || 7; ctx.lineCap = 'round';
  const k = o.k ?? 1, n = nodes.length;
  ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.stroke();
  const sp = (o.spin ?? 1) * t * 0.9; const ang = -Math.PI / 2 + (sp % TAU);
  if (k >= 1 && o.dot !== false) fs(E(x + Math.cos(ang) * r, y + Math.sin(ang) * r, 12, 12), o.col || P.red, 0);
  ctx.restore();
  nodes.forEach((s, i) => { const a = -Math.PI / 2 + i * TAU / n, nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r; if (k < i / n) return;
    const w = ctx.measureText ? Math.max(120, s.length * (o.size || 28) * 1.05 + 36) : 160;
    fs(RR(nx - w / 2, ny - 30, w, 60, 30), o.hl === i ? P.red : P.fill, 4, o.hl === i ? P.red : P.ink);
    txt(s, nx, ny + 10, o.size || 28, { w: 900, align: 'center', col: o.hl === i ? P.fill : P.ink }); });
  if (o.center) txt(o.center, x, y + 14, o.csize || 40, { f: o.cf || SANS, w: 900, align: 'center', col: o.ccol || P.ink });
}
function crateGrid(x, y, cols, rows, cw, ch, t, k, o = {}) {   // a wall of module boxes
  let i = 0; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++, i++) {
    const kk = clamp(k * cols * rows - i); if (kk <= 0) continue; const bx = x + c * (cw + 8), by = y + r * (ch + 8);
    ctx.save(); ctx.globalAlpha *= kk; fs(RR(bx, by, cw, ch, 5), (i * 7) % 11 === 0 ? '#f3d9a8' : (i * 5) % 9 === 0 ? '#e7eef5' : P.fill, 2.5);
    ctx.fillStyle = P.lgrey; ctx.fillRect(bx + 6, by + ch / 2 - 2, cw * (0.35 + ((i * 13) % 5) / 10), 4); ctx.restore(); }
  if (o.hl) { const [c, r] = o.hl; const bx = x + c * (cw + 8), by = y + r * (ch + 8); fs(RR(bx - 4, by - 4, cw + 8, ch + 8, 7), P.red, 0); txt(o.hlLabel || 'core', bx + cw / 2, by + ch / 2 + 7, 18, { f: 'JB', w: 700, align: 'center', col: P.fill }); }
}
function epCard(x, y, w, ep, title, rows, t, t0, o = {}) {   // one station of the parts map: episode tag + parts with their file paths
  const lh = o.lh || 82, h = 110 + rows.length * lh;
  shadowRect(x, y, w, h, 14); fs(RR(x, y, w, h, 14), '#fffaf0', 4.5);
  fs(RR(x + 24, y - 28, 210, 56, 28), P.red, 0); txt(`第 ${ep} 集 · ${title}`, x + 129, y + 10, 28, { w: 900, align: 'center', col: P.fill });
  rows.forEach(([name, path, tt], i) => { if (t < tt - 0.1) return; const yy = y + 84 + i * lh; ctx.save(); ctx.globalAlpha *= eo(prog(t, tt - 0.1, .3));
    txt(name, x + 34, yy, 30, { w: 900 }); if (path) txt(path, x + 34, yy + 36, 21, { f: 'JB', w: 500, col: P.soft });
    ctx.restore(); });
  if (o.tick) { const k = prog(t, o.tick, .4); if (k > 0) { ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    const a = [x + w - 170, y + h / 2], b = [x + w - 125, y + h / 2 + 50], c = [x + w - 50, y + h / 2 - 70], u = clamp(k * 2), v = clamp(k * 2 - 1);
    ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); if (v > 0) ctx.lineTo(lerp(b[0], c[0], v), lerp(b[1], c[1], v)); ctx.stroke(); ctx.restore(); } }
  return h;
}
function balance(x, y, tilt, L, R) {   // a balance scale: L and R are draw callbacks at the two pans
  ctx.save(); ctx.translate(x, y); fs(RR(-10, -10, 20, 330, 6), P.ink, 0); fs(RR(-110, 310, 220, 22, 8), P.ink, 0);
  ctx.rotate(tilt); ctx.strokeStyle = P.ink; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-360, 0); ctx.lineTo(360, 0); ctx.stroke(); fs(E(0, 0, 18, 18), P.red, 0);
  [[-360, L], [360, R]].forEach(([px, fn]) => { ctx.save(); ctx.translate(px, 0); ctx.rotate(-tilt); ctx.lineWidth = 3; ctx.strokeStyle = P.ink; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-90, 110); ctx.moveTo(0, 0); ctx.lineTo(90, 110); ctx.stroke();
    const pan = new Path2D(); pan.moveTo(-120, 110); pan.lineTo(120, 110); pan.quadraticCurveTo(100, 150, 0, 150); pan.quadraticCurveTo(-100, 150, -120, 110); fs(pan, P.fill, 4); if (fn) fn(); ctx.restore(); });
  ctx.restore();
}
function codePages(t, t0, n, cx, cy, spread) {   // pages of code flying in and piling up (the flood)
  for (let i = 0; i < n; i++) { const ti = t0 + i * 0.12; if (t < ti) continue; const k = eo(prog(t, ti, .5)), sx = ((i * 97) % 13) / 13 - 0.5, sy = ((i * 53) % 11) / 11 - 0.5;
    ctx.save(); ctx.translate(cx + sx * spread * k + (1 - k) * 900 * (i % 2 ? 1 : -1), cy + sy * spread * 0.5 * k - (1 - k) * 300); ctx.rotate(sx * 0.6);
    fs(RR(-80, -100, 160, 200, 6), P.code.bg, 2.5); for (let j = 0; j < 8; j++) { ctx.fillStyle = [P.code.kw, P.code.fn, P.code.txt, P.code.str][(i + j) % 4]; ctx.globalAlpha *= 0.9; ctx.fillRect(-60 + (j % 3) * 10, -80 + j * 21, 70 + ((i * j) % 5) * 12, 7); }
    ctx.restore(); }
}
