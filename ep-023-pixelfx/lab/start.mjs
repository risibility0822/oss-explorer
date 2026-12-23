// 用法：node start.mjs 你的圖.png（邊長約 42 像素、背景透明），會寫出 burning.png
import { readFileSync, writeFileSync } from "node:fs";
import { PNG } from "pngjs";
import { createFrame, createFx, composite } from "pixelfx";
import * as burning from "pixelfx/fx/status/burning";

const img = PNG.sync.read(readFileSync(process.argv[2])), { width: w, height: h } = img;
const pixels = new Uint32Array(new Uint8Array(img.data).buffer);          // 每一格的顏色
const mask = { w, h, data: Uint8Array.from(pixels, (c) => (c >>> 24 > 127 ? 1 : 0)) };
pixels.forEach((c, i) => (pixels[i] = mask.data[i] ? (c | 0xff000000) >>> 0 : 0));
const actor = { mask, pixels, w, h, k: 2, x: -(w >> 1), y: -h, head: [0, -h], chest: [0, -h >> 1] };

const frame = createFrame(64, 64), fx = createFx(burning, { x: 32, y: 60, actor });
fx.update(0.2);                                                          // 播到第 0.2 秒
fx.draw(frame, "back");
pixels.forEach((c, i) => c && (frame.color[(60 - h + ((i / w) | 0)) * 64 + 32 - (w >> 1) + (i % w)] = c));
fx.draw(frame, "front");
const out = new PNG({ width: 64, height: 64 });
composite(frame, out.data);
writeFileSync("burning.png", PNG.sync.write(out));
