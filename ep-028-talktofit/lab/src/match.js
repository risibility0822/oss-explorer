// 課表文字 → 動作。沒有網路、沒有 AI：別名表＋字詞重疊分數。
const SIMP = { 卧: '臥', 铃: '鈴', 杠: '槓', 杆: '槓', 哑: '啞', 壶: '壺', 举: '舉', 划: '划', 弯: '彎', 头: '頭', 体: '體', 单: '單', 双: '雙', 侧: '側', 抬: '抬', 卷: '捲', 仰: '仰', 俯: '俯', 撑: '撐', 腿: '腿', 弹: '彈', 带: '帶', 机: '機', 滑: '滑', 轮: '輪', 绳: '繩', 坐: '坐', 站: '站', 飞: '飛', 鸟: '鳥', 髋: '髖', 桥: '橋', 农: '農', 夹: '夾', 伸: '伸', 硬: '硬', 牵: '牽', 组: '組', 个: '個', 钟: '鐘', 引: '引', 向: '向', 弓: '弓', 箭: '箭', 罗: '羅', 马: '馬', 亚: '亞', 尔: '爾', 战: '戰', 脸: '臉' }
const ZH = [['史密斯機', '史密斯'], ['繩索機', '滑輪'], ['繩索下拉', '滑輪下拉'], ['繩索夾胸', '滑輪夾胸'], ['繩索飛鳥', '滑輪夾胸'], ['繩索划船', '滑輪划船'], ['trx', '懸吊帶'], ['TRX', '懸吊帶'], ['後箭步蹲', '後弓箭步'], ['單腳', '單腿'], ['相樸', '相撲'], ['側邊', '側'], ['側面', '側'], ['纜繩', '滑輪'], ['鋼索', '滑輪'], ['俯臥撐', '伏地挺身'], ['掌上壓', '伏地挺身'], ['平板支撐', '棒式'], ['硬拉', '硬舉'], ['推肩', '肩推'], ['肩上推舉', '肩推'], ['過頭推舉', '肩推'], ['弓步蹲', '弓箭步'], ['箭步蹲', '弓箭步'], ['弓步', '弓箭步'], ['箭步', '弓箭步'], ['弓弓箭步', '弓箭步'], ['杯式深蹲', '高腳杯深蹲'], ['酒杯深蹲', '高腳杯深蹲'], ['面拉', '臉拉'], ['拉力帶', '彈力帶'], ['阻力帶', '彈力帶'], ['曲槓', 'W槓'], ['平躺', '仰臥'], ['伏地起身', '伏地挺身'], ['單臂', '單手'], ['二頭肌', '二頭'], ['三頭肌', '三頭'], ['小腿提踵', '提踵'], ['踮腳', '提踵'], ['抬臀', '橋式'], ['臀橋', '橋式'], ['壺鈴擺蕩', '壺鈴擺盪'], ['壺鈴甩盪', '壺鈴擺盪'], ['曲腿', '腿彎舉'], ['腿屈伸', '腿伸展'], ['腿後勾', '腿彎舉'], ['腿勾', '腿彎舉'], ['上胸', '上斜'], ['高位下拉', '滑輪下拉'], ['滑輪滑輪', '滑輪']]
const EN = { db: 'dumbbell', dbs: 'dumbbell', bb: 'barbell', kb: 'kettlebell', kbs: 'kettlebell', bw: 'bodyweight', rdl: 'romanian deadlift', sldl: 'stiff leg deadlift', dl: 'deadlift', bp: 'bench press', bench: 'bench', sq: 'squat', ohp: 'overhead press', cgbp: 'close grip bench press', bss: 'bulgarian split squat', trx: 'suspension', tri: 'tricep', delt: 'delt', lat: 'lat', pullup: 'pull up', chinup: 'chin up', pushup: 'push up', situp: 'sit up', stepup: 'step up', pressup: 'push up', pulldown: 'pulldown', '1': 'single', one: 'single', flat: '', flye: 'fly', ez: 'ez', kneeling: 'kneeling', triceps: 'tricep', biceps: 'bicep', lateral: 'lateral', side: 'side', with: '', the: '', a: '', and: '', of: '', on: '', to: '', in: '' }
// 沒寫器材的簡稱：[動作, 預設時假設了什麼]。第二欄有字就會在卡片上請使用者確認。
const ALIAS = {
  臥推: ['barbell-bench-press', '槓鈴'], 'bench press': ['barbell-bench-press', '槓鈴'], bench: ['barbell-bench-press', '槓鈴'],
  上斜臥推: ['barbell-incline-bench-press', '槓鈴'], 'incline bench press': ['barbell-incline-bench-press', '槓鈴'], 'incline bench': ['barbell-incline-bench-press', '槓鈴'], 'incline press': ['dumbbell-incline-bench-press', '啞鈴'], 下斜臥推: ['decline-barbell-bench-press', '槓鈴'],
  硬舉: ['barbell-deadlift', '槓鈴'], deadlift: ['barbell-deadlift', '槓鈴'], 傳統硬舉: ['barbell-deadlift', '槓鈴'],
  羅馬尼亞硬舉: ['barbell-romanian-deadlift', '槓鈴'], 'romanian deadlift': ['barbell-romanian-deadlift', '槓鈴'], 直腿硬舉: ['barbell-stiff-leg-deadlifts', '槓鈴'],
  肩推: ['standing-dumbbell-overhead-press', '啞鈴'], 'overhead press': ['barbell-overhead-press', '槓鈴'], 'military press': ['barbell-overhead-press', '槓鈴'], 'shoulder press': ['dumbbell-seated-overhead-press', '坐姿啞鈴'], 啞鈴肩推: ['standing-dumbbell-overhead-press', '站姿'],
  划船: ['barbell-bent-over-row', '槓鈴'], row: ['barbell-bent-over-row', '槓鈴'], 俯身划船: ['barbell-bent-over-row', '槓鈴'], 'bent over row': ['barbell-bent-over-row', '槓鈴'], 'barbell row': ['barbell-bent-over-row', ''], 槓鈴划船: ['barbell-bent-over-row', ''], 啞鈴划船: ['dumbbell-single-arm-row', '單手'], 'dumbbell row': ['dumbbell-single-arm-row', '單手'], 坐姿划船: ['machine-seated-cable-row', '滑輪'], 'seated row': ['machine-seated-cable-row', '滑輪'], 'cable row': ['machine-seated-cable-row', ''], 滑輪划船: ['machine-seated-cable-row', ''],
  二頭彎舉: ['dumbbell-curl', '啞鈴'], 彎舉: ['dumbbell-curl', '啞鈴'], 啞鈴彎舉: ['dumbbell-curl', ''], curl: ['dumbbell-curl', '啞鈴'], 'bicep curl': ['dumbbell-curl', '啞鈴'], 錘式彎舉: ['dumbbell-hammer-curl', ''], 'hammer curl': ['dumbbell-hammer-curl', ''], 牧師椅彎舉: ['ez-bar-preacher-curl', 'W槓'],
  三頭下壓: ['cable-bar-pushdown', '直槓'], pushdown: ['cable-bar-pushdown', '直槓'], 'tricep pushdown': ['cable-bar-pushdown', '直槓'], 繩索下壓: ['cable-rope-pushdown', ''], 繩索三頭下壓: ['cable-rope-pushdown', ''], 碎顱者: ['ez-bar-skullcrusher', 'W槓'], 'skull crusher': ['ez-bar-skullcrusher', 'W槓'], skullcrusher: ['ez-bar-skullcrusher', 'W槓'],
  側平舉: ['dumbbell-lateral-raise', '啞鈴'], 'lateral raise': ['dumbbell-lateral-raise', '啞鈴'], 'side raise': ['dumbbell-lateral-raise', '啞鈴'], 前平舉: ['dumbbell-front-raise', '啞鈴'], 'front raise': ['dumbbell-front-raise', '啞鈴'], 飛鳥: ['dumbbell-chest-fly', '啞鈴'], 後三角飛鳥: ['dumbbell-rear-delt-fly', '啞鈴'], 反向飛鳥: ['dumbbell-rear-delt-fly', '啞鈴'], 'rear delt fly': ['dumbbell-rear-delt-fly', '啞鈴'], 'chest fly': ['dumbbell-chest-fly', '啞鈴'],
  臉拉: ['cable-rope-face-pulls', '滑輪繩索'], 'face pull': ['cable-rope-face-pulls', '滑輪繩索'], 下拉: ['lat-pulldown', ''], 背闊肌下拉: ['lat-pulldown', ''], 'lat pulldown': ['lat-pulldown', ''], pulldown: ['lat-pulldown', ''], 引體: ['pull-ups', ''], 'chin up': ['chin-ups', ''],
  棒式: ['front-plank-on-elbows', ''], plank: ['front-plank-on-elbows', ''], 'side plank': ['elbow-side-plank', ''], 臀推: ['barbell-hip-thrust', '槓鈴'], 'hip thrust': ['barbell-hip-thrust', '槓鈴'], 腿推: ['machine-leg-press', ''], 'leg press': ['machine-leg-press', ''], 腿推舉: ['machine-leg-press', ''],
  弓箭步: ['forward-lunge', '徒手前跨'], lunge: ['forward-lunge', '徒手前跨'], 啞鈴弓箭步: ['dumbbell-alternating-forward-lunge', '交替前跨'], 'dumbbell lunge': ['dumbbell-alternating-forward-lunge', '交替前跨'], 後跨弓箭步: ['bodyweight-reverse-lunge', '徒手'], 'reverse lunge': ['bodyweight-reverse-lunge', '徒手'], 側弓箭步: ['bodyweight-alternating-lateral-lunge', '徒手交替'],
  提踵: ['standing-calf-raise-machine', '站姿機器'], 'calf raise': ['standing-calf-raise-machine', '站姿機器'], 腿彎舉: ['lying-leg-curl', '俯臥機器'], 'leg curl': ['lying-leg-curl', '俯臥機器'], 腿伸展: ['machine-leg-extension', ''], 'leg extension': ['machine-leg-extension', ''], 聳肩: ['dumbbell-shrug', '啞鈴'], shrug: ['dumbbell-shrug', '啞鈴'],
  撐體: ['parallel-bar-dips', '雙槓'], dip: ['parallel-bar-dips', '雙槓'], 登階: ['bodyweight-step-up', '徒手'], 高腳杯深蹲: ['dumbbell-goblet-squat', '啞鈴'], 'goblet squat': ['dumbbell-goblet-squat', '啞鈴'], 分腿蹲: ['dumbbell-goblet-split-squat', '啞鈴'], swing: ['kettlebell-swing', ''], 擺盪: ['kettlebell-swing', ''], 農夫走路: ['dumbbell-farmer-carry', '啞鈴'], 'farmer walk': ['dumbbell-farmer-carry', '啞鈴'], 'farmer carry': ['dumbbell-farmer-carry', '啞鈴'],
  夾胸: ['cable-pec-fly', '滑輪'], 蝴蝶機: ['machine-pec-fly', ''], 'pec deck': ['machine-pec-fly', ''], 俄羅斯轉體: ['bodyweight-russian-twist', '徒手'], 'russian twist': ['bodyweight-russian-twist', '徒手'], 抬腿: ['lying-straight-leg-raise', '仰臥'], 'leg raise': ['lying-straight-leg-raise', '仰臥'], 靠牆蹲: ['wall-sit', ''], 跑步機: ['treadmill-run', ''], 跑步: ['treadmill-run', '跑步機'], run: ['treadmill-run', '跑步機'], 登山跑: ['mountain-climber', ''], 登山式: ['mountain-climber', ''], 仰臥推舉: ['barbell-bench-press', '槓鈴'], 健腹輪: null, 槓鈴前蹲舉: ['front-squat', ''], 前蹲: ['front-squat', ''], 'back squat': ['barbell-squat', ''], 背蹲舉: ['barbell-squat', ''], 'power clean': ['power-clean-no-overhead-press', ''], 'side lunge': ['bodyweight-alternating-lateral-lunge', '徒手交替'], 'lateral lunge': ['bodyweight-alternating-lateral-lunge', '徒手交替'], 單手划船: ['dumbbell-single-arm-row', '啞鈴'], 後弓箭步: ['bodyweight-reverse-lunge', '徒手'], 啞鈴羅馬尼亞硬舉: ['dumbbell-stiff-leg-deadlift', '啞鈴直腿硬舉'], 'dumbbell romanian deadlift': ['dumbbell-stiff-leg-deadlift', '啞鈴直腿硬舉'],
  騎腳踏車: ['upright-stationary-bike', '健身車'], 腳踏車: ['upright-stationary-bike', '健身車'], 腿舉: ['machine-leg-press', ''], 腿舉機: ['machine-leg-press', ''], 機械胸推: ['machine-chest-press', ''], 胸推: ['machine-chest-press', '機器'], 機械肩推: ['selectorized-overhead-press-machine', ''], 滑輪夾胸: ['cable-pec-fly', ''], 'cable crossover': ['cable-pec-fly', '滑輪夾胸'], 'cable fly': ['cable-pec-fly', '滑輪夾胸'], 'lat pull down': ['lat-pulldown', ''], 'pull down': ['lat-pulldown', ''], 快走: ['incline-treadmill-walk', '跑步機爬坡'], 快走跑步機: ['incline-treadmill-walk', '跑步機爬坡'], 側棒式: ['elbow-side-plank', ''], 'close grip lat pulldown': ['narrow-pulldown', '']
  , 划船機: ['steady-state-rowing-machine', ''], 滑輪飛鳥: ['cable-pec-fly', ''], 貓式: ['cat-camel', ''], crunch: ['crunches', ''], 正手引體向上: ['pull-ups', ''],
}
const half = (s) => s.normalize('NFKC').toLowerCase()
const isZh = (s) => /[\u4e00-\u9fff]/.test(s)
export function normZh(s) {
  let t = [...half(s)].map((c) => SIMP[c] ?? c).join('').replace(/w槓|ez槓|e-z槓/g, 'W槓').replace(/[^\u4e00-\u9fffA-Z0-9a-z]/g, '')
  for (const [a, b] of ZH) if (!(b.includes(a) && t.includes(b))) t = t.replaceAll(a, b)
  return t.replace(/w槓/g, 'W槓')
}
const stem = (w) => (/(ss|us)$/.test(w) || w.length < 3 ? w : w.replace(/s$/, ''))
export function wordsEn(s) {
  return half(s).replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(Boolean).flatMap((w) => (EN[w] ?? EN[stem(w)] ?? stem(w)).split(' ')).filter(Boolean)
}
const grams = (s) => { const g = new Set(); for (let i = 0; i < s.length; i++) { g.add(s[i]); if (i + 1 < s.length) g.add(s.slice(i, i + 2)) } return g }

