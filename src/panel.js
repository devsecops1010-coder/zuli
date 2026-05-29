/* זוּלִי — panel builder. Builds real public search links; no fabricated data,
   no inline styles (CSP-safe). Used by content.js and the demo page. */
(() => {
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  function rowHTML(e) {
    return `
      <a class="zuli-row" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">
        <span class="zuli-chip">${esc(e.short)}</span>
        <span class="zuli-rt"><b>${esc(e.name)}</b><span>${esc(e.hint)}</span></span>
        <span class="zuli-go">פתח ›</span>
      </a>`;
  }

  function couponHTML(url, store) {
    return `
      <a class="zuli-row zuli-coupon" href="${esc(url)}" target="_blank" rel="noopener noreferrer">
        <span class="zuli-chip">%</span>
        <span class="zuli-rt"><b>קופונים${store ? " ל־" + esc(store) : ""}</b><span>חיפוש קודי הנחה וקופונים</span></span>
        <span class="zuli-go">פתח ›</span>
      </a>`;
  }

  function panelHTML(query, engines, couponUrl, store) {
    const rows = engines.map(rowHTML).join("");
    return `
      <div class="zuli-header">
        <span class="zuli-logo">₪</span>
        <span class="zuli-title">${esc(window.ZULI_BRAND.name)}<small>${esc(window.ZULI_BRAND.tagline)}</small></span>
        <span class="zuli-badge">🔒 פרטי</span>
        <button class="zuli-x" title="מזער">×</button>
      </div>
      <div class="zuli-query">השווה את <b>${esc(query || "המוצר הזה")}</b> באתרים אחרים:</div>
      <div class="zuli-body">
        ${rows}
        <div class="zuli-section">קופונים</div>
        ${couponHTML(couponUrl, store)}
      </div>
      <div class="zuli-foot">🔒 הכול מקומי · זוּלִי לא אוסף מידע ולא שולח דבר לשרת. הקישורים נפתחים באתרי החיפוש הרשמיים.</div>`;
  }

  const $id = (id) => document.getElementById(id);

  window.ZULI = {
    render(query, store) {
      this.remove();
      const q = window.ZULI_cleanQuery ? window.ZULI_cleanQuery(query) : query;
      const engines = window.ZULI_ENGINES.map((e) => ({
        name: e.name, hint: e.hint, short: e.short, url: e.build(q || ""),
      }));
      const root = document.createElement("div");
      root.id = "zuli-root";
      root.innerHTML = panelHTML(q, engines, window.ZULI_couponUrl(store), store);
      document.documentElement.appendChild(root);

      const tab = document.createElement("button");
      tab.id = "zuli-tab";
      tab.textContent = window.ZULI_BRAND.name;
      tab.addEventListener("click", () => this.expand());
      document.documentElement.appendChild(tab);

      root.querySelector(".zuli-x")?.addEventListener("click", () => this.collapse());
      return root;
    },
    collapse() { $id("zuli-root")?.classList.add("zuli-collapsed"); $id("zuli-tab")?.classList.add("zuli-show"); },
    expand() { $id("zuli-root")?.classList.remove("zuli-collapsed"); $id("zuli-tab")?.classList.remove("zuli-show"); },
    remove() { $id("zuli-root")?.remove(); $id("zuli-tab")?.remove(); },
  };
})();
