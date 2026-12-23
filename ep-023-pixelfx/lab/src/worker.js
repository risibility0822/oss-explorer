import { makeActor, fit, renderFrames, hardAlpha, LIMITS } from "./sticker.js";
import { SET, RAMPS } from "./set.js";
let job = 0;
onmessage = async ({ data: m }) => {
  const mine = ++job, actor = makeActor(m.image);
  if (!actor) return postMessage({ run: m.run, empty: true });
  for (const key of m.keys) {
    if (mine !== job) return;
    const s = SET.find((x) => x.key === key), opts = { seconds: s.seconds, palette: RAMPS[m.ramps?.[key]] ?? undefined };
    try {
      const g = fit(s.mod, actor, LIMITS[m.target], opts);
      const still = renderFrames(s.mod, actor, { ...opts, fps: 10, hold: 0 }), mid = hardAlpha(still.frames[Math.floor(still.frames.length * 0.3)], still.size);
      postMessage({ run: m.run, key, bytes: g.bytes, ok: g.ok, frames: g.frames, fps: g.fps, colors: g.colors, seconds: g.seconds, still: mid, size: still.size });
    } catch (e) { postMessage({ run: m.run, key, error: String(e.message ?? e) }); }
    await new Promise((r) => setTimeout(r));     // 讓出一下，才收得到「換圖了」
  }
  if (mine === job) postMessage({ run: m.run, done: true });
};
