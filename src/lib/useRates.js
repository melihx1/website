import { useEffect, useState } from 'react';
import { FALLBACK_RATES, RATES_API, RATES_TIMEOUT_MS, applyRates, ratesApiFor } from '../data/rates.js';

const CACHE_KEY = 'tr-rates-cache';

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
        const res = await fetch(RATES_API, { signal: ctrl.signal, cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const r = data?.rates;
        if (!(r?.EUR > 0 && r?.GBP > 0 && r?.TRY > 0)) throw new Error('Bad payload');
        const next = { date: data.date, rates: { EUR: r.EUR, GBP: r.GBP, TRY: r.TRY } };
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
