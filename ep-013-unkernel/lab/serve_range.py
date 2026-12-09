import http.server, os, re, sys
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Accept-Ranges","bytes"); self.send_header("Cache-Control","no-store"); super().end_headers()
    def send_head(self):
        rng=self.headers.get("Range"); path=self.translate_path(self.path)
        if not rng or not os.path.isfile(path): return super().send_head()
        m=re.match(r"bytes=(\d+)-(\d*)",rng); size=os.path.getsize(path)
        s=int(m.group(1)); e=int(m.group(2)) if m.group(2) else size-1; e=min(e,size-1)
        f=open(path,"rb"); f.seek(s)
        self.send_response(206); self.send_header("Content-Type",self.guess_type(path))
        self.send_header("Content-Range",f"bytes {s}-{e}/{size}"); self.send_header("Content-Length",str(e-s+1)); self.end_headers()
        self.wfile.write(f.read(e-s+1)); f.close(); return None
H.extensions_map[".wasm"]="application/wasm"; H.extensions_map[".mjs"]="text/javascript"
http.server.ThreadingHTTPServer(("127.0.0.1",int(sys.argv[1])),lambda *a,**k:H(*a,directory=sys.argv[2],**k)).serve_forever()
