// Built-in reference exchange rates (1 USD = x). Replace with a live feed by
// setting LIVE_RATES_ENDPOINT (any API returning { rates: { EUR, GBP, TRY } }
// relative to USD, e.g. https://open.er-api.com/v6/latest/USD).
export const RATES_UPDATED = '2026-12-08';
export const LIVE_RATES_ENDPOINT = null;

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.86, locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.75, locale: 'en-GB' },
  TRY: { code: 'TRY', symbol: '₺', rate: 50.0, locale: 'tr-TR' },
};

// Turkish departure tax (yurt dışı çıkış harcı), in TRY. 1,250 TL as of 1 Jan 2026.
export const TR_EXIT_FEE_TRY = 1250;

// Quick budget presets per display currency (round numbers that feel native).
export const BUDGET_PRESETS = {
  USD: [500, 1000, 2500, 5000],
  EUR: [500, 1000, 2500, 5000],
  GBP: [500, 1000, 2000, 4000],
  TRY: [25000, 50000, 125000, 250000],
};
