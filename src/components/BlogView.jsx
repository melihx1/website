import { Fragment } from 'react';
import { ArrowRight, BookOpen, CalendarDays, Languages, PenLine } from 'lucide-react';
import { GUIDES, findGuide, localizeBlogHref } from '../lib/guides.js';
import { AdSlot } from './Extras.jsx';
import { DestinationLinks } from './DestinationLinks.jsx';

// A visible link to the same post in the other language (its dedicated URL).
function LangSwitch({ lang, onSwitchLang }) {
  if (!onSwitchLang) return null;
  return (
    <button type="button" onClick={onSwitchLang}
      className="inline-flex items-center gap-1.5 rounded-full border border-sunset-300 px-3 py-1 text-xs font-semibold text-sunset-600 transition hover:bg-sunset-50 dark:border-sunset-500/40 dark:text-sunset-400 dark:hover:bg-white/5">
      <Languages className="h-3.5 w-3.5" />{lang === 'tr' ? 'English version' : 'Türkçe sürüm'}
    </button>
  );
}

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
  // Comparison table block.
  if (b.table) {
    const tb = b.table[lang];
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>{tb.head.map((h, i) => <th key={i} className="border-b-2 border-sunset-200 px-3 py-2 text-left font-bold dark:border-sunset-500/30">{h}</th>)}</tr>
          </thead>
          <tbody>
            {tb.rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-slate-100 px-3 py-2 text-slate-600 dark:border-white/5 dark:text-slate-300">{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  // FAQ block — collapsible, targets Google's "People also ask".
  if (b.faq) return (
    <div className="space-y-2.5">
      {b.faq[lang].map((f, i) => (
        <details key={i} className="rounded-xl border border-slate-200 p-3 dark:border-white/10">
          <summary className="cursor-pointer font-semibold text-slate-800 dark:text-slate-100">{f.q}</summary>
          <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{f.a}</p>
        </details>
      ))}
    </div>
  );
  // Internal links block — real crawlable <a href> so Google can follow them.
  // On Turkish pages, blog links point to the Turkish blog tree (/go/ unchanged).
  if (b.links) return (
    <ul className="space-y-1.5 border-l-2 border-sunset-200 pl-4 dark:border-sunset-500/30">
      {b.links[lang].map((l, i) => (
        <li key={i}>
          <a href={localizeBlogHref(l.href, lang)} className="font-semibold text-ocean-600 hover:underline dark:text-ocean-400">{l.text} →</a>
        </li>
      ))}
    </ul>
  );
  return <p className="leading-relaxed text-slate-600 dark:text-slate-300">{b.p[lang]}</p>;
}

/** Blog index (slug null) or a single guide article. */
export function BlogView({ slug, lang, t, onOpen, onHome, onGo, onSwitchLang }) {
  const guide = slug ? findGuide(slug) : null;

  if (guide) {
    return (
      <article className="card mx-auto max-w-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={onHome} className="text-sm font-semibold text-sunset-600 hover:underline dark:text-sunset-400">← {t.blogTitle}</button>
          <LangSwitch lang={lang} onSwitchLang={onSwitchLang} />
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{guide.title[lang]}</h1>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><PenLine className="h-3.5 w-3.5" />{t.blogByLabel} {t.blogAuthor}</span>
          <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{fmtDate(guide.date, lang)}</span>
        </p>
        <div className="mt-5 space-y-4">
          {guide.blocks.map((b, i) => (
            <Fragment key={i}>
              <Block b={b} lang={lang} />
              {/* In-article ad after the 3rd block, where the reader is engaged. */}
              {i === 2 && <AdSlot t={t} slot="blog-inline" className="my-6" />}
            </Fragment>
          ))}
        </div>
        {/* End-of-article ad. */}
        <AdSlot t={t} slot="blog-end" className="mt-8" />
        {/* Internal links to every destination page — SEO + discovery. */}
        <div className="mt-8">
          <DestinationLinks lang={lang} t={t} onPick={onGo} />
        </div>
      </article>
    );
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-sunset-500" />
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t.blogTitle}</h1>
        </div>
        <LangSwitch lang={lang} onSwitchLang={onSwitchLang} />
      </div>
      <p className="mt-1 text-slate-500 dark:text-slate-400">{t.blogSub}</p>
      <div className="mt-6 grid gap-4">
        {[...GUIDES].sort((a, b) => (a.date < b.date ? 1 : -1)).map((g, i) => (
          <Fragment key={g.slug}>
            <button type="button" onClick={() => onOpen(g.slug)}
              className="card flex flex-col p-5 text-left transition hover:-translate-y-0.5">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><PenLine className="h-3.5 w-3.5" />{t.blogAuthor}</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{fmtDate(g.date, lang)}</span>
              </p>
              <h2 className="mt-1 text-lg font-bold">{g.title[lang]}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{g.desc[lang]}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sunset-600 dark:text-sunset-400">
                {t.blogRead} <ArrowRight className="h-4 w-4" />
              </span>
            </button>
            {/* Ad between list items, after the 3rd card. */}
            {i === 2 && <AdSlot t={t} slot="blog-list" />}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
