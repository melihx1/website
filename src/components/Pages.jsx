import { PAGES } from '../lib/pages.js';

/** In-app view for the static info pages (About / Contact / Privacy). */
export function PageView({ page, lang }) {
  const data = PAGES[page];
  if (!data) return null;
  return (
    <article className="card mx-auto max-w-3xl p-6 sm:p-8">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{data.title[lang]}</h1>
      <div className="mt-4 space-y-4">
        {data.blocks.map((b, i) =>
          b.h ? (
            <h2 key={i} className="pt-2 text-lg font-bold text-emerald-600 dark:text-emerald-400">{b.h[lang]}</h2>
          ) : (
            <p key={i} className="leading-relaxed text-slate-600 dark:text-slate-300">{b.p[lang]}</p>
          ),
        )}
      </div>
    </article>
  );
}
