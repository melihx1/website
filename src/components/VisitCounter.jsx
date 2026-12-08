import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { num } from '../lib/format.js';

// Absolute path: the counter lives at the site root on the cPanel host. On hosts
// without PHP (GitHub Pages) the request fails and the badge stays hidden.
const ENDPOINT = '/api/visits.php';

/**
 * Public visit counter for the footer. Registers this visit once the browser is
 * idle (never competes with first paint), then shows total + today's visitors.
 * The server counts each visitor at most once per day, so the POST is safe to
 * repeat on every page load.
 */
export function VisitCounter({ lang, t }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    const run = () => {
      fetch(ENDPOINT, { method: 'POST', signal: ctrl.signal, cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { if (alive && d && Number.isFinite(d.total) && d.total > 0) setStats(d); })
        .catch(() => { /* no counter on this host */ });
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(run, { timeout: 3000 })
      : window.setTimeout(run, 1500);
    return () => {
      alive = false;
      ctrl.abort();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle); else window.clearTimeout(idle);
    };
  }, []);

  if (!stats) return null;
  return (
    <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-ocean-200 bg-ocean-50 px-3 py-1 font-semibold text-ocean-800 dark:border-ocean-700/50 dark:bg-ocean-900/40 dark:text-ocean-200"
      aria-live="polite">
      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{num(stats.total, lang)} {t.visitsTotal}</span>
      <span aria-hidden="true">·</span>
      <span>{num(stats.today, lang)} {t.visitsToday}</span>
    </p>
  );
}
