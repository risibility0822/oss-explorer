/* 臨時對白配音包：讀台詞表（CSV／TSV）、念法替換表。頁面與 lab/src/lines.mjs 共用。 */
(function (g) {
  "use strict";
  function splitRows(text, sep) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += ch;
      } else if (ch === '"' && cell === "") q = true;
      else if (ch === sep) { row.push(cell); cell = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += ch;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows.map((r) => r.map((c) => c.trim())).filter((r) => r.some((c) => c));
  }
  const ID_NAMES = ["id", "key", "line_id", "編號"];
  const SPK_NAMES = ["speaker", "character", "role", "voice", "角色", "聲音"];
  const TXT_NAMES = ["text", "line", "dialogue", "台詞", "內容"];
  function safeId(s) {
    const t = String(s).normalize("NFKC").replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^[._]+|[._]+$/g, "").slice(0, 60);
    return t || "";
  }
  function parseScript(text) {
    text = String(text || "").replace(/^﻿/, "");
    const problems = [];
    const first = text.split(/\r?\n/).find((l) => l.trim()) || "";
    const sep = first.includes("\t") ? "\t" : (first.split(",").length >= first.split(";").length ? "," : ";");
    let rows = splitRows(text, sep);
    if (!rows.length) return { rows: [], problems: ["台詞表是空的：每行一句，格式是「編號,角色,台詞」。"] };
    const head = rows[0].map((c) => c.toLowerCase());
    let iId = head.findIndex((c) => ID_NAMES.includes(c)), iSp = head.findIndex((c) => SPK_NAMES.includes(c)), iTx = head.findIndex((c) => TXT_NAMES.includes(c));
    if (iTx >= 0) rows = rows.slice(1);
    else {
      const n = rows[0].length;
      if (n >= 3) { iId = 0; iSp = 1; iTx = 2; }
      else if (n === 2) { iId = -1; iSp = 0; iTx = 1; }
      else { iId = -1; iSp = -1; iTx = 0; }
    }
    const seen = new Map(), out = [];
    rows.forEach((r, k) => {
      const lineNo = k + 1;
      const txt = (iTx >= 0 ? r.slice(iTx).join(sep === "\t" ? " " : ", ") : "").trim();
      if (!txt) { problems.push(`第 ${lineNo} 行沒有台詞，已略過。`); return; }
      let id = iId >= 0 ? safeId(r[iId] || "") : "";
      if (!id) id = "line_" + String(out.length + 1).padStart(3, "0");
      if (seen.has(id)) { const n = seen.get(id) + 1; seen.set(id, n); problems.push(`編號「${id}」重複，第 ${lineNo} 行改名為 ${id}_${n}。`); id = id + "_" + n; }
      else seen.set(id, 1);
      const speaker = (iSp >= 0 ? (r[iSp] || "") : "").trim() || "NARRATOR";
      out.push({ id, speaker, text: txt });
    });
    return { rows: out, problems };
  }
  function parseGlossary(text) {
    return String(text || "").split(/\r?\n/).map((l) => l.split(/\s*(?:=|→|->)\s*/)).filter((p) => p.length === 2 && p[0].trim() && p[1].trim())
      .map(([a, b]) => ({ from: a.trim(), to: b.trim() }));
  }
  function applyGlossary(text, list) {
    let t = text;
    for (const { from, to } of list) {
      const esc = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      t = t.replace(new RegExp("(^|[^\\p{L}\\p{N}])" + esc + "(?=$|[^\\p{L}\\p{N}])", "gu"), (m, pre) => pre + to);
    }
    return t;
  }
  const api = { parseScript, parseGlossary, applyGlossary, safeId };
  g.VoScript = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
