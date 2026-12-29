// 「幫我修」：AI 寫 Mermaid 常犯的六種錯。只在修完真的畫得出來時才提供。
const q = s => s.replace(/"/g, '#quot;');
const FIX = [
  s => s.replace(/\\n/g, '<br/>'),
  s => /^\s*(graph|flowchart)/m.test(s) ? s.replace(/([\w\u4e00-\u9fff])（([^（）\n]*)）/g, (_, a, b) => `${a}["${q(b)}"]`) : s,           // 全形括號當成方框：B（結束）
  s => /^\s*(graph|flowchart)/m.test(s) ? s.replace(/([\w\u4e00-\u9fff]+)\[(?!["[(\/\\])(.+?)\](?=\s*(?:$|-->|---|-\.|==>|&|;|:::))/gm, (m, a, b) => /[()[\]{}]/.test(b) && !b.includes('-->') ? `${a}["${q(b)}"]` : m) : s,   // 方框裡又有方括號：B[陣列 arr[0]]
  s => /^\s*(graph|flowchart)/m.test(s) ? s.replace(/\[(?![[(\/\\"])([^\]\n]*[(){}（）][^\]\n]*)\]/g, (_, b) => `["${q(b)}"]`).replace(/([\w\u4e00-\u9fff])\{(?![{"])([^}\n]*[()[\]][^}\n]*)\}/g, (_, a, b) => `${a}{"${q(b)}"}`).replace(/\|(?!")([^|\n"]*[(){}[\]][^|\n"]*)\|/g, (_, b) => `|"${q(b)}"|`) : s,   // 文字裡有半形括號，要加引號
  s => /^\s*(graph|flowchart)/m.test(s) ? s.replace(/([^-<=.])->(?!>)/g, '$1-->') : s,                                                // 箭頭少一槓
  s => /^\s*sequenceDiagram/m.test(s) ? s.replace(/^(\s*[^\s:>-][^:>\n-]*-{1,2}>{1,2}\s*)([^\s:]+)[ \t]+([^:\n]+)$/gm, '$1$2: $3').replace(/^(.*:.*?);(.*)$/gm, '$1；$2') : s,   // 訊息前少了冒號
];
export function mend(render, src) {
  const ok = s => { try { render(s, {}); return true } catch { return false } };
  for (const f of FIX) { const s = f(src); if (s !== src && ok(s)) return s }
  let s = src; for (const f of FIX) { s = f(s); if (s !== src && ok(s)) return s }
  return null;
}
