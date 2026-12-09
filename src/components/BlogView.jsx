import { ArrowRight, BookOpen, CalendarDays } from 'lucide-react';
import { GUIDES, findGuide } from '../lib/guides.js';

const fmtDate = (d, lang) => {
  try { return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(d)); }
  catch { return d; }
};

function Block({ b, lang }) {
  if (b.h) return <h2 className="pt-3 text-lg font-bold text-sunset-600 dark:text-sunset-400">{b.h[lang]}</h2>;
  if (b.list) return (
    <ul className="list-disc space-y-1.5 pl-5 text-slate-600 dark:text-slate-300">
      {b.list[lang].map((li, i) => <li key={i}>{li}</li>)}
    </ul>
  );
  // Internal links block — real crawlable <a href> so Google can follow them.
  if (b.links) return (
    <ul className="space-y-1.5 border-l-2 border-sunset-200 pl-4 dark:border-sunset-500/30">
      {b.links[lang].map((l, i) => (
        <li key={i}>
          <a href={l.href} className="font-semibold text-ocean-600 hover:underline dark:text-ocean-400">{l.text} →</a>
        </li>
      ))}
    </ul>
  );
  return <p className="leading-relaxed text-slate-600 dark:text-slate-300">{b.p[lang]}</p>;
}

/** Blog index (slug null) or a single guide article. */
export function BlogView({ slug, lang, t, onOpen, onHome }) {
  const guide = slug ? findGuide(slug) : null;

  if (guide) {
    return (
      <article className="card mx-auto max-w-3xl p-6 sm:p-8">
        <button type="button" onClick={onHome} className="text-sm font-semibold text-sunset-600 hover:underline dark:text-sunset-400">← {t.blogTitle}</button>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{guide.title[lang]}</h1>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400"><CalendarDays className="h-3.5 w-3.5" />{fmtDate(guide.date, lang)}</p>
        <div className="mt-5 space-y-4">
          {guide.blocks.map((b, i) => <Block key={i} b={b} lang={lang} />)}
        </div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="flex items-center gap-2">
        <BookOpen className="h-6 w-6 text-sunset-500" />
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t.blogTitle}</h1>
      </div>
      <p className="mt-1 text-slate-500 dark:text-slate-400">{t.blogSub}</p>
      <div className="mt-6 grid gap-4">
        {[...GUIDES].sort((a, b) => (a.date < b.date ? 1 : -1)).map((g) => (
          <button key={g.slug} type="button" onClick={() => onOpen(g.slug)}
            className="card flex flex-col p-5 text-left transition hover:-translate-y-0.5">
            <p className="flex items-center gap-1.5 text-xs text-slate-400"><CalendarDays className="h-3.5 w-3.5" />{fmtDate(g.date, lang)}</p>
            <h2 className="mt-1 text-lg font-bold">{g.title[lang]}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{g.desc[lang]}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sunset-600 dark:text-sunset-400">
              {t.blogRead} <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
