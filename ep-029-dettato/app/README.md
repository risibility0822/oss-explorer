# app/

- `dettato-w8.onnx`、`front.json`：改自 [Dettato](https://github.com/kobimusic/dettato) 2.0.1 的第一個模型（transcriber）。改了什麼：轉成 ONNX 格式、權重改存 8 位元、濾波器參數另存成 JSON。Copyright 2026 KobiMusic，Apache-2.0，見 `LICENSE-dettato.txt`、`NOTICE-dettato.txt`。
- `engine.js`、`worker.js`：照 Dettato 2.0.1 的前後處理用 JavaScript 重寫，同樣是 Apache-2.0。
- 運算引擎是 ONNX Runtime Web 1.31.1（MIT）。
