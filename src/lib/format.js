import { CURRENCIES } from '../data/rates.js';

/** Formats a USD amount in the chosen currency and UI language. */
export function money(usd, cur, lang, { decimals } = {}) {
  const value = usd * CURRENCIES[cur].rate;
  const noDecimals = cur === 'TRY' || cur === 'JPY';
  const d = decimals ?? (Math.abs(value) < 100 && !noDecimals ? (Number.isInteger(value) ? 0 : 2) : 0);
  return new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
    style: 'currency', currency: cur, minimumFractionDigits: d, maximumFractionDigits: d,
  }).format(value);
}

/** Rounds up to a whole currency unit (so shortfall messages are never understated). */
export function moneyCeil(usd, cur, lang) {
  const value = Math.ceil(usd * CURRENCIES[cur].rate - 1e-9);
  return new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
    style: 'currency', currency: cur, maximumFractionDigits: 0,
  }).format(value);
}

export const num = (n, lang) => new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US').format(n);
