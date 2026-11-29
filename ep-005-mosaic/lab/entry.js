// 開源探索誌 #005：Mosaic + DuckDB-WASM，在瀏覽器裡交叉篩選 300 萬班航班
// 打包：npx esbuild entry.js --bundle --minify --format=iife --global-name=FL --outfile=../../ep-005-mosaic/mosaic.bundle.js
import * as vg from '@uwdata/vgplot';
import * as duckdb from '@duckdb/duckdb-wasm';
import { makeClient } from '@uwdata/mosaic-core';

export async function init({ base, data, el, width = 600, preagg = true, onStats, onTiming, onStage }) {
  const T = { start: performance.now() };
  onStage?.('啟動資料庫引擎…');
  const worker = new Worker(base + 'duckdb-browser-base.worker.js');
  const db = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
  await db.instantiate(base + 'duckdb-base.wasm');
  T.engine = performance.now();
  onStage?.('下載航班資料（8.4 MB）…');
  const resp = await fetch(data);
  if (!resp.ok) throw new Error('資料檔下載失敗：HTTP ' + resp.status);
  let buf = new Uint8Array(await resp.arrayBuffer());
  // 有些伺服器會自動解壓 .gz；開頭是 1f 8b 才自己解
  if (buf[0] === 0x1f && buf[1] === 0x8b) {
    const ds = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
    buf = new Uint8Array(await new Response(ds).arrayBuffer());
  }
  T.download = performance.now();
  const conn = new vg.DuckDBWASMConnector({ duckdb: db });
  const raw = await conn.getConnection();
  await raw.insertArrowFromIPCStream(buf, { name: 'raw_flights' });
  buf = null;
  // 量每次重算花多久：從篩選改變，到所有查詢都回來（沒有待處理的查詢、再等 40 毫秒確認沒有新查詢）才記一筆
  let t0 = 0, nq = 0, inflight = 0, lastDone = 0, timer = null;
  const q = conn.query.bind(conn);
  conn.query = async (r) => {
    inflight++; clearTimeout(timer);
    try { return await q(r); }
    finally {
      inflight--; lastDone = performance.now();
      if (t0) nq++;
      if (t0 && inflight === 0) {
        timer = setTimeout(() => {
          if (inflight === 0 && t0) { const ms = lastDone - t0, n = nq; t0 = 0; nq = 0; onTiming?.({ ms, queries: n }); }
        }, 40);
      }
    }
  };
  const coord = vg.coordinator();
  coord.logger(null);
  coord.databaseConnector(conn);
  coord.preaggregator.enabled = preagg;
  onStage?.('把 300 萬筆整理成表格…');
  await coord.exec(`CREATE TABLE flights AS SELECT
      (minute / 60.0)::FLOAT AS time,
      LEAST(GREATEST(delay, -60), 180)::SMALLINT AS delay_c,
      delay, distance
    FROM raw_flights`);
  await coord.exec('DROP TABLE raw_flights');
  T.table = performance.now();
  const brush = vg.Selection.crossfilter();
  const PRESET = { reset() {} };
  brush.addEventListener('value', () => { clearTimeout(timer); if (!t0) { t0 = performance.now(); nq = 0; } });
  const h = width < 420 ? 120 : 150;
  const hist = (field, steps) => vg.plot(
    vg.rectY(vg.from('flights'), { x: vg.bin(field, { steps }), y: vg.count(), fill: 'gainsboro', inset: 0.5 }),
    vg.rectY(vg.from('flights', { filterBy: brush }), { x: vg.bin(field, { steps }), y: vg.count(), fill: 'steelblue', inset: 0.5 }),
    vg.intervalX({ as: brush }),
    vg.xDomain(vg.Fixed), vg.xLabel(null), vg.yLabel(null), vg.yTickFormat('s'),
    vg.width(width), vg.height(h), vg.marginLeft(40), vg.marginRight(14), vg.marginTop(8)
  );
  const plots = {
    time: hist('time', 24),
    delay_c: hist('delay_c', 48),
    distance: hist('distance', 50),
  };
  const labels = { time: '起飛時刻（幾點）', delay_c: '抵達誤點（分鐘；負數＝提早，超過 180 算最右格）', distance: '飛行距離（英里）' };
  for (const [k, p] of Object.entries(plots)) {
    const box = document.createElement('div'); box.className = 'demo-chart'; box.dataset.field = k;
    const cap = document.createElement('p'); cap.className = 'demo-cap'; cap.textContent = labels[k];
    p.setAttribute('aria-hidden', 'true'); // 圖的文字說明寫在外層 #demoPlots
    box.append(cap, p); el.appendChild(box);
  }
  makeClient({
    coordinator: coord, selection: brush,
    query: (filter) => vg.Query.from('flights').select({
      n: vg.count(), d: vg.avg('delay'), late: vg.avg(vg.sql`(delay > 15)::INT`)
    }).where(filter),
    queryResult: (t) => { const r = t.toArray()[0]; onStats?.({ n: Number(r.n), d: r.d, late: r.late }); },
  });
  return {
    db, coord, brush, T,
    setPreagg(on) { coord.preaggregator.enabled = on; },
    // 預設按鈕：用程式加一個篩選條件（跟拖曳一樣走 Selection）
    preset(field, range) {
      brush.reset();
      if (range) brush.update({ source: PRESET, clients: new Set(), value: range,
        predicate: vg.isBetween(field, range) });
    },
    clear() { brush.reset(); },
    // 直接查：給 Demo 的預設按鈕與 QA 用
    async sql(s) { return (await coord.query(s)).toArray(); },
  };
}
