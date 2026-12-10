import { MapPin } from 'lucide-react';
import { COUNTRIES } from '../data/countries.js';
import { slugify } from '../lib/site.js';

/**
 * Real, crawlable <a href="/go/<slug>/"> links to every destination page.
 * Google follows them; in-app they navigate client-side via onPick (so the SPA
 * opens that country without a full reload), while middle-click / crawlers use
 * the href. Rendered on the home page and under each blog article.
 */
export function DestinationLinks({ lang, t, onPick }) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <MapPin className="h-5 w-5 text-sunset-500" />
        <div>
          <h2 className="text-lg font-bold">{t.allDestinations}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.allDestinationsSub}</p>
        </div>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3 lg:grid-cols-4">
        {COUNTRIES.map((c) => (
          <li key={c.id}>
            <a href={`/go/${slugify(c.name.en)}/`}
              onClick={(e) => { if (onPick) { e.preventDefault(); onPick(c.id); } }}
              className="flex items-center gap-2 rounded-lg px-1.5 py-1 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-sunset-600 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-sunset-400">
              <span className="text-base leading-none">{c.flag}</span>
              <span className="truncate">{c.name[lang]}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
