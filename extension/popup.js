/* popup logic (extension page — no inline scripts, CSP-safe). */
const $ = (id) => document.getElementById(id);
const SITE = "https://devsecops1010-coder.github.io/zuli";

try {
  chrome.storage.local.get(["zuli_enabled"], (d) => {
    $("toggle").checked = !d || d.zuli_enabled !== false;
  });
} catch {}

$("toggle").addEventListener("change", (e) => {
  try { chrome.storage.local.set({ zuli_enabled: e.target.checked }); } catch {}
});

function openUrl(url) {
  if (chrome.tabs?.create) chrome.tabs.create({ url });
  else window.open(url, "_blank");
}
$("demo-btn").addEventListener("click", () => openUrl(`${SITE}/demo.html`));
$("privacy-link").addEventListener("click", (e) => { e.preventDefault(); openUrl(`${SITE}/privacy.html`); });

const VLABEL = { shopping: "🛍️ מוצרים", flights: "✈️ טיסות", hotels: "🏨 מלונות", dining: "🍽️ מסעדות" };
const box = $("verticals");
Object.keys(window.ZULI_VERTICALS || {}).forEach((k) => {
  const c = document.createElement("span");
  c.className = "chip";
  c.textContent = VLABEL[k] || window.ZULI_VERTICALS[k].label;
  box.appendChild(c);
});
