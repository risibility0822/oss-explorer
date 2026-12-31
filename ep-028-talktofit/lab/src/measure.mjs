// 684 個動作全部比一遍：①解壓後的身體跟原檔差多少公釐 ②每種錯誤示範跟正確姿勢最多差多少公分
// 用法：node measure.bundle.mjs <repo>/data <本集>/data <第幾份> <共幾份>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { Skin } from 'talktofit-player/skin'
import { Asset, readClip } from 'talktofit-player/asset'
import { unpack, toAsset } from './unpack.js'
const [src, dst, part, parts, out] = process.argv.slice(2)
const buf = (p) => { const b = readFileSync(p); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) }
const gz = (p) => new Uint8Array(gunzipSync(readFileSync(p)))
const catalog = JSON.parse(readFileSync(`${src}/catalog.json`))
const base = unpack(gz(`${dst}/rigs/body-grip-male.gz`)), A = {}, B = {}
const rigA = (n) => (A[n] ??= new Asset(JSON.parse(readFileSync(`${src}/rigs/${n}.json`)), buf(`${src}/rigs/${n}.bin`)))
const rigB = (n) => (B[n] ??= toAsset(n === 'body-grip-male' ? base : unpack(gz(`${dst}/rigs/${n}.gz`), base)))
const res = []
const dist = (a, b, step = 3) => { let m = 0; for (let i = 0; i < a.length; i += step) m = Math.max(m, Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2])); return m }
catalog.forEach((x, i) => {
  if (i % parts != part) return
  const ca = readClip(buf(`${src}/clips/${x.id}-male.bin`)), cb = toAsset(unpack(gz(`${dst}/clips/${x.id}.gz`)))
  const sa = new Skin(ca, rigA(ca.header.rig)), sb = new Skin(cb, rigB(cb.header.rig))
  let err = 0
  if (Buffer.compare(Buffer.from(sa.indices.buffer), Buffer.from(sb.indices.buffer))) throw new Error('三角形不同 ' + x.id)
  for (const mode of ['good', ...sa.modes]) for (const t of [0, 0.31, 0.62, 0.93]) {
    const f = Math.floor(t * sa.frames); sa.pose(f, { [mode]: 1 }); sb.pose(f, { [mode]: 1 })
    err = Math.max(err, dist(sa.points, sb.points), dist(sa.ends, sb.ends), sa.bar.distanceTo(sb.bar))
  }
  sa.pose(0); const first = sa.points.slice(); let move = 0
  const gaps = {}
  for (let k = 0; k < 16; k++) {
    const f = Math.round(k * sa.frames / 16); sa.pose(f, { good: 1 }); const good = sa.points.slice(); move = Math.max(move, dist(first, good, 30))
    for (const m of x.mistakes) if (m.id !== 'tempo') { sa.pose(f, { [m.id]: 1 }); gaps[m.id] = Math.max(gaps[m.id] ?? 0, dist(good, sa.points, 30)) }
  }
  res.push({ id: x.id, errMm: +(err * 1000).toFixed(3), moveCm: +(move * 100).toFixed(1), gaps: Object.fromEntries(Object.entries(gaps).map(([k, v]) => [k, +(v * 100).toFixed(1)])) })
})
writeFileSync(out, JSON.stringify(res))
