"""用官方發行版 fieldcraft-cli 0.10.1（Linux x86_64）的 MCP 伺服器跑同一串指令，
當作瀏覽器 WASM 版的對照組。用法：python3 native_mcp.py <fieldcraft-cli 路徑> <script.json>
輸出：每個指令的 JSON 結果（solve.static 與 solve.probe）。"""
import json, subprocess, sys, time

def call(cli, cmds):
    msgs = [
        {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "oss-explorer-lab", "version": "1"}}},
        {"jsonrpc": "2.0", "method": "notifications/initialized"},
        {"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "batch", "arguments": {"commands": [{"command": c["command"], "params": c.get("params", {})} for c in cmds]}}},
    ]
    t = time.perf_counter()
    p = subprocess.run([cli, "mcp", "--headless"], input="\n".join(json.dumps(m) for m in msgs) + "\n", capture_output=True, text=True, timeout=600)
    ms = (time.perf_counter() - t) * 1000
    for line in p.stdout.splitlines():
        d = json.loads(line)
        if d.get("id") == 2:
            return d, ms
    raise RuntimeError(p.stderr[-2000:])

if __name__ == "__main__":
    d, ms = call(sys.argv[1], json.load(open(sys.argv[2])))
    print(json.dumps({"wall_ms": ms, "response": d}))
