"""用原型同一份引擎和畫圖程式產生頁面上的圖（../fig-*.webp）。需要先在集資料夾開靜態伺服器：python3 -m http.server 8123"""
import base64, io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
JS = """async ([text,size,w,h,mm,upto,color]) => {
  const L = await import('/app/lib.js'), k = 2, c = document.createElement('canvas'); c.width = w*k; c.height = h*k; const x = c.getContext('2d'); x.scale(k,k);
  if (!window.__w) { window.__w = new Worker('/app/worker.js',{type:'module'}); window.__c = (op,arg)=>new Promise((a,b)=>{window.__w.onmessage=({data})=>data.err?b(data.err):a(data.ok);window.__w.postMessage({id:1,op,arg})}); window.__f=(await window.__c('init')).fonts[0]; }
  const d = await window.__c('plan',{text,size,font:window.__f,fabric:'standard',hoop:[180,130],color}), [a,b,e,f] = d.bounds;
  L.paintCloth(x,w,h,L.cloth(color),5); L.sew(x,d,color,mm,w/2-(a+e)/2*mm,h/2-(b+f)/2*mm,0,upto<=1?Math.round(d.pts.length/2*upto):upto,true);
  return [c.toDataURL('image/png'), d.stitches]; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto("http://localhost:8123/lab/README.md")
    for name, *a in [("small", "詹", 9, 360, 300, 14, 1, "#feba35"), ("large", "詹", 14, 360, 300, 14, 1, "#feba35"),
                     ("step1", "一", 26, 360, 130, 10.5, 0.16, "#feba35"), ("step2", "一", 26, 360, 130, 10.5, 0.45, "#feba35"), ("step3", "一", 26, 360, 130, 10.5, 1, "#feba35"), ("tofu", "𠮷", 20, 360, 300, 9, 1, "#feba35")]:
        u, n = pg.evaluate(JS, a)
        Image.open(io.BytesIO(base64.b64decode(u.split(",")[1]))).convert("RGB").save(Path("..") / f"fig-{name}.webp", quality=84, method=6); print(name, n)
    b.close()
