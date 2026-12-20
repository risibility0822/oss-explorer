// ../src/edge-search/packages/core/src/errors.ts
var SearchError = class extends Error {
  constructor(code, message, options) {
    super(message, options);
    this.code = code;
    this.name = "SearchError";
  }
};

// node_modules/stemmer/index.js
var step2list = {
  ational: "ate",
  tional: "tion",
  enci: "ence",
  anci: "ance",
  izer: "ize",
  bli: "ble",
  alli: "al",
  entli: "ent",
  eli: "e",
  ousli: "ous",
  ization: "ize",
  ation: "ate",
  ator: "ate",
  alism: "al",
  iveness: "ive",
  fulness: "ful",
  ousness: "ous",
  aliti: "al",
  iviti: "ive",
  biliti: "ble",
  logi: "log"
};
var step3list = {
  icate: "ic",
  ative: "",
  alize: "al",
  iciti: "ic",
  ical: "ic",
  ful: "",
  ness: ""
};
var consonant = "[^aeiou]";
var vowel = "[aeiouy]";
var consonants = "(" + consonant + "[^aeiouy]*)";
var vowels = "(" + vowel + "[aeiou]*)";
var gt0 = new RegExp("^" + consonants + "?" + vowels + consonants);
var eq1 = new RegExp(
  "^" + consonants + "?" + vowels + consonants + vowels + "?$"
);
var gt1 = new RegExp("^" + consonants + "?(" + vowels + consonants + "){2,}");
var vowelInStem = new RegExp("^" + consonants + "?" + vowel);
var consonantLike = new RegExp("^" + consonants + vowel + "[^aeiouwxy]$");
var sfxLl = /ll$/;
var sfxE = /^(.+?)e$/;
var sfxY = /^(.+?)y$/;
var sfxIon = /^(.+?(s|t))(ion)$/;
var sfxEdOrIng = /^(.+?)(ed|ing)$/;
var sfxAtOrBlOrIz = /(at|bl|iz)$/;
var sfxEED = /^(.+?)eed$/;
var sfxS = /^.+?[^s]s$/;
var sfxSsesOrIes = /^.+?(ss|i)es$/;
var sfxMultiConsonantLike = /([^aeiouylsz])\1$/;
var step2 = /^(.+?)(ational|tional|enci|anci|izer|bli|alli|entli|eli|ousli|ization|ation|ator|alism|iveness|fulness|ousness|aliti|iviti|biliti|logi)$/;
var step3 = /^(.+?)(icate|ative|alize|iciti|ical|ful|ness)$/;
var step4 = /^(.+?)(al|ance|ence|er|ic|able|ible|ant|ement|ment|ent|ou|ism|ate|iti|ous|ive|ize)$/;
function stemmer(value) {
  let result = String(value).toLowerCase();
  if (result.length < 3) {
    return result;
  }
  let firstCharacterWasLowerCaseY = false;
  if (result.codePointAt(0) === 121) {
    firstCharacterWasLowerCaseY = true;
    result = "Y" + result.slice(1);
  }
  if (sfxSsesOrIes.test(result)) {
    result = result.slice(0, -2);
  } else if (sfxS.test(result)) {
    result = result.slice(0, -1);
  }
  let match;
  if (match = sfxEED.exec(result)) {
    if (gt0.test(match[1])) {
      result = result.slice(0, -1);
    }
  } else if ((match = sfxEdOrIng.exec(result)) && vowelInStem.test(match[1])) {
    result = match[1];
    if (sfxAtOrBlOrIz.test(result)) {
      result += "e";
    } else if (sfxMultiConsonantLike.test(result)) {
      result = result.slice(0, -1);
    } else if (consonantLike.test(result)) {
      result += "e";
    }
  }
  if ((match = sfxY.exec(result)) && vowelInStem.test(match[1])) {
    result = match[1] + "i";
  }
  if ((match = step2.exec(result)) && gt0.test(match[1])) {
    result = match[1] + step2list[match[2]];
  }
  if ((match = step3.exec(result)) && gt0.test(match[1])) {
    result = match[1] + step3list[match[2]];
  }
  if (match = step4.exec(result)) {
    if (gt1.test(match[1])) {
      result = match[1];
    }
  } else if ((match = sfxIon.exec(result)) && gt1.test(match[1])) {
    result = match[1];
  }
  if ((match = sfxE.exec(result)) && (gt1.test(match[1]) || eq1.test(match[1]) && !consonantLike.test(match[1]))) {
    result = match[1];
  }
  if (sfxLl.test(result) && gt1.test(result)) {
    result = result.slice(0, -1);
  }
  if (firstCharacterWasLowerCaseY) {
    result = "y" + result.slice(1);
  }
  return result;
}

// ../src/edge-search/packages/core/src/text.ts
var DEFAULT_STOP_WORDS = [
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "in",
  "into",
  "is",
  "it",
  "of",
  "on",
  "or",
  "the",
  "to",
  "with",
  "your",
  "you",
  "that",
  "this"
];
function normalize(text) {
  return text.normalize("NFKD").replace(/\p{M}+/gu, "").toLowerCase();
}
function stem(w) {
  if (w.length <= 3 || /\d/.test(w)) return w;
  if (w.endsWith("ies") && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith("sses")) return w.slice(0, -2);
  if (/(ss|us|is)$/.test(w)) return w;
  if (w.endsWith("s") && /^[a-z]+$/.test(w)) return w.slice(0, -1);
  return w;
}
function porterStem(w) {
  return /^[a-z]+$/.test(w) ? stemmer(w) : w;
}
var WORD_RE = /[\p{L}\p{N}\p{M}]+/gu;
var NOSPACE_RE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]+/gu;
var ASCII_RE = /^[\x00-\x7f]*$/;
var KANA_RE = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
var segmenters = /* @__PURE__ */ new Map();
function segmenter(locale) {
  let s = segmenters.get(locale);
  if (s === void 0) {
    const Seg = Intl.Segmenter;
    s = Seg ? new Seg(locale, { granularity: "word" }) : null;
    segmenters.set(locale, s);
  }
  return s;
}
function localeFor(run) {
  if (KANA_RE.test(run)) return "ja";
  const c = run.codePointAt(0) ?? 0;
  if (c >= 3584 && c <= 3711) return "th";
  if (c >= 3712 && c <= 3839) return "lo";
  if (c >= 6016 && c <= 6143) return "km";
  if (c >= 4096 && c <= 4255) return "my";
  return "zh";
}
function createAnalyzer(options = {}) {
  const stopList = options.stopWords === false ? [] : options.stopWords ?? DEFAULT_STOP_WORDS;
  const stop = new Set(stopList.map((w) => normalize(w)));
  const stemming = options.stemming === "porter" ? "porter" : options.stemming !== false;
  const stemFn = stemming === "porter" ? porterStem : stemming ? stem : null;
  const cjk2 = options.cjk ?? "words";
  const syn = /* @__PURE__ */ new Map();
  const resolved = {
    stopWords: stopList,
    stemming,
    cjk: cjk2,
    synonyms: {}
  };
  const term = (token) => {
    if (!token || stop.has(token)) return null;
    return stemFn ? stemFn(token) : token;
  };
  for (const [k, alts] of Object.entries(options.synonyms ?? {})) {
    const key = term(normalize(k));
    if (!key) continue;
    const list = alts.map((a) => term(normalize(a))).filter((t) => !!t && t !== key);
    syn.set(key, [.../* @__PURE__ */ new Set([...syn.get(key) ?? [], ...list])]);
    resolved.synonyms[key] = syn.get(key);
  }
  const words = (text) => {
    const out = [];
    if (!text) return out;
    for (const m of text.matchAll(WORD_RE)) {
      const raw = m[0];
      const base = m.index;
      if (ASCII_RE.test(raw)) {
        out.push({ term: term(raw.toLowerCase()), start: base, end: base + raw.length });
        continue;
      }
      let last = 0;
      for (const r of raw.matchAll(NOSPACE_RE)) {
        if (r.index > last) pushWord(out, raw.slice(last, r.index), base + last);
        segmentRun(out, r[0], base + r.index);
        last = r.index + r[0].length;
      }
      if (last < raw.length) pushWord(out, last === 0 ? raw : raw.slice(last), base + last);
    }
    return out;
  };
  function pushWord(out, w, start) {
    const n = ASCII_RE.test(w) ? w.toLowerCase() : normalize(w);
    out.push({ term: term(n), start, end: start + w.length });
  }
  function segmentRun(out, run, start) {
    const seg = cjk2 === "words" ? segmenter(localeFor(run)) : null;
    if (seg) {
      for (const s of seg.segment(run)) {
        if (s.isWordLike === false) continue;
        pushWord(out, s.segment, start + s.index);
      }
      return;
    }
    const chars = [...run];
    let off = 0;
    const offs = chars.map((c) => {
      const o = off;
      off += c.length;
      return o;
    });
    if (chars.length === 1) return pushWord(out, run, start);
    for (let i = 0; i + 1 < chars.length; i++) {
      const w = chars[i] + chars[i + 1];
      out.push({ term: term(normalize(w)), start: start + offs[i], end: start + offs[i] + w.length });
    }
  }
  return {
    terms: (text) => {
      const out = [];
      for (const w of words(text)) if (w.term) out.push(w.term);
      return out;
    },
    words,
    term,
    synonyms: (t) => syn.get(t) ?? [],
    options: resolved
  };
}
var defaultAnalyzer = createAnalyzer();
function textOf(v) {
  if (v == null) return "";
  if (Array.isArray(v)) return v.map(textOf).join("\n");
  if (typeof v === "object") return "";
  return String(v);
}
function valuesOf(v) {
  if (v == null) return [];
  if (Array.isArray(v)) return v.filter((x) => x != null && typeof x !== "object").map((x) => String(x));
  if (typeof v === "object") return [];
  return [String(v)];
}

