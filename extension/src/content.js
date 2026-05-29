/* זוּלִי — content script. Detects the vertical from the hostname (conservative)
   and the query from the page title — locally. No network, no storage of browsing
   data, no tracking. Silent when no confident vertical match. */
(() => {
  function detectQuery() {
    const og = document.querySelector('meta[property="og:title"]')?.getAttribute("content");
    const h1 = document.querySelector("h1")?.textContent?.trim();
    return (og || h1 || document.title || "").trim();
  }

  function run() {
    if (!window.ZULI || !window.ZULI_detect) return;
    const vertical = window.ZULI_detect(location.hostname, location.href);
    if (!vertical) return; // not confident → show nothing
    const store = location.hostname.replace(/^www\./, "");
    window.ZULI.render(detectQuery(), vertical, store);
  }

  function start() {
    if (document.readyState === "complete") setTimeout(run, 600);
    else window.addEventListener("load", () => setTimeout(run, 600), { once: true });
  }

  try {
    chrome.storage.local.get(["zuli_enabled"], (d) => {
      if (d && d.zuli_enabled === false) return;
      start();
    });
  } catch {
    start();
  }
})();
