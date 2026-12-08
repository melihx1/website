// Exchange rates (1 USD = x) are fetched live from Frankfurter (ECB reference
// rates) on page load. FALLBACK_RATES is used only when the API is unreachable
// and no previously fetched rates are cached in the browser.
export const FX_SYMBOLS = ['EUR', 'GBP', 'TRY', 'JPY', 'CHF', 'AUD', 'CAD'];
export const RATES_API = `https://api.frankfurter.dev/v1/latest?base=USD&symbols=${FX_SYMBOLS.join(',')}`;
// Historical endpoint builder (for the 30-day FX trend). Date = YYYY-MM-DD.
export const ratesApiFor = (date) =>
  `https://api.frankfurter.dev/v1/${date}?base=USD&symbols=${FX_SYMBOLS.join(',')}`;
export const RATES_TIMEOUT_MS = 6000;

export const FALLBACK_RATES = {
  date: '2026-12-08',
  rates: { EUR: 0.86, GBP: 0.75, TRY: 50.0, JPY: 150, CHF: 0.80, AUD: 1.52, CAD: 1.38 },
};

// `rate` is filled at runtime by applyRates(); starts at the fallback values.
export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1 },
  EUR: { code: 'EUR', symbol: '€', rate: FALLBACK_RATES.rates.EUR },
  GBP: { code: 'GBP', symbol: '£', rate: FALLBACK_RATES.rates.GBP },
  TRY: { code: 'TRY', symbol: '₺', rate: FALLBACK_RATES.rates.TRY },
  JPY: { code: 'JPY', symbol: '¥', rate: FALLBACK_RATES.rates.JPY },
  CHF: { code: 'CHF', symbol: 'Fr', rate: FALLBACK_RATES.rates.CHF },
  AUD: { code: 'AUD', symbol: 'A$', rate: FALLBACK_RATES.rates.AUD },
  CAD: { code: 'CAD', symbol: 'C$', rate: FALLBACK_RATES.rates.CAD },
};

/** Applies a { EUR, GBP, … } map; ignores missing/invalid values. */
export function applyRates(rates) {
  for (const code of FX_SYMBOLS) {
    const v = Number(rates?.[code]);
    if (Number.isFinite(v) && v > 0) CURRENCIES[code].rate = v;
  }
}

// Turkish departure tax (yurt dışı çıkış harcı), in TRY. 1,250 TL as of 1 Jan 2026.
export const TR_EXIT_FEE_TRY = 1250;

// Quick budget presets per display currency (round numbers that feel native).
export const BUDGET_PRESETS = {
  USD: [500, 1000, 2500, 5000],
  EUR: [500, 1000, 2500, 5000],
  GBP: [500, 1000, 2000, 4000],
  TRY: [25000, 50000, 125000, 250000],
  JPY: [75000, 150000, 375000, 750000],
  CHF: [500, 1000, 2500, 5000],
  AUD: [800, 1500, 4000, 8000],
  CAD: [700, 1400, 3500, 7000],
};