/** 把一行拆成「動作名稱」和「組數次數」。 */
const UNIT = '(?:x|×|\\*|組|组|sets?\\b|下|次|reps?\\b|秒|sec|s\\b|分|min|kg|公斤|lbs?\\b|磅|km|公里|公尺|m\\b|趟|圈|rm\\b|%)'
const NUM = '(?:\\d+(?:\\.\\d+)?(?:\\s*[-~～–]\\s*\\d+)?|[一二兩三四五六七八九十]+)'
const DOSE = new RegExp(`(?:${NUM}\\s*${UNIT}|\\d+(?:\\s*\\/\\s*\\d+)+|@\\s*\\d|(?:每[邊側手腳腿]|各|左右|兩[邊側])|(?:單邊|單側|單手|單腳|單腿)\\s*(?=\\d))`, 'i')
export function splitLine(raw) {
  const text = raw.normalize('NFKC').replace(/×/g, 'x').trim()
  let t = text.replace(/^(?:[-*•●▪◦]+\s*|\[[ x]?\]\s*|\(?\d{1,2}[.)、]\s*(?!\d)|[A-Ha-h]\d[.):]?\s+)+/, '')
  let name = t, dose = ''
  const at = t.search(DOSE)
  if (at > 0) { name = t.slice(0, at); dose = t.slice(at) }
  else if (at === 0) {
    const m = t.match(new RegExp(`^((?:${NUM}\\s*${UNIT}?[\\sx*]*)+(?:of\\s+)?)(.+)$`, 'i'))
    if (m) { dose = m[1]; name = m[2] }
  }
  const bare = name.match(/^(.*[^\d\s-])\s+(\d+(?:\.\d+)?)\s*$/)
  if (bare) { name = bare[1]; dose = bare[2] + ' ' + dose }
  name = name.replace(/[\s:：,，(（\-–—|]+$/, '').replace(/^[\s:：,，]+/, '')
  dose = dose.trim().replace(/\s+of$/i, '')
  if (/^\(/.test(dose) && !/\)/.test(dose)) dose = dose.slice(1)
  if (/\)$/.test(dose) && !/\(/.test(dose)) dose = dose.slice(0, -1)
  return { name, dose, extra: leftover(dose), text }
}
// 組數後面剩下的字（例如「反手」「上斜」「close grip」）可能是動作的一部分，不能丟掉
const PLAIN = /每[邊側手腳腿]|兩[邊側]|左右|各|力竭|到底|休息|間隔|暖身|熱身|慢慢?做?|盡量|輕鬆|共|約|左|右|\b(?:amrap|rest|failure|fail|rpe|rir|tempo|warm|up|to|per|each|of|at|bw|max|total|then|and|e|ea|by|kg|lbs?|for|the|a|sec|secs|seconds|mins?|minutes|reps?|sets?|x)\b/gi
function leftover(dose) {
  return dose.replace(/\d+\s*度/g, ' ').replace(/(?:\/|each|per|a)\s*(?:side|leg|arm|hand)s?\b/gi, ' ').replace(new RegExp(`${NUM}\\s*${UNIT}`, 'gi'), ' ').replace(/(?:組|组|下|次|公斤|磅|秒|分鐘?|鐘|公尺|公里|趟|圈)/g, ' ').replace(PLAIN, ' ').replace(PLAIN, ' ').replace(/[\d.@%/x*+~～–\-()（）,，、:：;；[\]|]+/g, ' ').replace(/\s+/g, ' ').trim()
}
const CN = { 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 }
export function countSets(dose) {
  let m = dose.match(/(\d+|[一二兩三四五六七八九十])\s*(?:組|组|sets?\b)/i)
  if (m) return Math.min(10, CN[m[1]] ?? Number(m[1]))
  m = dose.match(/(\d+(?:\.\d+)?)\s*(kg|公斤|lbs?|磅)?\s*[x*]\s*(\d+)?(?:\s*[x*]\s*(\d+))?/i)
  if (m) return m[2] || Number(m[1]) > 10 ? Math.min(10, Number(m[4] ?? 0)) : Number(m[1])   // 60kg x 8 x 3：重量×次數×組數
  m = dose.match(/\d+(?:\s*\/\s*\d+)+/)
  return m ? Math.min(10, m[0].split('/').length) : 0
}
export const isHeading = (raw) => { const t = raw.trim(); if (/^(#|=|【)/.test(t)) return true; return !DOSE.test(t.normalize('NFKC')) && (/[:：]$/.test(t) || /^(#|=|【|(day|week)\s*\d|週[一二三四五六日末]|星期|第.+[天週])/i.test(t)) }

const Q = [[/incline/i, '上斜'], [/decline/i, '下斜'], [/seated/i, '坐姿'], [/standing/i, '站姿'], [/reverse[- ]grip/i, '反握'], [/(?:close|narrow)[- ]grip/i, '窄握'], [/wide[- ]grip/i, '寬握'], [/neutral[- ]grip/i, '對握'], [/\b(?:db|dumbbells?)\b/i, '啞鈴'], [/\b(?:bb|barbell)\b/i, '槓鈴'], [/\b(?:kb|kettlebells?)\b/i, '壺鈴'], [/single[- ](?:arm|hand)/i, '單手'], [/single[- ]leg/i, '單腿'], [/sumo/i, '相撲']]
export class Matcher {
  constructor(catalog) {
    this.items = catalog.map((x) => ({ x, zh: normZh(x.zh), g: null, en: new Set(wordsEn(x.en)), id: new Set(wordsEn(x.id)) }))
    this.byId = new Map(catalog.map((x) => [x.id, x]))
    const df = {}
    for (const it of this.items) { it.g = grams(it.zh); for (const w of it.en) df[w] = (df[w] ?? 0) + 1 }
    this.idf = (w) => Math.log(1 + this.items.length / (1 + (df[w] ?? 0)))
    const gd = {}
    for (const it of this.items) for (const w of it.g) gd[w] = (gd[w] ?? 0) + 1
    this.gdf = (w) => Math.log(1 + this.items.length / (1 + (gd[w] ?? 0)))
  }
  /** sure：確定；assume：你沒寫、我假設了什麼；list：依分數排好的候選。 */
  find(name, dose = '', extra = '') {
    const r = this.one(name, dose)
    if (!extra) return r
    if (isZh(name) && !isZh(extra)) for (const [a, b] of Q) extra = extra.replace(a, b)
    const both = isZh(name) || isZh(extra) ? [extra + name, name + extra] : [`${extra} ${name}`]
    const core = isZh(name) ? normZh(name).slice(-2) : wordsEn(name).at(-1)
    const uses = (id) => { const it = this.items.find((i) => i.x.id === id); if (isZh(name) ? !it.zh.includes(core) : !it.en.has(core)) return false; return isZh(extra) ? [...normZh(extra)].every((c) => it.zh.includes(c)) : wordsEn(extra).every((w) => it.en.has(w) || it.id.has(w)) }
    let pick = null
    for (const q of both) {
      const t = this.one(q, ''), alias = ALIAS[isZh(q) ? normZh(q) : wordsEn(q).join(' ')]
      const id = alias ? alias[0] : t.list.find((c) => c.s >= 0.5 && uses(c.id))?.id, s = alias ? 1 : t.list.find((c) => c.id === id)?.s ?? 0
      if (id && (!pick || s > pick.s)) pick = { id, s, list: t.list }
    }
    if (pick) return { best: pick.id, sure: false, assume: `把後面的「${extra}」也算進去了，請看一眼`, list: pick.list }
    return { ...r, sure: false, assume: r.best ? `「${extra}」我沒看懂，請確認是不是這個動作` : r.assume }
  }
  one(name, dose = '') {
    const zh = isZh(name), q = zh ? normZh(name) : wordsEn(name).join(' ')
    if (!q) return { list: [], best: null, sure: false }
    const list = this.items.map((it) => ({ id: it.x.id, s: zh ? this.zhScore(q, it) : this.enScore(q, it) })).sort((a, b) => b.s - a.s).slice(0, 8)
    const first = (id, assume) => ({ best: id, sure: !assume, assume, list: [{ id, s: 1 }, ...list.filter((c) => c.id !== id)].slice(0, 8) })
    if (list[0].s >= 0.999 && !(q === '深蹲' || q === 'squat')) return { best: list[0].id, sure: true, list }
    if (q === '深蹲' || q === 'squat') return /kg|公斤|lb|磅|@|%/i.test(dose) || /^\d+(\.\d+)?\s+\d|[x*]\s*\d+\s+\d{2,}\s*$/i.test(dose) ? first('barbell-squat', '有寫重量，所以當槓鈴') : first('bodyweight-squat', '沒寫重量，所以當徒手')
    const a = ALIAS[q]
    if (a === null) return { list, best: null, sure: false }
    if (a) return first(a[0], a[1] && `沒寫清楚，先當「${a[1]}」`)
    if (list[0].s < 0.5) return { list, best: null, sure: false }
    return { best: list[0].id, sure: false, assume: '名稱不完全一樣，請看一眼', list }
  }
  zhScore(q, it) {
    if (q === it.zh) return 1
    const a = grams(q); let hit = 0, all = 0, own = 0
    for (const w of a) { const v = this.gdf(w); all += v; if (it.g.has(w)) hit += v }
    for (const w of it.g) own += this.gdf(w)
    return Math.min(0.99, (hit / all) * 0.7 + (hit / own) * 0.3)
  }
  enScore(q, it) {
    const a = new Set(q.split(' ')); let best = 0
    for (const set of [it.en, it.id]) {
      let hit = 0, all = 0, own = 0
      for (const w of a) { const v = this.idf(w); all += v; if (set.has(w)) hit += v }
      for (const w of set) own += this.idf(w)
      const seq = [...set].join(' '), mine = q.split(' ')
      if (seq === q) return 1
      let pairs = 0; for (let i = 1; i < mine.length; i++) if (` ${seq} `.includes(` ${mine[i - 1]} ${mine[i]} `)) pairs++
      best = Math.max(best, Math.min(0.97, (hit / all) * 0.7 + (hit / own) * 0.27) + 0.02 * (mine.length > 1 ? pairs / (mine.length - 1) : 0))   // 字序也算：低到高 ≠ 高到低
    }
    return best
  }
}
