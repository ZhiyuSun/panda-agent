// ---------- section 30 · the pre-launch checklist: 黑白 ticks it with a pen ----------
const ITEMS = [['循环会停', '最大轮数 · 预算上限', '1·2'], ['工具好用', '说明 · 校验 · 错误回传', '1'], ['故障安全', '重试 · 订单号 · 接着跑', '2·5'], ['有人把关', '危险操作确认 · 资料不当指令', '2·5'],
  ['记性可靠', '不撑爆 · 能改能删 · 带出处', '3'], ['接得可靠', '工具可信 · 代码进沙箱', '4'], ['能证明好用', '评测集 · 追踪', '6'], ['有人盯着', '速度 · 成本', '6']];
const SEG = [1, 2, 3, 5, 6, 7, 8, 9];   // the subtitle segment where each item starts
function tickMark(x, y, k) {   // a hand-drawn red tick, drawn in over k
  if (k <= 0) return; ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const a = [x - 16, y], b = [x - 4, y + 14], c = [x + 22, y - 20], u = clamp(k * 2), v = clamp(k * 2 - 1);
  ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); if (v > 0) ctx.lineTo(lerp(b[0], c[0], v), lerp(b[1], c[1], v)); ctx.stroke(); ctx.restore();
}
function tickAt(i) { const G = C.g, nx = i < 7 ? SEG[i + 1] : 10; return G[nx] - 0.45; }
function sceneList(t) {
  const G = C.g, out = 1 - prog(t, G[11] - 0.4, .4);
  if (out > 0) { ctx.save(); ctx.globalAlpha *= out;
    withPop(t, C.list - 0.3, 1230, 480, () => { const x = 620, y = 180, w = 1180, h = 90 + 8 * 72;
      shadowRect(x, y, w, h, 10); fs(RR(x, y, w, h, 10), '#fffaf0', 4.5); ctx.fillStyle = P.red; ctx.fillRect(x + 60, y + 2, 3, h - 4); tape(x + 140, y, 120, -0.2); tape(x + w - 140, y, 120, 0.2);
      txt('上线前的检查清单', x + 90, y + 60, 38, { f: 'ZK', w: 400 }); txt('六集串起来', x + w - 40, y + 58, 26, { align: 'right', col: P.soft });
      ITEMS.forEach(([a, b, ep], i) => { const t0 = G[SEG[i]] - 0.1; if (t < t0) return; const yy = y + 128 + i * 72;
        ctx.save(); ctx.globalAlpha *= eo(prog(t, t0, .3));
        fs(RR(x + 86, yy - 28, 40, 40, 8), P.fill, 3.5); txt(['一', '二', '三', '四', '五', '六', '七', '八'][i], x + 150, yy + 2, 30, { w: 900, col: P.red });
        txt(a, x + 200, yy + 2, 32, { w: 900 }); txt(b, x + 400, yy + 2, 28, { col: P.soft });
        fs(RR(x + w - 160, yy - 26, 120, 40, 20), ep.includes('6') ? '#fbe9e5' : '#ece6da', 0); txt('第 ' + ep + ' 集', x + w - 100, yy + 2, 20, { w: 900, align: 'center', col: ep.includes('6') ? P.red : P.soft });
        tickMark(x + 106, yy - 8, prog(t, tickAt(i), .35));
        ctx.restore(); }); });
    if (t > C.file - 0.2) withPop(t, C.file - 0.1, 1240, 880, () => { fs(RR(1030, 852, 420, 56, 28), P.code.bg, 0); txt('code/ep06-ship/CHECKLIST.md', 1240, 889, 22, { f: 'JB', w: 700, align: 'center', col: '#9bd08a' }); });
    ctx.restore(); }
  if (t > G[11] - 0.3) mnemonic(t, C.rhyme - 0.1, '上线前打勾，上线后盯着');
  // 黑白 holds a red marker; the paw taps forward on each tick
  let tap = 0; for (let i = 0; i < 8; i++) { const d = t - tickAt(i); if (d > 0 && d < 0.4) tap = Math.sin(d / 0.4 * Math.PI); }
  const done = t > tickAt(7) + 0.5;
  host(t, { armR: (t < G[11] - 0.3 ? POSE.point + 0.25 * tap : poseAt([[G[11] - 0.3, POSE.raise]], t)), armL: poseAt([[0, POSE.hip], [G[11] - 0.2, POSE.hip]], t),
    eyes: (done && !speaking(t)) || t > C.rhyme + 2 && !speaking(t) ? 'happy' : 'open', mouth: done ? 'grin' : 'smile', held: t < G[11] - 0.3 ? penHeld : null });
}
