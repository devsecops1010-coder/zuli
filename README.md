# זוּלִי (Zuli) — Chrome extension + site

**זוּלִי** is a privacy-first Chrome extension (MV3) that helps you pay less. On a supported
**product, flight, hotel, or restaurant** page it detects what you're viewing and shows a panel
with **real public comparison links** (Google Shopping/Zap/Amazon/eBay · Google Flights/Skyscanner/Kayak ·
Google Hotels/Booking/Hotels.com · restaurant deals) + coupon search.

- **100% local** — `activeTab` + `storage` only, no network calls, no data collection, no remote code, **no fabricated data, no affiliate injection**.
- **Conservative detection** — vertical chosen by explicit hostname; silent when unsure.

## Repo layout
| path | what |
|---|---|
| `extension/` | the MV3 extension (source of truth) — `manifest.json`, `src/{verticals,panel,content}.js`, `popup.*`, `icons/` |
| `extension/STORE-LISTING.md` | Chrome Web Store listing copy + permission justifications |
| `index.html` · `demo.html` · `privacy.html` | the GitHub Pages site (landing · multi-vertical demo · privacy policy) |
| `download/zuli.zip` | packaged extension for download / store upload |
| `assets/` | icon, screenshots, promo tiles |

## Hosting
GitHub Pages (root). Live: `https://devsecops1010-coder.github.io/zuli/`
(privacy: `…/privacy.html` — this is the listing's privacy URL · demo: `…/demo.html`).

## Update flow (GitHub-only)
Edit → `git add -A && git commit && git push` → Pages rebuilds (~1 min). To re-package the
extension after changing `extension/`, rebuild `download/zuli.zip` from the `extension/` folder.
