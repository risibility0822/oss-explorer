// pack.py 的解碼：還原成原專案播放器吃的 Asset（同樣的欄位、同樣的型別）。
import { Asset } from 'talktofit-player/asset'

const planes = (b, o, n) => { const v = new Int16Array(n); for (let i = 0; i < n; i++) v[i] = b[o + i] | (b[o + n + i] << 8); return v }

/** 差值還原：v 依「欄」排列（每欄 rows 個），回傳依「列」排列的 Int16Array。 */
function undelta(v, cols) {
  const rows = v.length / cols, out = new Int16Array(v.length)
  for (let c = 0; c < cols; c++) for (let r = 0, last = 0; r < rows; r++) out[r * cols + c] = last = (last + v[c * rows + r]) << 16 >> 16
  return out
}

function pose(v, m) {
  const out = new Float32Array(m.n)
  for (let k = 0, i = 0; k < m.n; k += 12, i += 7) {
    let [x, y, z, w] = [v[i], v[i + 1], v[i + 2], v[i + 3]]
    const l = Math.hypot(x, y, z, w); x /= l; y /= l; z /= l; w /= l
    out[k] = 1 - 2 * (y * y + z * z); out[k + 1] = 2 * (x * y - z * w); out[k + 2] = 2 * (x * z + y * w); out[k + 3] = v[i + 4] / m.t
    out[k + 4] = 2 * (x * y + z * w); out[k + 5] = 1 - 2 * (x * x + z * z); out[k + 6] = 2 * (y * z - x * w); out[k + 7] = v[i + 5] / m.t
    out[k + 8] = 2 * (x * z - y * w); out[k + 9] = 2 * (y * z + x * w); out[k + 10] = 1 - 2 * (x * x + y * y); out[k + 11] = v[i + 6] / m.t
  }
  return out
}

const scale = (v, s) => Float32Array.from(v, (x) => x * s)

/** bytes：解壓後的內容。base：共用骨架（只有骨架的變體需要）。 */
export function unpack(bytes, base) {
  const size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true)
  const { a, ...header } = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)))
  const arrays = {}
  let o = 4 + size
  for (const [key, m] of Object.entries(a)) {
    if (m.e === 'b') { arrays[key] = bytes.slice(o, o + m.n); o += m.n; continue }
    if (m.e === 'n') {
      const rows = m.n / 3, f = new Float32Array(m.n)
      for (let r = 0; r < rows; r++) {
        const p = [0, 1, 2].map((c) => bytes[o + c * rows + r] << 24 >> 24), l = Math.hypot(...p) || 1
        for (let c = 0; c < 3; c++) f[3 * r + c] = p[c] / l
      }
      arrays[key] = f; o += m.n; continue
    }
    const n = m.e === 'pose' ? m.n / 12 * 7 : m.n, v = planes(bytes, o, n)
    o += 2 * n
    if (m.e === 'pose') arrays[key] = pose(undelta(v, 7 * m.j), m)
    else if (m.e === 'f') arrays[key] = scale(undelta(v, m.w), m.s)
    else if (m.e === 'u') arrays[key] = new Uint16Array(undelta(v, 1).buffer)
    else if (m.e === 'bind') {
      let b
      if (!base) b = undelta(v, 4)
      else {
        const rows = n / 4, where = new Map(), { arrays: A, header: H } = base
        b = new Int16Array(n)
        for (let i = 0, c = 0; i < A.spans.length; i++) for (let j = 0; j < A.spans[i]; j++, c++) where.set(i + H.joints[A.bones[c]], c)
        for (let i = 0, c = 0; i < arrays.spans.length; i++) for (let j = 0; j < arrays.spans[i]; j++, c++) {
          const at = where.get(i + header.joints[arrays.bones[c]])
          for (let k = 0; k < 4; k++) b[4 * c + k] = v[k * rows + c] + (at === undefined ? 0 : A.raw[4 * at + k])
        }
      }
      arrays.raw = b; arrays[key] = scale(b, m.s)
    }
  }
  if (base) for (const k of ['weld', 'uv', 'indices']) arrays[k] = base.arrays[k]
  return { header, arrays }
}

/** 併成一塊記憶體，交給原專案的 Asset。 */
export function toAsset({ header, arrays }) {
  const layout = {}
  let end = 0
  for (const [k, v] of Object.entries(arrays)) { if (k === 'raw') continue; layout[k] = [end, v.byteLength]; end = (end + v.byteLength + 15) & ~15 }
  const all = new Uint8Array(end)
  for (const [k, [at]] of Object.entries(layout)) all.set(new Uint8Array(arrays[k].buffer, arrays[k].byteOffset, arrays[k].byteLength), at)
  return new Asset({ ...header, layout }, all.buffer)
}
