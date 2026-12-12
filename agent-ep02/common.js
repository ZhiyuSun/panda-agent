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
