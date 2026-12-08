# TatilHesap — Global Travel Budget & Trip Length Calculator

A bilingual (EN / TR) single-page app. It works out how many days a budget covers in 19 destinations, in three travel styles: Backpacker, Comfort and VIP.

**Stack:** React 18 · Vite · Tailwind CSS 3 · Lucide React. No backend.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm test         # calculation unit tests
```

## How the calculation works
1. **Fixed costs (per person × travelers):** round-trip flight (by origin), visa (by origin passport), Türkiye exit fee (1,250 TL in 2026, only when departing from Türkiye) and travel insurance. All of them can be edited in the "Fixed costs" drawer.
2. **Daily cost (group):** lodging + food + local transport + activities. Each day includes one night of accommodation.
   - Mid/lux rooms hold 2 people (⌈n/2⌉ rooms). Two or more backpackers move from dorm beds to shared budget rooms (1.6× a bed).
   - On comfort trips, taxis are shared (each extra person adds 60%). On VIP trips, one private car carries up to 4 people.
3. `days = floor((budget − fixed) / daily)`. Edge cases: no budget, budget below the fixed costs (shows the shortfall), and fixed costs covered but not a full day.

## Where to configure things
| What | File |
|---|---|
| Country data (USD) | `src/data/countries.js` |
| FX rates, exit fee, live-rate endpoint | `src/data/rates.js` (`LIVE_RATES_ENDPOINT`) |
| Skyscanner / Booking affiliate IDs, AdSense client | `src/config.js` |
| UI copy (EN/TR) | `src/i18n.js` |
| Calculation engine | `src/lib/calc.js` |

All prices are estimates. Check visa rules and live prices before you book.

## License & source protection
This project is **proprietary** — see [`LICENSE`](./LICENSE) (All Rights Reserved / Tüm hakları saklıdır). Viewing the code does not grant any right to reuse it.

The production build obfuscates the application code (see `vite.config.js`): our own logic and data are minified and transformed into unreadable code, while public libraries (React, Lucide) are split into a separate, non-obfuscated `vendor` chunk to keep the page fast. Note that client-side obfuscation only raises the effort to copy the code — it cannot make browser-delivered code truly secret. Keep the repository private if the source must stay confidential.

## Platform features (v2)
- **Two modes:** "Calculate by country" and reverse "Discover by budget" (ranks every destination for a budget, stay length and style).
- **Holiday vs. 1-month living mode** (digital-nomad: furnished rent + bills + internet + groceries → how many months).
- **Visa & season status badges** per route (visa-free / ID-card / visa-on-arrival / required, plus best-value season).
- **Per-person vs. group cost split** with smart sharing.
- **Savings simulator** — toggles that live-update how many extra days you gain.
- **Local money guide** (tipping, payment, airport transfer) per country.
- **Share card** — HTML5 canvas → downloadable PNG (Instagram/X format) + copy text.
- **Popular budget routes** that load into the calculator.
- **SEO:** dynamic per-country/per-language `<title>`/meta, OpenGraph + Twitter cards, WebApplication + FAQPage JSON-LD, single `<h1>`, dynamic long-tail country guide and a 6-question FAQ.
