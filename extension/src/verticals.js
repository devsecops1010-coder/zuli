/* זוּלִי — verticals config. 100% local: only builds public search URLs.
   No catalog, no fabricated prices, no network, no data collection, no affiliate. */
(() => {
  const enc = encodeURIComponent;

  window.ZULI_BRAND = {
    name: "זוּלִי",
    tagline: "השוואת מחירים וקופונים — מקומי ופרטי",
  };

  // Each vertical: where it's detected (hosts) + the real comparison engines (URL builders).
  window.ZULI_VERTICALS = {
    flights: {
      id: "flights", label: "טיסה",
      hosts: [/skyscanner\./, /kayak\./, /kiwi\.com/, /momondo\./, /wizzair\./, /ryanair\./, /easyjet\./, /elal\.co\.il/, /israir\.co\.il/, /arkia\./, /google\.[a-z.]+\/travel\/flights/],
      engines: [
        { name: "Google Flights", hint: "השוואת טיסות", short: "✈", build: (q) => `https://www.google.com/travel/flights?q=${enc("flights " + q)}` },
        { name: "Skyscanner", hint: "טיסות זולות", short: "S", build: () => `https://www.skyscanner.com/` },
        { name: "Kayak", hint: "השוואת טיסות", short: "K", build: () => `https://www.kayak.com/flights` },
      ],
    },
    hotels: {
      id: "hotels", label: "מלון",
      hosts: [/booking\.com/, /hotels\.com/, /agoda\./, /trivago\./, /airbnb\./, /trip\.com/, /expedia\./, /google\.[a-z.]+\/travel\/search/],
      engines: [
        { name: "Google Hotels", hint: "השוואת מלונות", short: "G", build: (q) => `https://www.google.com/travel/search?q=${enc(q)}` },
        { name: "Booking.com", hint: "מלונות וצימרים", short: "B", build: (q) => `https://www.booking.com/searchresults.html?ss=${enc(q)}` },
        { name: "Hotels.com", hint: "מלונות", short: "H", build: (q) => `https://www.hotels.com/Hotel-Search?destination=${enc(q)}` },
      ],
    },
    dining: {
      id: "dining", label: "מסעדה",
      hosts: [/rest\.co\.il/, /ontopo\./, /thefork\./, /tripadvisor\.[a-z.]+\/Restaurant/],
      engines: [
        { name: "מבצעים וקופונים", hint: "הנחות למסעדה הזו", short: "%", build: (q) => `https://www.google.com/search?q=${enc(q + " מבצעים קופון הנחה")}` },
        { name: "תפריט וביקורות", hint: "לפני שמזמינים", short: "★", build: (q) => `https://www.google.com/search?q=${enc(q + " תפריט ביקורות")}` },
      ],
    },
    shopping: {
      id: "shopping", label: "מוצר", default: true, coupon: true,
      hosts: [/amazon\./, /aliexpress\./, /ebay\./, /ksp\.co\.il/, /ivory\.co\.il/, /bug\.co\.il/, /terminalx\./, /last-price\.co\.il/],
      engines: [
        { name: "Google Shopping", hint: "השוואת מחירים גלובלית", short: "G", build: (q) => `https://www.google.com/search?tbm=shop&q=${enc(q)}` },
        { name: "זאפ השוואת מחירים", hint: "מחירים בישראל", short: "Z", build: (q) => `https://www.zap.co.il/search.aspx?keyword=${enc(q)}` },
        { name: "Amazon", hint: "חנות עולמית", short: "a", build: (q) => `https://www.amazon.com/s?k=${enc(q)}` },
        { name: "eBay", hint: "יד שנייה וחדש", short: "e", build: (q) => `https://www.ebay.com/sch/i.html?_nkw=${enc(q)}` },
      ],
    },
  };

  window.ZULI_couponUrl = (store) =>
    `https://www.google.com/search?q=${enc((store || "") + " קופון קוד הנחה")}`;

  window.ZULI_cleanQuery = (raw) => {
    let t = (raw || "").trim().replace(/\s*[|\-–—·][^|\-–—·]{0,40}$/u, "").trim();
    return t.slice(0, 90);
  };

  // Conservative detection: explicit host match only. Order matters; first wins.
  // Returns null when not confident → caller stays silent (silence beats a wrong panel).
  window.ZULI_detect = (hostname, href) => {
    for (const k of ["flights", "hotels", "dining", "shopping"]) {
      const v = window.ZULI_VERTICALS[k];
      if (v.hosts.some((re) => re.test(hostname) || (href && re.test(href)))) return v;
    }
    return null;
  };
})();
