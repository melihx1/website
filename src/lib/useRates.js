import { useEffect, useState } from 'react';
import { FALLBACK_RATES, RATES_API, RATES_TIMEOUT_MS, FX_SYMBOLS, applyRates, ratesApiFor } from '../data/rates.js';

const CACHE_KEY = 'tr-rates-cache';

// Pulls the full { EUR, GBP, TRY, JPY, … } map for the symbols we support from a
// raw rates object, keeping only finite positive values.
function pickRates(raw) {
  const out = {};
  for (const code of FX_SYMBOLS) {
    const v = Number(raw?.[code]);
    if (Number.isFinite(v) && v > 0) out[code] = v;
  }
  return out;
}

// Primary source: Frankfurter (ECB reference rates, base USD).
async function fetchFrankfurter(signal) {
  const res = await fetch(RATES_API, { signal, cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const rates = pickRates(data?.rates);
  if (!(rates.EUR > 0 && rates.GBP > 0 && rates.TRY > 0)) throw new Error('Bad payload');
  return { date: data.date, rates };
}

// Backup source: open.er-api.com (free, no key, base USD, daily). Used only when
// Frankfurter is unreachable, so the app keeps showing live rates.
async function fetchBackup(signal) {
  const res = await fetch('https://open.er-api.com/v6/latest/USD', { signal, cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const rates = pickRates(data?.rates);
  if (!(rates.EUR > 0 && rates.GBP > 0 && rates.TRY > 0)) throw new Error('Bad payload');
  // Prefer the provider's own update date; fall back to today.
  let date = new Date().toISOString().slice(0, 10);
  const ts = Number(data?.time_last_update_unix);
  if (Number.isFinite(ts) && ts > 0) date = new Date(ts * 1000).toISOString().slice(0, 10);
  return { date, rates };
}

// YYYY-MM-DD for `days` ago (used by the 30-day FX trend).
function daysAgo(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

function readCache() {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY));
    return c && c.date && c.rates ? c : null;
  } catch {
    return null;
  }
}

/**
 * Loads live FX rates from Frankfurter on mount (and again when the browser
 * comes back online). Falls back to the last cached live rates, then to the
 * built-in FALLBACK_RATES.
 * status: 'loading' | 'live' | 'cached' | 'fallback'
 */
export function useRates() {
  const [info, setInfo] = useState(() => {
    const cached = readCache();
    const src = cached ?? FALLBACK_RATES;
    applyRates(src.rates);
    return { status: 'loading', date: src.date, rates: src.rates };
  });

  useEffect(() => {
    let alive = true;

    const load = async () => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), RATES_TIMEOUT_MS);
      try {
        // Try the ECB source first, then the backup, before giving up to cache.
        let next;
        try {
          next = await fetchFrankfurter(ctrl.signal);
        } catch (primaryErr) {
          if (ctrl.signal.aborted) throw primaryErr;
          next = await fetchBackup(ctrl.signal);
        }
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
        if (!alive) return;
        applyRates(next.rates);
        setInfo({ status: 'live', ...next });
        // 30-day FX trend (best-effort; never blocks the main rates).
        try {
          const hres = await fetch(ratesApiFor(daysAgo(30)), { cache: 'no-store' });
          if (hres.ok) {
            const hd = await hres.json();
            const old = hd?.rates;
            if (old && alive) {
              const trend = {};
              for (const code of Object.keys(next.rates)) {
                const o = Number(old[code]); const n = Number(next.rates[code]);
                if (o > 0 && n > 0) trend[code] = (n - o) / o; // +ve = USD stronger vs code
              }
              setInfo((prev) => ({ ...prev, trend, trendFrom: hd.date }));
            }
          }
        } catch { /* trend is optional */ }
      } catch {
        if (!alive) return;
        const cached = readCache();
        const src = cached ?? FALLBACK_RATES;
        applyRates(src.rates);
        setInfo({ status: cached ? 'cached' : 'fallback', date: src.date, rates: src.rates });
      } finally {
        clearTimeout(timer);
      }
    };

    load();
    const onOnline = () => load();
    window.addEventListener('online', onOnline);
    return () => {
      alive = false;
      window.removeEventListener('online', onOnline);
    };
  }, []);

  return info;
}
