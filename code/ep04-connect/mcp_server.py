"""一个「MCP 式」的迷你工具服务器（演示原理用）。

真正的 MCP 也是用 JSON-RPC 消息，方法名也叫 tools/list、tools/call，但还有握手、版本协商、授权等很多细节。
这里只保留最核心的两件事：说出自己有哪些工具；收到调用请求就执行，把结果送回去。
真要写 MCP 服务器，请用官方 SDK（https://modelcontextprotocol.io）。

运行：python mcp_server.py calendar   （从标准输入读一行一条 JSON 请求，往标准输出写一行一条 JSON 回复）
"""
import json
import sys

SERVERS = {
    "calendar": {
        "list_events": ({"description": "查看某一天的日程安排。", "params": {"date": "日期，如 2026-12-14"}},
                        lambda a: {"events": [{"time": "10:00", "title": "周会"}, {"time": "15:00", "title": "客户电话"}]} if a.get("date") else {"error": "缺少 date"}),
        "create_event": ({"description": "在日历上新建一个日程。", "params": {"date": "日期", "time": "时间", "title": "标题"}},
                         lambda a: {"ok": True, "created": a}),
    },
    "expense": {
        "read_invoice": ({"description": "读取一张发票的抬头、金额和日期。", "params": {"invoice_id": "发票编号"}},
                         lambda a: {"title": "某某科技有限公司", "amount": 560, "date": "2026-12-08"}),
        "submit_expense": ({"description": "提交一张报销单。会真的提交，提交前须让员工确认。", "params": {"invoice_id": "发票编号", "note": "说明"}},
                           lambda a: {"ok": True, "expense_id": "EXP-2048"}),
    },
}


def handle(server, req):
    tools = SERVERS[server]
    if req.get("method") == "tools/list":
        result = {"tools": [{"name": n, **spec} for n, (spec, _) in tools.items()]}
    elif req.get("method") == "tools/call":
        name, args = req["params"]["name"], req["params"].get("arguments", {})
        if name not in tools:
            return {"jsonrpc": "2.0", "id": req.get("id"), "error": {"code": -32602, "message": f"没有工具 {name}"}}
        result = {"content": tools[name][1](args)}
    else:
        return {"jsonrpc": "2.0", "id": req.get("id"), "error": {"code": -32601, "message": "不支持的方法"}}
    return {"jsonrpc": "2.0", "id": req.get("id"), "result": result}


if __name__ == "__main__":
    server = sys.argv[1]
    for line in sys.stdin:
        if line.strip():
            print(json.dumps(handle(server, json.loads(line)), ensure_ascii=False), flush=True)
