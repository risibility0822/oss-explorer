// 用原專案的 ExercisePlayer 拍照。播放器原始碼一行沒改；資料改從 pack.py 的小檔讀。
import { ExercisePlayer } from 'talktofit-player/index'
import { readClip } from 'talktofit-player/asset'
import { unpack, toAsset } from './unpack.js'
export const VERSION = '2.4.1'

async function bytes(url) {
  let r
  for (let i = 0; i < 3; i++) { try { r = await fetch(url); if (r.ok) break } catch (e) { if (i === 2) throw e } await new Promise((k) => setTimeout(k, 400 * (i + 1))) }
  if (!r?.ok) throw new Error(`抓不到 ${url}`)
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
}
const store = new Map()
const once = (key, make) => { let p = store.get(key); if (!p) { p = make(); store.set(key, p); p.catch(() => store.delete(key)) } return p }
const BASE = 'body-grip-male'

export function createPlayer(canvas, base, options) {
  const player = new ExercisePlayer(canvas, { data: base, ...options }), lib = player.library
  const rawRig = (n) => once('raw' + n, async () => unpack(await bytes(`${base}/rigs/${n}.gz`), n === BASE ? undefined : await rawRig(BASE)))
  lib.clip = (id) => once('c' + id, async () => toAsset(unpack(await bytes(`${base}/clips/${id}.gz`))))
  lib.rig = (n) => once('r' + n, async () => toAsset(await rawRig(n)))
  lib.equipment = (n) => once('e' + n, async () => toAsset(unpack(await bytes(`${base}/equipment/${n}.gz`))))
  return player
}

const far = (a, b) => { let d = 0; for (let n = 0; n < a.length; n += 30) d = Math.max(d, Math.hypot(a[n] - b[n], a[n + 1] - b[n + 1], a[n + 2] - b[n + 2])); return d }
/** 跟第一格差最多的那一格。 */
export function farthest(skin, steps = 24) {
  skin.pose(0); const a = skin.points.slice(); let best = [0, 0]
  for (let k = 1; k < steps; k++) { const f = Math.round(k * skin.frames / steps) % skin.frames; skin.pose(f); const d = far(a, skin.points); if (d > best[1]) best = [f, d] }
  return best
}
/** 錯的和對的差最多的那一格（做法取自原專案 web/src/sheet.ts）。 */
export function worst(skin, id, steps = 16) {
  let best = [0, -1]
  for (let k = 0; k < steps; k++) { const f = Math.round(k * skin.frames / steps); skin.pose(f, { good: 1 }); const a = skin.points.slice(); skin.pose(f, { [id]: 1 }); const d = far(a, skin.points); if (d > best[1]) best = [f, d] }
  return best
}

export class Studio {
  constructor(base, accent) {
    this.canvas = Object.assign(document.createElement('canvas'), { ariaHidden: 'true' })
    this.canvas.style.cssText = 'position:fixed;left:-2000px;top:0;width:300px;height:340px;pointer-events:none'
    document.body.append(this.canvas)
    this.p = createPlayer(this.canvas, base, { accent, background: 0xffffff }); this.p.running = false
    this.p.renderer.setPixelRatio(2); this.line = Promise.resolve(); this.plans = new Map()
  }
  /** 一次只拍一張，排隊。 */
  queue(job) { const r = this.line.then(job); this.line = r.catch(() => {}); return r }
  async open(x) {
    const p = this.p
    if (this.now !== x.id) { this.now = null; p.running = false; await p.load(x.id, 'male', x.m.map((m) => m[1])); p.running = false; p.resize(); this.now = x.id }
    return p.loaded.skin
  }
  frame(f, weights, view, mistake = null, wrong = false) {
    const p = this.p
    Object.assign(p, { mistake, wrong, change: null, move: null, weights, clock: f })
    p.repaint(); p.draw(); p.look(p.view(view)); p.renderer.render(p.scene, p.camera)
  }
  blob(type = 'image/jpeg', q = 0.86) { return new Promise((ok, no) => { const c = document.createElement('canvas'); c.width = this.canvas.width; c.height = this.canvas.height; c.getContext('2d').drawImage(this.canvas, 0, 0); c.toBlob((b) => (b ? ok(b) : no(new Error('瀏覽器存不出圖片'))), type, q) }) }
  shoot(x, mistake, from) {
    return this.queue(async () => {
      const skin = await this.open(x), h = skin.clip.header, cam = from ? { ...h.camera, from } : h.camera
      const plan = this.plans.get(x.id) ?? { far: farthest(skin), bad: {} }; this.plans.set(x.id, plan)
      const out = { move: plan.far[1], start: null, end: null, wrong: null, right: null, gap: 0 }
      this.frame(0, { good: 1 }, cam); out.start = await this.blob()
      if (plan.far[1] > 0.05) { this.frame(plan.far[0], { good: 1 }, cam); out.end = await this.blob() }
      if (mistake) {
        const [id, region] = mistake, [f, gap] = (plan.bad[id] ??= worst(skin, id)), guide = h.guides?.[id] ?? cam
        out.gap = gap
        this.frame(f, { [id]: 1 }, guide, { id, region }, true); out.wrong = await this.blob()
        this.frame(f, { good: 1 }, guide, { id, region }, false); out.right = await this.blob()
      }
      return out
    })
  }
  /** 會動的長條圖：由上到下一格一格。 */
  strip(x, from, w = 220, h = 249) {
    return this.queue(async () => {
      const skin = await this.open(x), cam = from ? { ...skin.clip.header.camera, from } : skin.clip.header.camera
      const seconds = skin.frames / skin.clip.header.fps, n = Math.max(10, Math.min(40, Math.round(seconds * 8)))
      const c = document.createElement('canvas'); c.width = w; c.height = h * n
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'
      for (let i = 0; i < n; i++) { this.frame(Math.floor(i * skin.frames / n), { good: 1 }, cam); g.drawImage(this.canvas, 0, h * i, w, h) }
      return { n, seconds, src: c.toDataURL('image/jpeg', 0.8) }
    })
  }
}
