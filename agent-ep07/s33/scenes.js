// ---------- section 33 · the parts map: walk along Codex's folders, one station per episode ----------
const ST = [[900], [2900], [4900], [6900], [8900], [10900]];
const at_ = i => ST[i][0] - 600;
const PATH = () => { const G = C.g; return [[0, at_(0), 0], [G[2] - 0.4, at_(1), 1.8], [G[7] - 0.4, at_(2), 1.8], [G[10] - 0.4, at_(3), 1.8], [G[12] - 0.4, at_(4), 1.8], [G[14] - 0.4, at_(5), 1.8]]; };
function pathAt(t) {
  const K = PATH(); let x = K[0][1], step = 0;
  for (let i = 1; i < K.length; i++) { const [t0, x1, d] = K[i], x0 = K[i - 1][1]; if (t < t0) break; const u = clamp((t - t0) / d); x = lerp(x0, x1, eio(u)); if (u > 0 && u < 1) step = (t - t0) * 15 + 0.01; }
  return { x, step };
}
function sceneMap(t) {
  const G = C.g, me = pathAt(t), fade = 1 - prog(t, C.all - 0.4, .4), W = i => ST[i][0];
  ctx.save(); ctx.globalAlpha *= fade; ctx.translate(-me.x, 0);
  // the road: a dashed path along the floor with six milestones
  ctx.save(); ctx.setLineDash([18, 16]); ctx.strokeStyle = P.lgrey; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(W(0) - 300, 820); ctx.lineTo(W(5) + 1300, 820); ctx.stroke(); ctx.restore();
  withPop(t, C.list - 0.2, W(0) + 500, 170, () => txt('拿着前六集的清单，在 Codex 里一个一个找', W(0) + 500, 180, 34, { w: 900, align: 'center' }));
  const R = (rows) => rows;
  epCard(W(0) + 60, 240, 1120, 1, '工具', [['执行命令', 'core/src/tools/handlers/  · shell、unified_exec', C.a1], ['改文件', 'apply_patch', C.a2], ['看图片', 'view_image', C.a3], ['每个工具：名字 · 说明 · 参数格式', 'tools/handlers/*_spec.rs', C.a4]], t, 0, { tick: G[2] - 1.6 });
  if (t > C.b0 - 0.6) epCard(W(1) + 60, 200, 1120, 2, '保险', [
    ['审批：不受信任 · 模型自己判断 · 完全不问', 'protocol/src/protocol.rs  · AskForApproval', C.b1], ['沙箱：只读 · 只能写当前项目 · 完全放开', 'SandboxPolicy  · linux-sandbox / seatbelt / windows-sandbox', C.b2],
    ['在沙箱里被拦住 → 问你要不要放开再跑', 'core/src/tools/orchestrator.rs', C.b3], ['请求失败自动重试，等待越来越长', 'async-utils/src/backoff.rs  · 200ms 起，每次翻倍', C.b4], ['审查员：另一个模型按风险规则先审', 'core/src/guardian/', C.b5]], t, 0, { tick: G[7] - 1.6, lh: 92 });
  if (t > C.c0 - 0.6) epCard(W(2) + 60, 240, 1120, 3, '记性', [['AGENTS.md：写给它的说明书', 'core/src/agents_md.rs  · 根目录 → 当前目录，依次拼接，默认上限 32 KiB', C.c1], ['压缩上下文：写一份交接摘要', 'prompts/templates/compact/prompt.md  · 做到哪了、还剩什么', C.c2]], t, 0, { tick: G[10] - 1.6, lh: 110 });
  if (t > C.d0 - 0.6) epCard(W(3) + 60, 240, 1120, 4, '连接', [['接 MCP 服务器', 'codex-mcp/ · rmcp-client/', C.d1], ['读 SKILL.md 技能包', 'skills/', C.d2], ['工具太多：用搜索按需找出来', 'tool_search  · 对延后加载的工具做搜索', C.d3]], t, 0, { tick: G[12] - 1.6, lh: 96 });
  if (t > C.e0 - 0.6) epCard(W(4) + 60, 240, 1120, 5, '分工', [['更新计划，一步一步打勾', 'update_plan', C.e1], ['派出子 Agent、发消息、关掉', 'spawn_agent · send_input · close_agent', C.e2], ['停下来问你', 'request_user_input', C.e3]], t, 0, { tick: G[14] - 1.6, lh: 96 });
  if (t > C.f0 - 0.6) epCard(W(5) + 60, 240, 1120, 6, '上线', [['每次会话按顺序记成一个文件', 'rollout/  · JSONL，放在 sessions 目录', C.f1], ['接了 OpenTelemetry', 'otel/', C.f2], ['互不相干的工具调用，同时跑', 'core/src/tools/parallel.rs', C.f3]], t, 0, { tick: C.all - 1.6, lh: 96 });
  ctx.restore();
  if (t > C.all - 0.3 && t < G[17] - 0.2) {
    withPop(t, C.all - 0.2, 1210, 220, () => txt('六集的零件，全在这里', 1210, 230, 46, { w: 900, align: 'center' }));
    ['工具', '保险', '记性', '连接', '分工', '上线'].forEach((s, i) => withPop(t, C.all + i * 0.2, 0, 0, () => { const x = 660 + (i % 3) * 380, y = 330 + Math.floor(i / 3) * 190;
      fs(RR(x, y, 330, 150, 16), P.fill, 4); txt(`第 ${i + 1} 集`, x + 30, y + 50, 24, { col: P.soft }); txt(s, x + 30, y + 112, 44, { w: 900 }); txt('✓', x + 280, y + 105, 60, { w: 900, align: 'center', col: P.red }); }));
    if (t > C.finer - 0.1) withPop(t, C.finer, 1210, 760, () => txt('每一样，都做得比我们的版本更细、更结实', 1210, 770, 32, { f: 'ZK', w: 400, align: 'center', col: P.red }));
  }
  if (t > G[17] - 0.3) mnemonic(t, C.rhyme - 0.1, '拿着清单找零件，找到一样，打一个勾');
  const walking = me.step > 0;
  host(t, { step: me.step, armR: walking ? POSE.hang : poseAt([[0, POSE.raise], [C.a1, POSE.point], [C.all - 0.3, POSE.raise], [C.finer, POSE.hip], [G[17] - 0.2, POSE.raise]], t),
    armL: walking ? POSE.hang : poseAt([[0, POSE.hip]], t), eyes: t > C.finer + 0.5 && !speaking(t) ? 'happy' : 'open', held: walking || t > C.all - 0.3 ? null : screwdriverHeld });
}
