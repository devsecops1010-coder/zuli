/* Multi-vertical demo — switches the mock page + re-renders the זוּלִי panel. */
const SAMPLES = {
  shopping: { emoji: "🌸", kind: "דף מוצר לדוגמה", title: "בושם Miss Dior א.ד.פ לאשה 100 מ״ל", sub: "₪622 · חנות לדוגמה", store: "חנות-לדוגמה" },
  flights:  { emoji: "✈️", kind: "דף טיסה לדוגמה", title: "תל אביב (TLV) ← רומא (FCO)", sub: "הלוך-חזור · יוני", store: "skyscanner.com" },
  hotels:   { emoji: "🏨", kind: "דף מלון לדוגמה", title: "מלון בוטיק במרכז רומא", sub: "2 לילות · 2 אורחים", store: "booking.com" },
  dining:   { emoji: "🍽️", kind: "דף מסעדה לדוגמה", title: "מסעדה איטלקית — תל אביב", sub: "★★★★☆ · איטלקי", store: "מסעדה" },
};

function show(v) {
  const s = SAMPLES[v];
  document.getElementById("m-emoji").textContent = s.emoji;
  document.getElementById("m-kind").textContent = s.kind;
  document.getElementById("m-title").textContent = s.title;
  document.getElementById("m-sub").textContent = s.sub;
  document.querySelectorAll(".switch button").forEach((b) => b.classList.toggle("active", b.dataset.v === v));
  if (window.ZULI && window.ZULI_VERTICALS) {
    window.ZULI.render(s.title, window.ZULI_VERTICALS[v], s.store);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".switch button").forEach((b) =>
    b.addEventListener("click", () => show(b.dataset.v))
  );
  show("shopping");
});
