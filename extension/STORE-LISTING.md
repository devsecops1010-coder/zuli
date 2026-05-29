# זוּלִי — Chrome Web Store listing (v1.1, multi-vertical)

> ⚠️ Confirm the name **"זוּלִי / Zuli" is free** (Web Store search + trademark) before publishing.
> Sequencing tip: it's safest to let the focused **v1.0 (shopping)** pass review first, then ship this
> **v1.1 (adds flights/hotels/dining)** as an update with the per-domain justifications below.

## Why it's compliant
- **Original identity** — not a copy of any existing extension.
- **No fabricated data** — builds **real public search links** per vertical (Google Shopping/Zap/Amazon/eBay; Google Flights/Skyscanner/Kayak; Google Hotels/Booking/Hotels.com; restaurant deals/menu searches).
- **Privacy by design** — `activeTab` + `storage` only, no network calls, no data collection, no remote code, no affiliate injection. MV3.
- **Conservative detection** — vertical chosen by explicit hostname match; **silent when unsure** (no wrong panels).

## Listing fields
- **Name:** זוּלִי — השוואת מחירים וקופונים
- **Category:** Shopping · **Language:** Hebrew
- **Short description (≤132):** מזהה מה אתם צופים בו — מוצר, טיסה, מלון או מסעדה — ומציע השוואת מחיר וקופונים באתרים אחרים. מקומי ופרטי.
- **Detailed description:**
  > זוּלִי עוזר לכם לשלם פחות. בכל דף מוצר, טיסה, מלון או מסעדה באתר נתמך, זוּלִי מזהה מה אתם צופים בו
  > ומציג חלונית עם קישורי השוואה מהירים (Google Shopping, זאפ, Google Flights, Skyscanner, Booking, ועוד)
  > וחיפוש קופונים — במרחק קליק. שום מידע גלישה לא נאסף ולא נשלח לאף שרת: הכול מקומי. הרשאות מינימליות בלבד.

## Single purpose (paste)
```
Help the user find a better price or deal for what they are currently viewing — a product, flight, hotel, or restaurant — by building real public search/comparison links locally from the current page's title.
```

## Permission justifications (paste)
- **activeTab** — "Read the current page's item/trip title to build comparison & coupon search links. Used only on the supported sites; nothing is transmitted."
- **storage** — "Persist one on/off preference locally."
- **Content-script host matches** — "Curated, per-vertical list of sites the user shops/books on, so the comparison panel can appear there: shopping (Amazon, AliExpress, eBay, KSP, Ivory, Bug, Terminal X, Last-Price); flights (Skyscanner, Kayak, Kiwi, El Al, Google Flights); hotels (Booking, Hotels.com, Agoda, Trivago, Airbnb, Expedia); dining (Rest.co.il, Tripadvisor). It reads only the page title and transmits nothing."
- **Remote code:** None — all code is in the package.

## Data usage (Privacy tab)
- Collects **no** user data (leave all data-type boxes unchecked).
- Certify: ☑ not sold to third parties · ☑ not used for unrelated purposes · ☑ not for creditworthiness.
- **Privacy policy URL:** `https://devsecops1010-coder.github.io/zuli/privacy.html`

## Assets
- Store icon 128×128: `icons/icon128.png`
- Screenshots 1280×800: open the live demo and switch verticals, or use the bundled `assets/` images.
