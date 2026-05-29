/* זוּלִי — comparison sources. 100% local: just builds public search URLs.
   No catalog, no fabricated prices, no network calls, no data collection. */
(() => {
  window.ZULI_BRAND = {
    name: "זוּלִי",
    en: "Zuli",
    tagline: "השוואת מחירים וקופונים — מקומי ופרטי",
  };

  // Where to compare. Each builds a real, public search URL from the product name.
  window.ZULI_ENGINES = [
    { id: "google", name: "Google Shopping", hint: "השוואת מחירים גלובלית", short: "G", color: "#4285F4",
      build: (q) => `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(q)}` },
    { id: "zap", name: "זאפ השוואת מחירים", hint: "מחירים בישראל", short: "Z", color: "#e3000f",
      build: (q) => `https://www.zap.co.il/search.aspx?keyword=${encodeURIComponent(q)}` },
    { id: "amazon", name: "Amazon", hint: "חנות עולמית", short: "a", color: "#ff9900",
      build: (q) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}` },
    { id: "ebay", name: "eBay", hint: "יד שנייה וחדש", short: "e", color: "#86b817",
      build: (q) => `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(q)}` },
  ];

  // Coupon helper: a real search for coupons of the current store (no fake codes).
  window.ZULI_couponUrl = (store) =>
    `https://www.google.com/search?q=${encodeURIComponent((store || "") + " קופון קוד הנחה")}`;

  // Clean a page title into a product query.
  window.ZULI_cleanQuery = (raw) => {
    let t = (raw || "").trim().replace(/\s*[|\-–—·][^|\-–—·]{0,40}$/u, "").trim();
    return t.slice(0, 90);
  };
})();
