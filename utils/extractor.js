// Pindahkan function extractPlayerResponse dari server.js ke sini

// ======= Fungsi bantu: ekstrak ytInitialPlayerResponse =======
export function extractPlayerResponse(html) {
  const key = "ytInitialPlayerResponse";
  const idx = html.indexOf(key);
  if (idx === -1) return null;

  const sub = html.slice(idx);
  const eq = sub.indexOf("=");
  if (eq === -1) return null;

  let i = idx + eq + 1;
  while (/\s/.test(html[i])) i++;

  if (html[i] !== "{" && html[i] !== "[") return null;

  const openChar = html[i];
  const closeChar = openChar === "{" ? "}" : "]";
  let depth = 0,
    start = i,
    end = i;

  while (end < html.length) {
    if (html[end] === openChar) depth++;
    else if (html[end] === closeChar) depth--;
    end++;
    if (depth === 0) break;
  }

  const jsonStr = html.slice(start, end);
  try {
    return JSON.parse(jsonStr);
  } catch (err) {
    console.error("❌ Gagal parse JSON:", err.message);
    return null;
  }
}