// ../src/edge-search/packages/core/src/query.ts
function parseQuery(q, analyzer, opts = {}) {
  const text = (q ?? "").slice(0, 1024);
  const include = [];
  const exclude = [];
  let sawWords = false;
  const re = /(-?)(?:"([^"]*)"?|(\S+))/g;
  let lastEnd = 0;
  let lastWasQuoted = false;
  for (const m of text.matchAll(re)) {
    const neg = m[1] === "-" && (m[2] !== void 0 || (m[3] ?? "").length > 0);
    const quoted = m[2] !== void 0;
    const body = quoted ? m[2] : m[3] ?? "";
    const terms = analyzer.terms(body);
    if (analyzer.words(body).length) sawWords = true;
    lastEnd = m.index + m[0].length;
    lastWasQuoted = quoted;
    if (!terms.length) continue;
    const t = { terms, phrase: quoted || terms.length > 1, prefix: false, raw: m[0] };
    (neg ? exclude : include).push(t);
  }
  const endsOpen = text.length > 0 && lastEnd === text.length && !/\s$/.test(text) && !lastWasQuoted;
  if (opts.prefix !== false && endsOpen && include.length) {
    const last = include[include.length - 1];
    const lastTerm = last.terms[last.terms.length - 1];
    if (!last.raw.startsWith('"') && text.trimEnd().endsWith(last.raw) && lastTerm.length >= 2) last.prefix = true;
  }
  const headTerms = include.flatMap((t) => t.terms);
  return { include, exclude, onlyStopWords: sawWords && !include.length && !exclude.length, headTerms };
}

// ../src/edge-search/packages/core/src/distance.ts
function boundedDistance(a, b, max) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2 = [];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur.push(v);
      if (v < best) best = v;
    }
    if (best > max) return max + 1;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length];
}
var typoBudget = (len) => len < 4 ? 0 : len < 8 ? 1 : 2;
var typoWeight = (edits) => edits <= 0 ? 1 : edits === 1 ? 0.6 : 0.4;
var FIRST_LETTER_MIN_LENGTH = 5;
function surfaceForm(typed, term) {
  const cands = [term, `${term}s`, ...term.endsWith("y") ? [`${term.slice(0, -1)}ies`] : [], `${term}es`];
  let best = term;
  let bestD = Infinity;
  for (const c of cands) {
    const d = boundedDistance(typed, c, 3) * 2 + (c.length === typed.length ? 0 : 1);
    if (d < bestD) {
      best = c;
      bestD = d;
    }
  }
  return best;
}

// ../src/edge-search/packages/core/src/bm25.ts
var BM25_K1 = 1.2;
var BM25_B = 0.75;
function idf(n, df) {
  return Math.log(1 + (n - df + 0.5) / (df + 0.5));
}
function bm25(tf, len, avgLen, termIdf, k1 = BM25_K1, b = BM25_B) {
  if (tf <= 0) return 0;
  return termIdf * tf * (k1 + 1) / (tf + k1 * (1 - b + b * len / (avgLen || 1)));
}

