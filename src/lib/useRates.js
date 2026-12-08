import { useEffect, useState } from 'react';
import { FALLBACK_RATES, RATES_API, RATES_TIMEOUT_MS, applyRates } from '../data/rates.js';

const CACHE_KEY = 'tr-rates-cache';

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