// ../src/edge-search/packages/core/src/fuzzy.ts
function fuzzyTerms(sorted, query, max) {
  const out = [];
  const n = query.length + 1;
  const cap = max + 1;
  const maxRows = query.length + max + 1;
  const m = new Uint8Array(maxRows * n).fill(cap);
  for (let j = 0; j < n; j++) m[j] = Math.min(j, cap);
  for (let r = 1; r < maxRows; r++) m[r * n] = Math.min(r, cap);
  let prev = "";
  let valid = 0;
  let i = 0;
  const N = sorted.length;
  outer: while (i < N) {
    const w = sorted[i];
    let k = 0;
    const lim = Math.min(valid, w.length);
    while (k < lim && w.charCodeAt(k) === prev.charCodeAt(k)) k++;
    for (; k < w.length; k++) {
      const row = k + 1;
      if (row >= maxRows) {
        i = skipPrefix(sorted, w, row, i);
        prev = w;
        valid = k;
        continue outer;
      }
      const c = w.charCodeAt(k);
      const cur = row * n;
      const up = cur - n;
      let rowMin = m[cur];
      const jmin = Math.max(1, row - max);
      const jmax = Math.min(n - 1, row + max);
      for (let j = jmin; j <= jmax; j++) {
        const qc = query.charCodeAt(j - 1);
        let v = Math.min(m[up + j - 1] + (qc === c ? 0 : 1), m[up + j] + 1, m[cur + j - 1] + 1);
        if (row > 1 && j > 1 && c === query.charCodeAt(j - 2) && w.charCodeAt(k - 1) === qc)
          v = Math.min(v, m[up - n + j - 2] + 1);
        if (v > cap) v = cap;
        m[cur + j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) {
        i = skipPrefix(sorted, w, row, i);
        prev = w;
        valid = row;
        continue outer;
      }
    }
    const d = m[w.length * n + n - 1];
    if (d <= max) out.push([w, d]);
    prev = w;
    valid = w.length;
    i++;
  }
  return out;
}
function skipPrefix(sorted, w, len, from) {
  const N = sorted.length;
  let lo = from + 1;
  let step = 1;
  let hi = lo;
  while (hi < N && shares(sorted[hi], w, len)) {
    lo = hi + 1;
    hi += step;
    step *= 2;
  }
  if (hi > N) hi = N;
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (shares(sorted[mid], w, len)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
function shares(a, w, len) {
  if (a.length < len) return false;
  for (let k = len - 1; k >= 0; k--) if (a.charCodeAt(k) !== w.charCodeAt(k)) return false;
  return true;
}

// ../src/edge-search/packages/core/src/hash.ts
function hash53(str, seed = 0) {
  let h1 = 3735928559 ^ seed;
  let h2 = 1103547991 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507);
  h1 ^= Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507);
  h2 ^= Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

// ../src/edge-search/packages/core/src/ranking.ts
var DEFAULT_BOOST_DEPTH = 200;
var MAX_BOOST_DEPTH = 2e3;
var UNIT_MS = { ms: 1, s: 1e3, days: 864e5 };
var bad = (m) => {
  throw new SearchError("invalid_request", m);
};
var finite = (v, what) => {
  if (typeof v !== "number" || !Number.isFinite(v)) bad(`${what} must be a finite number`);
  return v;
};
function resolveRanking(schema2, req, now2 = Date.now()) {
  const o = req.boost === false ? void 0 : req.boost ?? schema2.source.ranking;
  if (!o || !o.recency && !o.numeric?.length) return null;
  const sortable = (f, what) => {
    if (typeof f !== "string" || !schema2.sortable.has(f))
      throw new SearchError("not_sortable", `${what}: field ${String(f)} must be sortable`);
    return f;
  };
  let recency = null;
  if (o.recency) {
    const r = o.recency;
    const unit = r.unit ?? "ms";
    if (!(unit in UNIT_MS)) bad("recency.unit must be ms, s or days");
    const scale = finite(r.scale, "recency.scale");
    if (scale <= 0) bad("recency.scale must be > 0");
    const decay = r.decay === void 0 ? 0.5 : finite(r.decay, "recency.decay");
    if (!(decay > 0 && decay < 1)) bad("recency.decay must be between 0 and 1");
    const weight = r.weight === void 0 ? 0.5 : finite(r.weight, "recency.weight");
    if (weight < 0 || weight > 1) bad("recency.weight must be between 0 and 1");
    const curve = r.curve ?? "exp";
    if (!["exp", "gauss", "linear"].includes(curve)) bad("recency.curve must be exp, gauss or linear");
    recency = {
      field: sortable(r.field, "recency"),
      origin: r.origin === void 0 ? now2 / UNIT_MS[unit] : finite(r.origin, "recency.origin"),
      unit,
      scale,
      offset: r.offset === void 0 ? 0 : Math.max(0, finite(r.offset, "recency.offset")),
      decay,
      curve,
      weight
    };
  }
  const numeric = (o.numeric ?? []).map((n) => {
    const modifier = n.modifier ?? "none";
    if (!["none", "log1p", "sqrt"].includes(modifier)) bad("numeric boost modifier must be none, log1p or sqrt");
    const max = n.max === void 0 ? 1 : finite(n.max, "numeric boost max");
    if (max < 0) bad("numeric boost max must be \u2265 0");
    return {
      field: sortable(n.field, "numeric boost"),
      factor: n.factor === void 0 ? 1 : finite(n.factor, "numeric boost factor"),
      modifier,
      max
    };
  });
  const depth = Math.min(MAX_BOOST_DEPTH, Math.max(1, Math.floor(o.depth ?? DEFAULT_BOOST_DEPTH)));
  const fields = [.../* @__PURE__ */ new Set([...recency ? [recency.field] : [], ...numeric.map((n) => n.field)])];
  return { recency, numeric, depth, fields };
}
function recencyMultiplier(r, value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return 1 - r.weight;
  const age = Math.max(0, Math.abs(r.origin - value) - r.offset);
  let d;
  if (r.curve === "linear") d = Math.max(0, 1 - (1 - r.decay) * age / r.scale);
  else if (r.curve === "gauss") d = Math.exp(Math.log(r.decay) * age * age / (r.scale * r.scale));
  else d = Math.exp(Math.log(r.decay) * age / r.scale);
  return 1 - r.weight + r.weight * d;
}
function numericMultiplier(n, value) {
  let v = typeof value === "number" && Number.isFinite(value) ? Math.max(0, value) : 0;
  if (n.modifier === "log1p") v = Math.log1p(v);
  else if (n.modifier === "sqrt") v = Math.sqrt(v);
  return 1 + Math.max(0, Math.min(n.max, n.factor * v));
}
function boostMultiplier(r, get) {
  let m = r.recency ? recencyMultiplier(r.recency, get(r.recency.field)) : 1;
  for (const n of r.numeric) m *= numericMultiplier(n, get(n.field));
  return m;
}
var KM_PER_DEG_LAT = 110.574;
var KM_PER_DEG_LNG_EQUATOR = 111.32;
function checkNear(schema2, near) {
  if (!near) return null;
  if (!schema2.source.geo) throw new SearchError("not_filterable", "near needs schema.geo");
  const lat = finite(near.lat, "near.lat");
  const lng = finite(near.lng, "near.lng");
  const radiusKm = finite(near.radiusKm, "near.radiusKm");
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) bad("near: latitude/longitude out of range");
  if (radiusKm <= 0) bad("near.radiusKm must be > 0");
  return { lat, lng, radiusKm };
}
function pointOf(schema2, d) {
  const g = schema2.source.geo;
  if (!g) return null;
  const lat = d[g.lat];
  const lng = d[g.lng];
  if (typeof lat !== "number" || typeof lng !== "number" || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return [lat, lng];
}
var kmPerDegLng = (lat) => KM_PER_DEG_LNG_EQUATOR * Math.cos(lat * Math.PI / 180);
function distanceKm(near, lat, lng) {
  const dy = (lat - near.lat) * KM_PER_DEG_LAT;
  const dx = (lng - near.lng) * kmPerDegLng(near.lat);
  return Math.sqrt(dx * dx + dy * dy);
}

// ../src/edge-search/packages/core/src/schema.ts
var NAME_RE = /^[^"\\\u0000-\u001f]{1,64}$/;
function resolveSchema(schema2) {
  const bad2 = (m) => {
    throw new SearchError("invalid_schema", m);
  };
  if (!schema2 || typeof schema2 !== "object") bad2("schema must be an object");
  if (typeof schema2.id !== "string" || !schema2.id) bad2("schema.id must name the id field");
  const fields = Object.entries(schema2.fields ?? {});
  if (!fields.length) bad2("schema.fields needs at least one text field");
  const weights = fields.map(([name, f]) => {
    if (!NAME_RE.test(name)) bad2(`invalid field name ${JSON.stringify(name)}`);
    const w = f?.weight ?? 1;
    if (typeof w !== "number" || !Number.isFinite(w) || w <= 0) bad2(`field ${name}: weight must be a positive number`);
    return w;
  });
  const list = (key) => {
    const v = schema2[key];
    if (v === void 0) return [];
    if (!Array.isArray(v)) bad2(`schema.${key} must be an array of field names`);
    for (const n of v)
      if (typeof n !== "string" || !NAME_RE.test(n)) bad2(`schema.${key}: invalid field ${JSON.stringify(n)}`);
    return [...new Set(v)];
  };
  const filterable = list("filterable");
  const facets = list("facets");
  const sortable = list("sortable");
  const stored = schema2.stored ? [.../* @__PURE__ */ new Set([schema2.id, ...list("stored")])] : null;
  if (schema2.geo !== void 0) {
    const g = schema2.geo;
    if (!g || typeof g.lat !== "string" || typeof g.lng !== "string" || !NAME_RE.test(g.lat) || !NAME_RE.test(g.lng) || g.lat === g.lng)
      bad2("schema.geo needs two distinct field names: { lat, lng }");
  }
  const analyzer = createAnalyzer(schema2.text);
  const fingerprint = hash53(
    JSON.stringify({
      id: schema2.id,
      fields: fields.map(([n]) => n),
      filterable: [...filterable].sort(),
      sortable: [...sortable].sort(),
      geo: schema2.geo ?? null,
      text: { ...analyzer.options, synonyms: void 0 }
    })
  ).toString(36);
  const resolved = {
    source: schema2,
    id: schema2.id,
    textFields: fields.map(([n]) => n),
    weights,
    filterable: new Set(filterable),
    facets: new Set(facets),
    sortable: new Set(sortable),
    stored,
    analyzer,
    fingerprint
  };
  try {
    resolveRanking(resolved, {});
  } catch (e) {
    bad2(`schema.ranking: ${e.message}`);
  }
  return resolved;
}
function docId(schema2, d) {
  const v = d[schema2.id];
  if (v === void 0 || v === null || v === "" || typeof v === "object")
    throw new SearchError("invalid_request", `document without a scalar ${schema2.id}`);
  return String(v);
}
function storedPart(schema2, d) {
  if (!schema2.stored) return d;
  const out = {};
  for (const k of schema2.stored) if (k in d) out[k] = d[k];
  return out;
}
function project(d, fields) {
  if (!d || !fields) return d;
  if (!fields.length) return void 0;
  const out = {};
  for (const k of fields) if (k in d) out[k] = d[k];
  return out;
}

// ../src/edge-search/packages/core/src/filters.ts
var RANGE_KEYS = ["gt", "gte", "lt", "lte"];
function isRange(c) {
  return !!c && typeof c === "object" && !Array.isArray(c) && RANGE_KEYS.some((k) => k in c);
}
var scalars = (field, v) => {
  if (!Array.isArray(v)) throw new SearchError("invalid_request", `filter ${field}: expected an array of values`);
  for (const x of v)
    if (!["string", "number", "boolean"].includes(typeof x))
      throw new SearchError("invalid_request", `filter ${field}: values must be strings, numbers or booleans`);
  return v.map(String);
};
function normalizeFilters(schema2, filters) {
  const out = [];
  for (const [field, cond] of Object.entries(filters ?? {})) {
    if (cond === void 0 || cond === null) continue;
    if (isRange(cond)) {
      if (!schema2.sortable.has(field))
        throw new SearchError("not_sortable", `field ${field} is not sortable (range filters need a sortable field)`);
      const r = { field, op: "range" };
      for (const k of RANGE_KEYS) {
        const v = cond[k];
        if (v === void 0) continue;
        if (typeof v !== "number" && typeof v !== "string")
          throw new SearchError("invalid_request", `filter ${field}.${k} must be a number or string`);
        if (typeof v === "number" && !Number.isFinite(v))
          throw new SearchError("invalid_request", `filter ${field}.${k} must be finite`);
        r[k] = v;
      }
      out.push(r);
      continue;
    }
    if (!schema2.filterable.has(field)) {
      if (schema2.sortable.has(field) && (typeof cond === "number" || typeof cond === "string")) {
        out.push({ field, op: "range", gte: cond, lte: cond });
        continue;
      }
      throw new SearchError("not_filterable", `field ${field} is not filterable`);
    }
    let f;
    if (Array.isArray(cond)) f = { field, op: "all", values: scalars(field, cond) };
    else if (typeof cond === "object") {
      const keys = Object.keys(cond);
      const op = keys[0];
      if (keys.length !== 1 || op !== "any" && op !== "all" && op !== "not")
        throw new SearchError("invalid_request", `filter ${field}: use one of any / all / not / gt / gte / lt / lte`);
      f = { field, op, values: scalars(field, cond[op]) };
    } else f = { field, op: "all", values: scalars(field, [cond]) };
    f.values = [...new Set(f.values)];
    if (f.values.length) out.push(f);
  }
  return out;
}
function compareValues(a, b) {
  const an = a === void 0 || a === null;
  const bn = b === void 0 || b === null;
  if (an || bn) return an && bn ? 0 : an ? 1 : -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "number") return -1;
  if (typeof b === "number") return 1;
  const sa = String(a);
  const sb = String(b);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}
function sortValue(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (Array.isArray(v)) return v.length ? sortValue(v[0]) : null;
  return null;
}
function inRange(v, r) {
  const x = sortValue(v);
  if (x === null) return false;
  const cmp = (bound) => typeof x === "number" && typeof bound === "number" ? x - bound : compareValues(String(x), String(bound));
  if (r.gt !== void 0 && !(cmp(r.gt) > 0)) return false;
  if (r.gte !== void 0 && !(cmp(r.gte) >= 0)) return false;
  if (r.lt !== void 0 && !(cmp(r.lt) < 0)) return false;
  if (r.lte !== void 0 && !(cmp(r.lte) <= 0)) return false;
  return true;
}
function matchesFilters(d, filters) {
  for (const f of filters) {
    if (f.op === "range") {
      if (!inRange(d[f.field], f)) return false;
      continue;
    }
    const have = valuesOf(d[f.field]);
    if (f.op === "all" && !f.values.every((v) => have.includes(v))) return false;
    if (f.op === "any" && !f.values.some((v) => have.includes(v))) return false;
    if (f.op === "not" && f.values.some((v) => have.includes(v))) return false;
  }
  return true;
}

// ../src/edge-search/packages/core/src/facets.ts
function topValues(counts, limit) {
  const arr = [...counts].filter(([, c]) => c > 0);
  arr.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  return Object.fromEntries(arr.slice(0, Math.max(0, limit)));
}

// ../src/edge-search/packages/core/src/cursor.ts
var PREFIX = "c1.";
function toBase64Url(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromBase64Url(s) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
function encodeCursor(queryKey2, after) {
  return PREFIX + toBase64Url(new TextEncoder().encode(JSON.stringify({ k: queryKey2, a: after })));
}
function decodeCursor(queryKey2, cursor) {
  let parsed;
  try {
    if (!cursor.startsWith(PREFIX)) throw new Error("prefix");
    parsed = JSON.parse(new TextDecoder().decode(fromBase64Url(cursor.slice(PREFIX.length))));
  } catch {
    throw new SearchError("invalid_cursor", "malformed cursor");
  }
  if (parsed.k !== queryKey2) throw new SearchError("invalid_cursor", "cursor belongs to a different query");
  return parsed.a;
}
function queryKey(req) {
  return hash53(
    JSON.stringify([
      req.q ?? "",
      req.filters ?? null,
      req.sort ?? null,
      req.fuzzy !== false,
      req.prefix !== false,
      req.boost ?? null,
      req.near ?? null,
      // appended only when set, so cursors of requests without it keep their keys
      ...req.collapse ? [req.collapse] : []
    ])
  ).toString(36);
}

// ../src/edge-search/packages/core/src/highlight.ts
function makeMatcher(exact, prefixes = []) {
  return { exact: new Set(exact), prefixes: [...new Set(prefixes)] };
}
function termMatches(m, term) {
  if (m.exact.has(term)) return true;
  for (const p of m.prefixes) if (term.startsWith(p)) return true;
  return false;
}
var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ESC[c]);
function highlight(text, analyzer, m, o = {}) {
  const pre = o.pre ?? "<mark>";
  const post = o.post ?? "</mark>";
  const esc = o.escapeHtml === false ? (s) => s : escapeHtml;
  const ellipsis = o.ellipsis ?? "\u2026";
  const size = o.snippetWords ?? 30;
  const words = analyzer.words(text);
  const hit = words.map((w) => !!w.term && termMatches(m, w.term));
  if (!hit.some(Boolean)) return null;
  let from = 0;
  let to = words.length;
  if (size > 0 && words.length > size) {
    let best = 0;
    let bestAt = 0;
    let cur = 0;
    for (let i = 0; i < words.length; i++) {
      if (hit[i]) cur++;
      if (i >= size && hit[i - size]) cur--;
      if (i >= size - 1 && cur > best) {
        best = cur;
        bestAt = i - size + 1;
      }
    }
    const first = hit.indexOf(true, bestAt);
    from = Math.max(0, Math.min(bestAt, first - 1));
    to = Math.min(words.length, from + size);
  }
  const start = from === 0 ? 0 : words[from].start;
  const end = to === words.length ? text.length : words[to - 1].end;
  let out = from > 0 ? ellipsis : "";
  let pos = start;
  for (let i = from; i < to; i++) {
    if (!hit[i]) continue;
    const w = words[i];
    out += esc(text.slice(pos, w.start)) + pre + esc(text.slice(w.start, w.end)) + post;
    pos = w.end;
  }
  out += esc(text.slice(pos, end));
  if (to < words.length) out += ellipsis;
  return out;
}
function annotate(doc, textFields, analyzer, m, want) {
  const out = {};
  if (!want.highlight && !want.matches) return out;
  const ho = typeof want.highlight === "object" ? want.highlight : {};
  const hlFields = ho.fields ? new Set(ho.fields) : null;
  if (want.highlight) out.highlights = {};
  if (want.matches) out.matches = {};
  for (const f of textFields) {
    const v = doc?.[f];
    if (v == null) continue;
    const text = Array.isArray(v) ? v.filter((x) => x != null).map(String).join(" \xB7 ") : String(v);
    if (want.matches) {
      const found = /* @__PURE__ */ new Set();
      for (const t of analyzer.terms(text)) if (termMatches(m, t)) found.add(t);
      if (found.size) out.matches[f] = [...found];
    }
    if (want.highlight && (!hlFields || hlFields.has(f))) {
      const h = highlight(text, analyzer, m, ho);
      if (h !== null) out.highlights[f] = h;
    }
  }
  return out;
}

// ../src/edge-search/packages/core/src/request.ts
var DEFAULT_LIMIT = 20;
var MAX_LIMIT = 1e3;
var DEFAULT_FACET_LIMIT = 30;
function paging(req) {
  const limit = Math.max(1, Math.min(MAX_LIMIT, Math.floor(req.limit ?? DEFAULT_LIMIT) || DEFAULT_LIMIT));
  const page = Math.max(1, Math.floor(req.page ?? 1) || 1);
  return { limit, page, offset: (page - 1) * limit };
}
var DISTANCE = "_distance";
function checkSort(schema2, sort, near) {
  const out = [];
  for (const k of sort ?? []) {
    if (!k || typeof k.field !== "string") throw new SearchError("invalid_request", "sort keys need a field");
    if (k.field === DISTANCE) {
      if (!near) throw new SearchError("not_sortable", `sorting by ${DISTANCE} needs a near filter`);
    } else if (!schema2.sortable.has(k.field)) throw new SearchError("not_sortable", `field ${k.field} is not sortable`);
    if (k.dir !== void 0 && k.dir !== "asc" && k.dir !== "desc")
      throw new SearchError("invalid_request", `sort ${k.field}: dir must be asc or desc`);
    out.push({ field: k.field, dir: k.dir ?? "asc" });
  }
  return out;
}
function checkFacets(schema2, facets) {
  const out = [...new Set(facets ?? [])];
  for (const f of out) if (!schema2.facets.has(f)) throw new SearchError("not_facetable", `field ${f} is not a facet`);
  return out;
}
function disjunctiveFields(req, facets, filters) {
  const d = req.disjunctiveFacets;
  if (!d) return [];
  if (d !== true && !Array.isArray(d))
    throw new SearchError("invalid_request", "disjunctiveFacets must be true or a list of facet fields");
  const wanted = d === true ? facets : d;
  for (const f of wanted)
    if (!facets.includes(f)) throw new SearchError("invalid_request", `disjunctive facet ${f} is not in facets`);
  return wanted.filter((f) => filters.some((x) => x.field === f));
}
var withoutField = (filters, field) => filters.filter((f) => f.field !== field);
var MAX_COLLAPSE_DEPTH = 5e3;
function checkCollapse(schema2, req) {
  const c = req.collapse;
  if (c === void 0 || c === null) return null;
  if (typeof c !== "object" || typeof c.field !== "string")
    throw new SearchError("invalid_request", "collapse needs a field");
  const f = c.field;
  if (!schema2.filterable.has(f) && !schema2.facets.has(f))
    throw new SearchError("not_filterable", `collapse field ${f} must be filterable or a facet`);
  if (schema2.stored && !schema2.stored.includes(f) && !schema2.facets.has(f))
    throw new SearchError("invalid_request", `collapse field ${f} must be stored`);
  if (c.depth !== void 0 && !(Number.isInteger(c.depth) && c.depth >= 1 && c.depth <= MAX_COLLAPSE_DEPTH))
    throw new SearchError("invalid_request", `collapse.depth must be an integer 1\u2026${MAX_COLLAPSE_DEPTH}`);
  return { field: f, ...c.depth !== void 0 ? { depth: c.depth } : {} };
}
var now = () => typeof performance !== "undefined" ? performance.now() : Date.now();
var ms = (t) => Math.round(t * 100) / 100;

// ../src/edge-search/packages/core/src/compress.ts
function gzipStream() {
  return new CompressionStream("gzip");
}
var DEFAULT_MAX_LINE = 16 * 1024 * 1024;
async function* readLines(stream, o = {}) {
  const max = o.maxLineLength ?? DEFAULT_MAX_LINE;
  const reader = stream.pipeThrough(new TextDecoderStream()).getReader();
  let pending = [];
  let pendingLen = 0;
  let line = 0;
  const strip = (s) => s.endsWith("\r") ? s.slice(0, -1) : s;
  try {
    for (; ; ) {
      const { value, done } = await reader.read();
      if (done) break;
      let start = 0;
      for (let nl = value.indexOf("\n"); nl >= 0; nl = value.indexOf("\n", start)) {
        const piece = value.slice(start, nl);
        line++;
        if (pendingLen + piece.length > max) throw new Error(`line ${line} is longer than ${max} characters`);
        yield strip(pending.length ? pending.join("") + piece : piece);
        pending = [];
        pendingLen = 0;
        start = nl + 1;
      }
      if (start < value.length) {
        const rest = value.slice(start);
        pendingLen += rest.length;
        if (pendingLen > max) throw new Error(`line ${line + 1} is longer than ${max} characters`);
        pending.push(rest);
      }
    }
    if (pendingLen) yield strip(pending.join(""));
  } finally {
    reader.releaseLock();
  }
}
function ndjsonStream(records, o = {}) {
  const target = o.chunkChars ?? 64 * 1024;
  const enc = new TextEncoder();
  const it = Symbol.asyncIterator in records ? records[Symbol.asyncIterator]() : records[Symbol.iterator]();
  return new ReadableStream(
    {
      async pull(controller) {
        const parts = [];
        let n = 0;
        while (n < target) {
          const r = await it.next();
          if (r.done) {
            if (parts.length) controller.enqueue(enc.encode(parts.join("")));
            controller.close();
            return;
          }
          const s = (typeof r.value === "string" ? r.value : JSON.stringify(r.value)) + "\n";
          parts.push(s);
          n += s.length;
        }
        controller.enqueue(enc.encode(parts.join("")));
      },
      async cancel(reason) {
        await it.return?.(reason);
      }
    },
    { highWaterMark: 0 }
  );
}
function concat(chunks, total) {
  if (chunks.length === 1) return chunks[0];
  const out = new Uint8Array(total ?? chunks.reduce((a, c) => a + c.byteLength, 0));
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.byteLength;
  }
  return out;
}

// ../src/edge-search/packages/core/src/blob.ts
var MIN_PART_SIZE = 5 * 1024 * 1024;
var DEFAULT_PART_SIZE = 8 * 1024 * 1024;
async function putStream(store, key, stream, o = {}) {
  const partSize = o.partSize ?? DEFAULT_PART_SIZE;
  const meta = {};
  if (o.httpMetadata) meta.httpMetadata = o.httpMetadata;
  if (o.customMetadata) meta.customMetadata = o.customMetadata;
  const multipart = typeof store.createMultipartUpload === "function";
  const reader = stream.getReader();
  let chunks = [];
  let held = 0;
  let bytes = 0;
  let upload = null;
  const parts = [];
  const send = async (data) => {
    upload ??= await store.createMultipartUpload(key, meta);
    parts.push(await upload.uploadPart(parts.length + 1, data));
  };
  try {
    for (; ; ) {
      const { value, done } = await reader.read();
      if (done) break;
      if (!value.byteLength) continue;
      chunks.push(value);
      held += value.byteLength;
      bytes += value.byteLength;
      while (multipart && held >= partSize) {
        const all = concat(chunks, held);
        await send(all.subarray(0, partSize));
        const rest = all.slice(partSize);
        chunks = rest.byteLength ? [rest] : [];
        held = rest.byteLength;
      }
    }
    if (!upload) {
      await store.put(key, concat(chunks, held), meta);
      return { bytes, parts: 0 };
    }
    if (held) await send(concat(chunks, held));
    chunks = [];
    await upload.complete(parts);
    return { bytes, parts: parts.length };
  } catch (e) {
    await reader.cancel(e).catch(() => {
    });
    await upload?.abort?.().catch(() => {
    });
    throw e;
  }
}

// ../src/edge-search/packages/backend-memory/src/engine.ts
var PREFIX_WEIGHT = 0.8;
var SYNONYM_WEIGHT = 0.8;
var MAX_PREFIX_EXPANSIONS = 50;
var Engine = class _Engine {
  constructor(schema2, parts) {
    this.schema = schema2;
    this.postings = parts.postings;
    this.lengths = parts.lengths;
    this.heads = parts.heads;
    this.keywords = parts.keywords;
    this.sortValues = parts.sortValues;
    this.size = parts.heads.length;
    this.avgLen = this.lengths.map((ls) => (ls.length ? ls.reduce((a, b) => a + b, 0) / ls.length : 0) || 1);
    const v = /* @__PURE__ */ new Set();
    for (const m of this.postings) for (const t of m.keys()) v.add(t);
    this.vocabSet = v;
    this.vocab = [...v].sort();
  }
  size;
  postings;
  lengths;
  avgLen;
  heads;
  vocab;
  vocabSet;
  /** facet/filter field → values per doc */
  keywords;
  /** sortable field → value per doc */
  sortValues;
  /** Builds the index over documents (array order = doc index). */
  static build(schema2, docs2) {
    const a = schema2.analyzer;
    const postings = schema2.textFields.map(() => /* @__PURE__ */ new Map());
    const lengths = schema2.textFields.map(() => new Array(docs2.length));
    const heads = new Array(docs2.length);
    docs2.forEach((d, n) => {
      schema2.textFields.forEach((f, fi) => {
        const toks = a.terms(textOf(d[f]));
        lengths[fi][n] = toks.length;
        if (fi === 0) heads[n] = toks.join(" ");
        const tf = /* @__PURE__ */ new Map();
        for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);
        for (const [t, c] of tf) {
          const list = postings[fi].get(t);
          if (list) list.push(n, c);
          else postings[fi].set(t, [n, c]);
        }
      });
    });
    return new _Engine(schema2, { postings, lengths, heads, ..._Engine.columns(schema2, docs2) });
  }
  /**
   * Assembles an engine from parts read incrementally (snapshot v3): postings per text field (term → [docIndex, tf,
   * …]), token counts per field and doc, head-field terms per doc. The arrays are adopted, not copied.
   */
  static fromParts(schema2, parts, docs2) {
    if (parts.postings.length !== schema2.textFields.length || parts.lengths.length !== schema2.textFields.length)
      throw new Error("engine parts do not match the schema text fields");
    return new _Engine(schema2, { ...parts, ..._Engine.columns(schema2, docs2) });
  }
  static restore(schema2, s, docs2) {
    if (s.v !== 2) throw new Error(`unknown memory index format ${String(s.v)}`);
    return new _Engine(schema2, {
      postings: schema2.textFields.map((f) => new Map(Object.entries(s.postings[f] ?? {}))),
      lengths: schema2.textFields.map((f) => s.lengths[f] ?? []),
      heads: s.heads,
      ..._Engine.columns(schema2, docs2)
    });
  }
  static columns(schema2, docs2) {
    const keywords = /* @__PURE__ */ new Map();
    for (const f of /* @__PURE__ */ new Set([...schema2.filterable, ...schema2.facets]))
      keywords.set(
        f,
        docs2.map((d) => valuesOf(d[f]))
      );
    const sortValues = /* @__PURE__ */ new Map();
    for (const f of schema2.sortable)
      sortValues.set(
        f,
        docs2.map((d) => sortValue(d[f]))
      );
    return { keywords, sortValues };
  }
  /** Head-field terms of a doc (snapshot v3 writes it on the doc's line). */
  headOf(doc) {
    return this.heads[doc] ?? "";
  }
  /** Token count per text field of a doc (snapshot v3 writes them on the doc's line). */
  lengthsOf(doc) {
    return this.lengths.map((l) => l[doc] ?? 0);
  }
  /**
   * The postings in chunks of at most ~`maxNumbers` numbers each (one huge posting list is its own chunk): what
   * snapshot v3 writes, one chunk per line, so no serialization of the whole index exists at once.
   */
  *postingChunks(maxNumbers = 5e4) {
    for (let fi = 0; fi < this.postings.length; fi++) {
      let terms = [];
      let n = 0;
      for (const e of this.postings[fi]) {
        if (terms.length && n + e[1].length > maxNumbers) {
          yield { field: fi, terms };
          terms = [];
          n = 0;
        }
        terms.push(e);
        n += e[1].length;
      }
      if (terms.length) yield { field: fi, terms };
    }
  }
  toJSON() {
    const postings = {};
    const lengths = {};
    this.schema.textFields.forEach((f, fi) => {
      postings[f] = Object.fromEntries(this.postings[fi]);
      lengths[f] = this.lengths[fi];
    });
    return { v: 2, postings, lengths, heads: this.heads };
  }
  /** Every document matching the query and allowed by `allow` (null = all), best first. */
  match(p, allow, o) {
    const terms = /* @__PURE__ */ new Set();
    const prefixes = [];
    const corrections = /* @__PURE__ */ new Map();
    const N = this.size;
    const scores = /* @__PURE__ */ new Map();
    const matched = /* @__PURE__ */ new Map();
    const excluded = /* @__PURE__ */ new Set();
    for (const t of p.exclude) for (const d of this.docsWith(t, o.docText)) excluded.add(d);
    p.include.forEach((qt, qi) => {
      const hitThisTerm = /* @__PURE__ */ new Set();
      const phraseDocs = qt.phrase ? this.docsWith(qt, o.docText) : null;
      const expansions = [];
      for (let ti = 0; ti < qt.terms.length; ti++) {
        const isLast = ti === qt.terms.length - 1;
        for (const e of this.expand(qt.terms[ti], qt.prefix && isLast, o.fuzzy && !qt.phrase, corrections, prefixes))
          expansions.push(e);
      }
      for (const [t, w] of expansions) {
        terms.add(t);
        this.schema.textFields.forEach((_, fi) => {
          const list = this.postings[fi].get(t);
          if (!list) return;
          const termIdf = idf(N, list.length / 2);
          for (let i = 0; i < list.length; i += 2) {
            const d = list[i];
            if (allow && !allow[d] || excluded.has(d) || phraseDocs && !phraseDocs.has(d)) continue;
            const s = bm25(list[i + 1], this.lengths[fi][d] ?? 0, this.avgLen[fi], termIdf);
            scores.set(d, (scores.get(d) ?? 0) + s * this.schema.weights[fi] * w);
            hitThisTerm.add(d);
          }
        });
      }
      void qi;
      for (const d of hitThisTerm) matched.set(d, (matched.get(d) ?? 0) + 1);
    });
    const nTerms = p.include.length;
    let ranked = [];
    if (!nTerms) {
      for (let d = 0; d < N; d++) if ((!allow || allow[d]) && !excluded.has(d)) ranked.push([d, 0]);
      return { ranked, terms, prefixes, corrections };
    }
    let full = false;
    for (const c of matched.values()) if (c === nTerms) full = true;
    if (o.full !== void 0) full = o.full;
    const head = p.headTerms.join(" ");
    for (const [d, s] of scores) {
      const cov = (matched.get(d) ?? 0) / nTerms;
      if (full && cov < 1) continue;
      let v = s * cov * cov;
      const h = this.heads[d];
      if (h && head) {
        if (h === head) v *= 3;
        else if (h.startsWith(head + " ") || p.include.at(-1)?.prefix && h.startsWith(head)) v *= 1.6;
      }
      ranked.push([d, Math.round(v * 1e6) / 1e6]);
    }
    ranked = ranked.sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    return { ranked, terms, prefixes, corrections, fallback: !full && nTerms > 1 && ranked.length > 0 };
  }
  /** Docs containing a term / phrase exactly (no typos), across text fields. */
  docsWith(qt, docText) {
    let set = /* @__PURE__ */ new Set();
    let first = true;
    for (const t of qt.terms) {
      const s = /* @__PURE__ */ new Set();
      for (const m of this.postings) {
        const list = m.get(t);
        if (list) for (let i = 0; i < list.length; i += 2) s.add(list[i]);
      }
      set = first ? s : new Set([...set].filter((d) => s.has(d)));
      first = false;
      if (!set.size) return set;
    }
    if (qt.terms.length < 2) return set;
    const out = /* @__PURE__ */ new Set();
    const want = qt.terms.join(" ");
    for (const d of set)
      for (let fi = 0; fi < this.schema.textFields.length; fi++) {
        const seq = " " + this.schema.analyzer.terms(docText(d, fi)).join(" ") + " ";
        if (seq.includes(" " + want + " ")) {
          out.add(d);
          break;
        }
      }
    return out;
  }
  /** Vocabulary terms a query term reaches, with weights. */
  expand(term, prefix, fuzzy, corrections, prefixes) {
    const out = /* @__PURE__ */ new Map();
    const put = (t, w) => out.set(t, Math.max(out.get(t) ?? 0, w));
    if (this.vocabSet.has(term)) put(term, 1);
    for (const s of this.schema.analyzer.synonyms(term)) if (this.vocabSet.has(s)) put(s, SYNONYM_WEIGHT);
    let completions = 0;
    if (prefix) {
      prefixes.push(term);
      let i = lowerBound(this.vocab, term);
      while (i < this.vocab.length && this.vocab[i].startsWith(term) && completions < MAX_PREFIX_EXPANSIONS) {
        if (this.vocab[i] !== term) put(this.vocab[i], PREFIX_WEIGHT);
        i++;
        completions++;
      }
    }
    const budget = fuzzy ? typoBudget(term.length) : 0;
    if (budget && !this.vocabSet.has(term) && !completions) {
      const found = fuzzyTerms(this.vocab, term, budget);
      let sameBest = Infinity;
      for (const [v, d] of found) if (v[0] === term[0] && d < sameBest) sameBest = d;
      const cross = term.length >= FIRST_LETTER_MIN_LENGTH;
      let best = null;
      for (const [v, d] of found) {
        if (v[0] !== term[0] && !(cross && d < sameBest)) continue;
        put(v, typoWeight(d));
        if (!best || d < best[1] || d === best[1] && v[0] === term[0] && best[0][0] !== term[0]) best = [v, d];
      }
      if (best) corrections.set(term, best[0]);
    }
    return [...out];
  }
};
function lowerBound(arr, x) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (arr[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// ../src/edge-search/packages/backend-memory/src/memory.ts
var snapshotKey = (name, version) => `${name.split("/").map(encodeURIComponent).join("/")}/${encodeURIComponent(version)}/memory.json.gz`;
var MemoryIndex = class _MemoryIndex {
  constructor(name, schema2, version = "1", docs2, store) {
    this.name = name;
    this.schema = schema2;
    this.version = version;
    this.store = store;
    this.resolved = resolveSchema(schema2);
    if (docs2) this.put(docs2);
  }
  backend = "memory";
  resolved;
  docs = /* @__PURE__ */ new Map();
  seqs = /* @__PURE__ */ new Map();
  nextSeq = 1;
  engine = null;
  order = [];
  orderSeq = [];
  /** Thaws a snapshot (from {@link MemoryIndex.toSnapshot} or R2). Throws on a format or schema mismatch. */
  static fromSnapshot(schema2, s, store) {
    if (s?.v !== 2 || s.backend !== "memory") throw new SearchError("schema_mismatch", "not a v2 memory snapshot");
    const m = new _MemoryIndex(s.name, schema2, s.version, void 0, store);
    if (s.fingerprint !== m.resolved.fingerprint)
      throw new SearchError("schema_mismatch", "snapshot was built with a different schema");
    if (s.seqs.length !== s.docs.length) throw new SearchError("schema_mismatch", "corrupt snapshot");
    s.docs.forEach((d, i) => {
      const id = docId(m.resolved, d);
      m.docs.set(id, d);
      m.seqs.set(id, s.seqs[i]);
    });
    m.nextSeq = s.nextSeq;
    m.order = s.docs;
    m.orderSeq = s.seqs;
    m.engine = Engine.restore(m.resolved, s.index, s.docs);
    if (m.engine.size !== m.docs.size)
      throw new SearchError("schema_mismatch", "snapshot index and documents disagree");
    return m;
  }
  /**
   * Thaws a snapshot from a byte stream of its (already gunzipped) NDJSON, building the index as lines arrive: peak
   * memory ≈ the loaded index plus one line. Reads v3, and v2 (one line, so buffered as before). Throws a
   * `schema_mismatch` SearchError on an unknown version, another schema or a corrupt / truncated snapshot.
   */
  static async fromStream(schema2, stream, store) {
    const bad2 = (why) => new SearchError("schema_mismatch", `corrupt snapshot: ${why}`);
    const lines2 = readLines(stream, { maxLineLength: Infinity });
    let n = 0;
    const parse = (raw) => {
      n++;
      try {
        return JSON.parse(raw);
      } catch {
        throw bad2(`line ${n} is not JSON`);
      }
    };
    const first = await lines2.next();
    if (first.done) throw bad2("empty");
    const head = parse(first.value);
    if (head.v === 2) {
      await lines2.return(void 0);
      return _MemoryIndex.fromSnapshot(schema2, head, store);
    }
    if (head.v !== 3 || head.backend !== "memory")
      throw new SearchError("schema_mismatch", `unknown memory snapshot format ${JSON.stringify(head.v)}`);
    const h = head;
    const m = new _MemoryIndex(h.name, schema2, h.version, void 0, store);
    if (h.fingerprint !== m.resolved.fingerprint)
      throw new SearchError("schema_mismatch", "snapshot was built with a different schema");
    const F = m.resolved.textFields.length;
    const docs2 = [];
    const seqs = [];
    const heads = [];
    const lengths = Array.from({ length: F }, () => []);
    const postings = Array.from({ length: F }, () => /* @__PURE__ */ new Map());
    let chunks = 0;
    let ended = false;
    for await (const raw of lines2) {
      if (!raw) continue;
      if (ended) throw bad2("data after the trailer");
      const r = parse(raw);
      if ("d" in r) {
        if (chunks) throw bad2(`line ${n}: document after postings`);
        const ls = r.n;
        docs2.push(r.d);
        seqs.push(r.s);
        heads.push(r.h);
        for (let fi = 0; fi < F; fi++) lengths[fi].push(ls[fi] ?? 0);
      } else if ("p" in r) {
        const map = postings[r.p];
        if (!map) throw bad2(`line ${n}: unknown field ${String(r.p)}`);
        for (const [t, list] of r.t) map.set(t, list);
        chunks++;
      } else if (r.end === true) {
        if (r.docs !== docs2.length || r.chunks !== chunks || h.docs !== docs2.length) throw bad2("counts disagree");
        ended = true;
      } else throw bad2(`line ${n}: unknown record`);
    }
    if (!ended) throw bad2("truncated");
    docs2.forEach((d, i) => {
      const id = docId(m.resolved, d);
      m.docs.set(id, d);
      m.seqs.set(id, seqs[i]);
    });
    if (m.docs.size !== docs2.length) throw bad2("duplicate ids");
    m.nextSeq = h.nextSeq;
    m.order = docs2;
    m.orderSeq = seqs;
    m.engine = Engine.fromParts(m.resolved, { postings, lengths, heads }, docs2);
    return m;
  }
  async upsert(docs2) {
    return { count: this.put(docs2) };
  }
  async remove(ids) {
    let count = 0;
    for (const raw of ids) {
      const id = String(raw);
      if (this.docs.delete(id)) {
        this.seqs.delete(id);
        count++;
      }
    }
    if (count) this.engine = null;
    return { count };
  }
  async get(ids) {
    const out = [];
    for (const id of ids) {
      const d = this.docs.get(String(id));
      if (d) out.push(d);
    }
    return out;
  }
  async count() {
    return this.docs.size;
  }
  async search(req = {}) {
    return this.searchSync(req);
  }
  /** The memory backend never waits: {@link MemoryIndex.search}, synchronously. */
  searchSync(req = {}) {
    const t02 = now();
    const s = this.resolved;
    const filters = normalizeFilters(s, req.filters);
    const near = checkNear(s, req.near);
    const sort = checkSort(s, req.sort, near);
    const facetFields = checkFacets(s, req.facets);
    const collapse = checkCollapse(s, req);
    const { limit, page: askedPage } = paging(req);
    const parsed = parseQuery(req.q, s.analyzer, { prefix: req.prefix });
    const engine = this.built();
    const key = queryKey(req);
    const after = req.cursor ? decodeCursor(key, req.cursor) : null;
    const pinned = after?.t ?? Date.now();
    const ranking = resolveRanking(s, req, pinned);
    const disjunctive = disjunctiveFields(req, facetFields, filters);
    const base = disjunctive.reduce(withoutField, filters);
    const rest = filters.filter((f) => !base.includes(f));
    let allow = null;
    let baseAllow = null;
    const dist = near ? new Float64Array(engine.size) : null;
    if (filters.length || near) {
      allow = new Uint8Array(engine.size);
      if (disjunctive.length) baseAllow = new Uint8Array(engine.size);
      this.order.forEach((d, i) => {
        if (dist) {
          const p = pointOf(s, d);
          dist[i] = p ? distanceKm(near, p[0], p[1]) : NaN;
          if (!(dist[i] <= near.radiusKm)) return;
        }
        if (!matchesFilters(d, base)) return;
        if (baseAllow) baseAllow[i] = 1;
        if (matchesFilters(d, rest)) allow[i] = 1;
      });
    }
    const matchOpts = {
      fuzzy: req.fuzzy !== false,
      docText: (d, fi) => textOf(this.order[d]?.[s.textFields[fi]])
    };
    const m = parsed.onlyStopWords ? { ranked: [], terms: /* @__PURE__ */ new Set(), prefixes: [], corrections: /* @__PURE__ */ new Map() } : engine.match(parsed, allow, matchOpts);
    let ranked = m.ranked;
    if (ranking && parsed.include.length && !sort.length) {
      ranked = ranked.map(([d, sc]) => {
        const v = sc * boostMultiplier(ranking, (f) => engine.sortValues.get(f)?.[d]);
        return [d, v === 0 ? 0 : Number(v.toPrecision(10))];
      }).sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    }
    const distCol = dist ? Array.from(dist, (x) => Number.isNaN(x) ? null : Math.round(x * 1e3) / 1e3) : [];
    const sortCols = sort.map((k) => k.field === DISTANCE ? distCol : engine.sortValues.get(k.field));
    const keyOf = (d, score) => ({
      v: sort.length ? sortCols.map((c) => c[d] ?? null) : null,
      s: score,
      q: this.orderSeq[d],
      ...ranking ? { t: pinned } : {}
    });
    const cmp = (a, b) => compareKeys(sort, a, b);
    if (sort.length) ranked = [...ranked].sort((a, b) => cmp(keyOf(a[0], a[1]), keyOf(b[0], b[1])));
    let units = ranked;
    const groups = /* @__PURE__ */ new Map();
    if (collapse) {
      const col = engine.keywords.get(collapse.field);
      const best = /* @__PURE__ */ new Map();
      units = [];
      for (const u of ranked) {
        const value = col[u[0]]?.[0] ?? null;
        const g = value === null ? void 0 : best.get(value);
        if (g) g.count++;
        else {
          const ng = { value, count: 1 };
          if (value !== null) best.set(value, ng);
          groups.set(u[0], ng);
          units.push(u);
        }
      }
    }
    const total = units.length;
    const pages = Math.max(1, Math.ceil(total / limit));
    let start;
    if (after) {
      start = units.findIndex(([d, sc]) => cmp(keyOf(d, sc), after) > 0);
      if (start < 0) start = total;
    } else start = (Math.min(askedPage, pages) - 1) * limit;
    const slice = units.slice(start, start + limit);
    const facets = {};
    const wide = disjunctive.length && !parsed.onlyStopWords ? engine.match(parsed, baseAllow, { ...matchOpts, full: !("fallback" in m && m.fallback) }).ranked : [];
    const others = new Map(disjunctive.map((f) => [f, rest.filter((x) => x.field !== f)]));
    for (const f of facetFields) {
      const col = engine.keywords.get(f);
      const c = /* @__PURE__ */ new Map();
      const own = others.get(f);
      if (own) {
        for (const [d] of wide)
          if (own.length === 0 || matchesFilters(this.order[d], own))
            for (const v of col[d] ?? []) c.set(v, (c.get(v) ?? 0) + 1);
      } else for (const [d] of ranked) for (const v of col[d] ?? []) c.set(v, (c.get(v) ?? 0) + 1);
      facets[f] = topValues(c, req.facetLimit ?? DEFAULT_FACET_LIMIT);
    }
    const matcher = makeMatcher(m.terms, m.prefixes);
    const hits = slice.map(([d, score]) => {
      const doc = this.order[d];
      const hit = { id: docId(s, doc), score };
      const shown = project(storedPart(s, doc), req.fields);
      if (shown) hit.doc = shown;
      if (sort.length) hit.sort = sortCols.map((c) => c[d] ?? null);
      if (req.hitCursors) hit.cursor = encodeCursor(key, keyOf(d, score));
      if (dist && !Number.isNaN(dist[d])) hit.distanceKm = Math.round(dist[d] * 1e3) / 1e3;
      const g = groups.get(d);
      if (g) hit.group = { ...g };
      Object.assign(hit, annotate(doc, s.textFields, s.analyzer, matcher, req));
      return hit;
    });
    const lastHit = slice.at(-1);
    const more = start + slice.length < total;
    const res = {
      hits,
      facets,
      total,
      totalExact: true,
      facetsExact: true,
      page: Math.floor(start / limit) + 1,
      pages,
      limit,
      cursor: more && lastHit ? encodeCursor(key, keyOf(lastHit[0], lastHit[1])) : null,
      took: ms(now() - t02),
      version: this.version
    };
    if (collapse) {
      res.collapseExact = true;
      res.meta = { matches: ranked.length };
    }
    if ("fallback" in m && m.fallback) res.meta = { ...res.meta, fallback: true };
    if (m.corrections.size)
      res.suggestion = suggest(
        parsed.include.map((t) => t.raw),
        m.corrections,
        s
      );
    return res;
  }
  toSnapshot() {
    const engine = this.built();
    return {
      v: 2,
      backend: "memory",
      name: this.name,
      version: this.version,
      fingerprint: this.resolved.fingerprint,
      nextSeq: this.nextSeq,
      seqs: this.orderSeq,
      docs: this.order,
      index: engine.toJSON()
    };
  }
  /**
   * The v3 snapshot, one JSON line at a time (no newline), generated lazily from the live index (see the module
   * docs). Later writes don't affect a walk in progress: it serializes the index as built when it started.
   */
  *snapshotLines() {
    const engine = this.built();
    const order = this.order;
    const seqs = this.orderSeq;
    const header = {
      v: 3,
      backend: "memory",
      name: this.name,
      version: this.version,
      fingerprint: this.resolved.fingerprint,
      nextSeq: this.nextSeq,
      docs: order.length,
      fields: [...this.resolved.textFields]
    };
    yield JSON.stringify(header);
    for (let i = 0; i < order.length; i++)
      yield JSON.stringify({ s: seqs[i], h: engine.headOf(i), n: engine.lengthsOf(i), d: order[i] });
    let chunks = 0;
    for (const c of engine.postingChunks()) {
      chunks++;
      yield JSON.stringify({ p: c.field, t: c.terms });
    }
    yield JSON.stringify({ end: true, docs: order.length, chunks });
  }
  /**
   * Streams the v3 snapshot to the store as `<name>/<version>/memory.json.gz` (immutable: new version, new key):
   * serialized, gzipped and uploaded part by part, so it holds at most one upload part (8 MiB) beyond the index.
   */
  async snapshot() {
    if (!this.store) return null;
    const key = snapshotKey(this.name, this.version);
    await putStream(this.store, key, ndjsonStream(this.snapshotLines()).pipeThrough(gzipStream()), {
      httpMetadata: { contentType: "application/x-ndjson", contentEncoding: "gzip" },
      customMetadata: { docs: String(this.docs.size), fingerprint: this.resolved.fingerprint, format: "3" }
    });
    return key;
  }
  /** Every document in index order, `pageSize` per page (exports; no copy of the whole index). */
  async *export(pageSize = 1e3) {
    this.built();
    const order = this.order;
    for (let i = 0; i < order.length; i += pageSize) yield order.slice(i, i + pageSize);
  }
  put(docs2) {
    let n = 0;
    for (const d of docs2) {
      const id = docId(this.resolved, d);
      this.docs.set(id, d);
      if (!this.seqs.has(id)) this.seqs.set(id, this.nextSeq++);
      n++;
    }
    if (n) this.engine = null;
    return n;
  }
  built() {
    if (!this.engine) {
      this.order = [...this.docs.values()];
      this.orderSeq = this.order.map((d) => this.seqs.get(docId(this.resolved, d)));
      this.engine = Engine.build(this.resolved, this.order);
    }
    return this.engine;
  }
};
function compareKeys(sort, a, b) {
  for (let i = 0; i < sort.length; i++) {
    const x = a.v?.[i] ?? null;
    const y = b.v?.[i] ?? null;
    const c = compareValues(x, y);
    if (c) return sort[i].dir === "desc" && x !== null && y !== null ? -c : c;
  }
  if (a.s !== b.s) return b.s - a.s;
  return a.q - b.q;
}
function suggest(raw, corrections, s) {
  return raw.map((w) => {
    const terms = s.analyzer.terms(w.replace(/"/g, ""));
    return terms.some((t) => corrections.has(t)) ? terms.map((t) => corrections.has(t) ? surfaceForm(normalize(w), corrections.get(t)) : t).join(" ") : w;
  }).join(" ");
}

// ../../../../user/oss-explorer/ep-020-edge-search/lab/src/experiment.ts
import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
var mode = process.argv[2] ?? "words";
var here = new URL(".", import.meta.url).pathname;
var docs = JSON.parse(readFileSync(here + "../../sample-oss-explorer.json", "utf8"));
var queries = JSON.parse(readFileSync(here + "../queries.json", "utf8"));
if (mode === "words-android") {
  const Orig = Intl.Segmenter;
  Intl.Segmenter = class {
    inner;
    constructor(l, o) {
      this.inner = new Orig(l, o);
    }
    *segment(s) {
      let i = 0;
      for (const ch of s) {
        yield { segment: ch, index: i, isWordLike: /\p{L}|\p{N}/u.test(ch) };
        i += ch.length;
      }
    }
  };
}
var cjk = mode === "bigrams" ? "bigrams" : "words";
var schema = {
  id: "id",
  fields: { title: { weight: 4 }, body: { weight: 1 } },
  filterable: ["category"],
  facets: ["category"],
  text: { stopWords: false, stemming: false, cjk }
};
var norm = (s) => s.toLowerCase();
var idx;
var t0 = performance.now();
if (mode === "words-android") {
  const raw = readFileSync(here + "../out/snapshot-words.ndjson");
  const stream = new ReadableStream({ start(c) {
    c.enqueue(new Uint8Array(raw));
    c.close();
  } });
  idx = await MemoryIndex.fromStream(schema, stream);
} else {
  idx = new MemoryIndex("oss", schema, "1", docs);
  await idx.search({ q: "\u6696\u8EAB" });
}
var buildMs = performance.now() - t0;
var lines = [...idx.snapshotLines()].join("\n");
if (mode !== "words-android") writeFileSync(here + `../out/snapshot-${mode}.ndjson`, lines);
var gz = gzipSync(Buffer.from(lines)).length;
var rows = [];
var times = [];
for (const { set, q } of queries) {
  const truth = new Set(docs.filter((d) => norm(d.title + "\n" + d.body).includes(norm(q))).map((d) => d.id));
  const s = performance.now();
  const r = await idx.search({ q, limit: 50, prefix: process.env.PREFIX === "1" });
  times.push(performance.now() - s);
  const got = new Set(r.hits.map((h) => h.id));
  const hit = [...truth].filter((x) => got.has(x)).length;
  const extra = [...got].filter((x) => !truth.has(x)).length;
  rows.push({ set, q, truth: truth.size, got: got.size, hit, extra, fallback: !!r.meta?.fallback });
}
times.sort((a, b) => a - b);
var summary = {
  mode,
  prefix: process.env.PREFIX === "1",
  docs: docs.length,
  buildMs: +buildMs.toFixed(1),
  snapshotBytes: lines.length,
  snapshotGzipBytes: gz,
  searchMedianMs: +times[Math.floor(times.length / 2)].toFixed(3),
  node: process.version,
  sets: {}
};
for (const set of [...new Set(queries.map((q) => q.set))]) {
  const rs = rows.filter((r) => r.set === set && r.truth > 0);
  const T = rs.reduce((a, r) => a + r.truth, 0), H = rs.reduce((a, r) => a + r.hit, 0), X = rs.reduce((a, r) => a + r.extra, 0);
  summary.sets[set] = {
    queries: rs.length,
    truthPairs: T,
    found: H,
    recall: +(H / T).toFixed(4),
    extra: X,
    zeroResult: rs.filter((r) => r.got === 0).length
  };
}
writeFileSync(here + `../out/result-${mode}${process.env.PREFIX === "1" ? "-prefix" : ""}.json`, JSON.stringify({ summary, rows }, null, 1));
console.log(JSON.stringify(summary));
