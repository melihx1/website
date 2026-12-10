import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Info, MapPin, Moon, PlaneTakeoff, RefreshCw, Sun, Umbrella, WifiOff, User, Users, UsersRound, Wallet, Wrench } from 'lucide-react';
import { COUNTRIES, ORIGINS, findCountry } from './data/countries.js';
import { BUDGET_PRESETS, CURRENCIES } from './data/rates.js';
import { useRates } from './lib/useRates.js';
import { calculate, fromUSD, isDomestic, toUSD } from './lib/calc.js';
import { money, num } from './lib/format.js';
import { useDynamicHead } from './lib/head.js';
import { STRINGS } from './i18n.js';
import CountrySelect from './components/CountrySelect.jsx';
import FixedCosts from './components/FixedCosts.jsx';
import { DetailPanel, TierCards } from './components/Results.jsx';
import { AdSlot, Faq, PriceTags } from './components/Extras.jsx';
import {
  CountryGuide, DiscoverPanel, LocalGuide, ModeToggle, PerPersonSplit, PopularRoutes,
  SavingsSimulator, SeoFaq, ShareButton, StatusBadges, Tabs,
} from './components/Features.jsx';
import {
  BestSeason, CompareView, CurrencyConverter, GoalMeter, SavedTrips, SeasonToggle, SurpriseMe, TripChecklist,
} from './components/Features2.jsx';
import { ScrollChrome } from './components/Chrome.jsx';
import { VisitCounter } from './components/VisitCounter.jsx';
import { PageView } from './components/Pages.jsx';
import { VisaDetail } from './components/VisaDetail.jsx';
import { WorldMap } from './components/WorldMap.jsx';
import { RoutePlanner } from './components/RoutePlanner.jsx';
import { BlogView } from './components/BlogView.jsx';
import { DestinationLinks } from './components/DestinationLinks.jsx';
import { GUIDE_SLUGS, findGuide, findGuideByTr, trSlug } from './lib/guides.js';
import { Section } from './components/Section.jsx';
import { slugify } from './lib/site.js';
import { PAGES, PAGE_KEYS } from './lib/pages.js';

const store = {
  get(k, fallback) {
    try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ }
  },
};

const browserTR = typeof navigator !== 'undefined' && /^tr\b/i.test(navigator.language || '');
const ROUTE_FIELDS = ['flight', 'visa', 'insurance'];

// Read a shareable deep link (?from=&to=&budget=&tier=&mode=&lang=&cur=) and the
// per-country static landing page's injected window.__TRIP__. Values are
// validated against the data so a bad link can never crash the app.
function readInitialRoute() {
  const out = {};
  try {
    const q = new URLSearchParams(location.search);
    const trip = (typeof window !== 'undefined' && window.__TRIP__) || {};
    const get = (k) => q.get(k);
    const to = get('to') || trip.to;
    if (to && COUNTRIES.some((c) => c.id === to)) out.dest = to;
    const from = get('from');
    if (from && ORIGINS.some((o) => o.id === from)) out.origin = from;
    const tier = get('tier');
    if (['eco', 'mid', 'lux'].includes(tier)) out.tier = tier;
    const mode = get('mode');
    if (mode === 'trip' || mode === 'living') out.mode = mode;
    const lang = get('lang');
    if (lang === 'en' || lang === 'tr') out.lang = lang;
    const cur = get('cur');
    if (cur && CURRENCIES[cur]) out.cur = cur;
    const b = Number(get('budget'));
    if (Number.isFinite(b) && b > 0) out.budgetUSD = Math.min(b, 1e9);
  } catch { /* no URL access */ }
  return out;
}

// Resolve the blog route and its language from the injected window flags (set
// by the pre-render) or the URL path. English lives at /blog/<slug>/, Turkish
// at /tr/blog/<slugTr>/. `blog` is always the canonical English slug (or
// 'index' / null); `blogLang` is which language page we are on.
function readBlogBoot() {
  try {
    const w = typeof window !== 'undefined' ? window.__BLOG__ : undefined;
    const wl = typeof window !== 'undefined' ? window.__BLOGLANG__ : undefined;
    const lang = wl === 'tr' ? 'tr' : wl === 'en' ? 'en' : null;
    if (w === '') return { blog: 'index', blogLang: lang ?? 'en' };
    if (w && GUIDE_SLUGS.includes(w)) return { blog: w, blogLang: lang ?? 'en' };
    const p = location.pathname;
    let m = p.match(/^\/tr\/blog\/([^/]*)\/?$/);
    if (m) { const g = findGuideByTr(m[1]); return { blog: g ? g.slug : 'index', blogLang: 'tr' }; }
    m = p.match(/^\/blog\/([^/]*)\/?$/);
    if (m) return { blog: GUIDE_SLUGS.includes(m[1]) ? m[1] : 'index', blogLang: 'en' };
    return { blog: null, blogLang: 'en' };
  } catch { return { blog: null, blogLang: 'en' }; }
}

// Path for a blog article/index in a given language (en → /blog/…, tr → /tr/blog/…).
function blogUrl(slug, lang) {
  if (!slug || slug === 'index') return lang === 'tr' ? '/tr/blog/' : '/blog/';
  if (lang === 'tr') { const g = findGuide(slug); return `/tr/blog/${g ? trSlug(g) : slug}/`; }
  return `/blog/${slug}/`;
}

export default function App() {
  const route = useRef(readInitialRoute()).current;
  const boot = useRef(readBlogBoot()).current;
  // On a blog landing page the page language wins (SEO: /blog/ = EN, /tr/blog/ = TR).
  const [lang, setLang] = useState(() => (boot.blog !== null ? boot.blogLang : route.lang ?? store.get('tr-lang', browserTR ? 'tr' : 'en')));
  const [cur, setCur] = useState(() => route.cur ?? store.get('tr-cur', browserTR ? 'TRY' : 'USD'));
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [origin, setOrigin] = useState(() => route.origin ?? store.get('tr-origin', browserTR ? 'TR' : 'GLOBAL'));
  const [dest, setDest] = useState(() => route.dest ?? store.get('tr-dest', 'GE'));
  const [budgetUSD, setBudgetUSD] = useState(() => route.budgetUSD ?? store.get('tr-budget', 1500));
  const [travelers, setTravelers] = useState(() => store.get('tr-travelers', 1));
  const [overrides, setOverrides] = useState({});
  const [tier, setTier] = useState(() => route.tier ?? 'mid');
  const [tab, setTab] = useState('calc');
  // True only when the app booted from a /go/<country>/ landing page (the build
  // injects window.__TRIP__.to there). Drives the country-specific <title> and
  // the country H1 in the hero, so the server-rendered SEO content persists
  // after React mounts. Cleared the moment the user navigates anywhere else.
  const [landing, setLanding] = useState(() => {
    try { return !!(typeof window !== 'undefined' && window.__TRIP__ && window.__TRIP__.to); }
    catch { return false; }
  });
  const [mode, setMode] = useState(() => route.mode ?? 'trip');
  const [lowSeason, setLowSeason] = useState(false);
  const [bufferPct, setBufferPct] = useState(() => store.get('tr-buffer', 0));
  const [infoPage, setInfoPage] = useState(() => {
    try {
      const p = (typeof window !== 'undefined' && window.__PAGE__) || new URLSearchParams(location.search).get('page');
      return PAGE_KEYS.includes(p) ? p : null;
    } catch { return null; }
  });
  const [visaDest, setVisaDest] = useState(() => {
    try {
      const v = (typeof window !== 'undefined' && window.__VISA__) || new URLSearchParams(location.search).get('visa');
      if (v && COUNTRIES.some((c) => c.id === v)) return v;
      const m = location.pathname.match(/^\/visa\/([^/]+)\/?$/);
      const seg = m && m[1];
      return seg ? (COUNTRIES.find((c) => slugify(c.name.en) === seg)?.id ?? null) : null;
    } catch { return null; }
  });
  // Blog route: null = not blog, 'index' = blog home, '<slug>' = an article
  // (always the canonical English slug). The language is driven by `lang`.
  const [blog, setBlog] = useState(boot.blog);
  const ratesInfo = useRates();
  const topRef = useRef(null);
  const calcRef = useRef(null);

  const t = STRINGS[lang];
  const country = findCountry(dest) ?? COUNTRIES[0];

  // Dynamic SEO head (title/description/OG/Twitter/JSON-LD), per country & language.
  const visaCountry = visaDest ? (findCountry(visaDest) ?? COUNTRIES[0]) : null;
  const blogGuide = blog && blog !== 'index' ? findGuide(blog) : null;
  useDynamicHead({
    lang,
    title: blogGuide ? `${blogGuide.title[lang]} | TatilHesap`
      : blog === 'index' ? `${t.blogTitle} | TatilHesap`
      : visaCountry ? `${t.visaPageTitle(visaCountry.name[lang])} | TatilHesap`
      : infoPage ? `${PAGES[infoPage].title[lang]} | TatilHesap`
      // Country-specific title ONLY on a /go/<country>/ landing page; the home
      // page (and every other tab) keeps its own home title.
      : landing && tab === 'calc' ? t.metaTitle(country.name[lang]) : t.metaTitleHome,
    description: blogGuide ? blogGuide.desc[lang]
      : blog === 'index' ? t.blogSub
      : visaCountry ? t.visaPageSub(visaCountry.name[lang])
      : infoPage ? PAGES[infoPage].desc[lang]
      : landing && tab === 'calc' ? t.metaDesc(country.name[lang]) : t.metaDescHome(COUNTRIES.length),
  });

  // Load a saved scenario (popular route / discover pick) into the calculator.
  const loadScenario = useCallback(({ originId, dest: d, budgetUSD: b, tier: ti, mode: m }) => {
    if (originId) setOrigin(originId);
    if (d) setDest(d);
    if (ti) setTier(ti);
    setMode(m === 'living' ? 'living' : 'trip');
    if (Number.isFinite(b)) {
      setBudgetUSD(b);
      setBudgetText(String(Math.round(fromUSD(b, cur))));
    }
    setTab('calc');
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);

  // Open / leave the per-country visa detail page (route: /visa/<slug>/).
  const openVisa = useCallback((id) => {
    setInfoPage(null);
    setLanding(false);
    setVisaDest(id);
    try { history.pushState(null, '', `/visa/${slugify((findCountry(id) ?? COUNTRIES[0]).name.en)}/`); } catch { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  const leaveVisa = useCallback((id) => {
    setVisaDest(null);
    setLanding(false);
    if (id) setDest(id);
    setTab('calc');
    try { history.pushState(null, '', '/'); } catch { /* ignore */ }
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, []);
  // Open the blog index or a specific article, in the current language
  // (EN → /blog/…, TR → /tr/blog/…).
  const openBlog = useCallback((slug = 'index') => {
    setInfoPage(null); setVisaDest(null); setLanding(false); setBlog(slug);
    try { history.pushState(null, '', blogUrl(slug, lang)); } catch { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lang]);
  // Switch the current blog page to the other language's dedicated URL.
  const switchBlogLang = useCallback(() => {
    const next = lang === 'tr' ? 'en' : 'tr';
    setLang(next);
    try { history.pushState(null, '', blogUrl(blog, next)); } catch { /* ignore */ }
  }, [lang, blog]);
  // Header language buttons: on a blog page, change language = navigate to the
  // matching translated URL; elsewhere it just switches the UI language.
  const changeLang = useCallback((l) => {
    if (l === lang) return;
    if (blog !== null) { setLang(l); try { history.pushState(null, '', blogUrl(blog, l)); } catch { /* ignore */ } return; }
    setLang(l);
  }, [lang, blog]);
  // Open a destination's own landing route (/go/<slug>/) from an internal link,
  // keeping the country-specific title and H1 as on a direct visit.
  const openGo = useCallback((id) => {
    const c = findCountry(id) ?? COUNTRIES[0];
    setInfoPage(null); setVisaDest(null); setBlog(null);
    setDest(id); setTab('calc'); setLanding(true);
    try { history.pushState(null, '', `/go/${slugify(c.name.en)}/`); } catch { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
  // Top-menu navigation: switch the main tab, or open the guides route.
  const nav = useCallback((id) => {
    if (id === 'blog') { openBlog('index'); return; }
    setInfoPage(null); setVisaDest(null); setBlog(null); setLanding(false); setTab(id);
    try { history.pushState(null, '', '/'); } catch { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [openBlog]);

  // Persist preferences.
  useEffect(() => { store.set('tr-lang', lang); document.documentElement.lang = lang; }, [lang]);
  useEffect(() => store.set('tr-cur', cur), [cur]);
  useEffect(() => store.set('tr-origin', origin), [origin]);
  useEffect(() => store.set('tr-dest', dest), [dest]);
  useEffect(() => store.set('tr-budget', budgetUSD), [budgetUSD]);
  useEffect(() => store.set('tr-travelers', travelers), [travelers]);
  useEffect(() => store.set('tr-buffer', bufferPct), [bufferPct]);

  // Sync info-page state with browser back/forward (paths like /about/).
  useEffect(() => {
    const onPop = () => {
      try {
        const tbm = location.pathname.match(/^\/tr\/blog\/([^/]*)\/?$/);
        if (tbm) {
          const g = findGuideByTr(tbm[1]);
          setBlog(g ? g.slug : 'index'); setLang('tr'); setInfoPage(null); setVisaDest(null); setLanding(false); return;
        }
        const bm = location.pathname.match(/^\/blog\/([^/]*)\/?$/);
        if (bm) {
          setBlog(GUIDE_SLUGS.includes(bm[1]) ? bm[1] : 'index'); setLang('en'); setInfoPage(null); setVisaDest(null); setLanding(false); return;
        }
        setBlog(null);
        const vm = location.pathname.match(/^\/visa\/([^/]+)\/?$/);
        if (vm) {
          const id = COUNTRIES.find((c) => slugify(c.name.en) === vm[1])?.id ?? null;
          setVisaDest(id); setInfoPage(null); setLanding(false); return;
        }
        setVisaDest(null);
        // A /go/<slug>/ path restores that destination as a landing page.
        const gm = location.pathname.match(/^\/go\/([^/]+)\/?$/);
        if (gm) {
          const id = COUNTRIES.find((c) => slugify(c.name.en) === gm[1])?.id;
          if (id) { setDest(id); setTab('calc'); setLanding(true); setInfoPage(null); return; }
        }
        const seg = location.pathname.split('/').filter(Boolean).pop();
        setInfoPage(PAGE_KEYS.includes(seg) ? seg : null);
        setLanding(false);
      } catch { setInfoPage(null); setVisaDest(null); setBlog(null); setLanding(false); }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // The address bar is deliberately NOT synced to the current scenario, so a
  // normal visit stays at a clean "/" (better image, and cleaner for Google
  // Search Console). Inbound ?from=…&to=… deep links are still honoured on
  // load by readInitialRoute(), and ShareButton shares a budget image, so
  // nothing user-facing depends on the query string being in the address bar.

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('tr-theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }, [dark]);

  // Route-specific overrides (flight/visa/insurance) reset when the route changes; exit fee edits are kept.
  useEffect(() => {
    setOverrides((o) => Object.fromEntries(Object.entries(o).filter(([k]) => !ROUTE_FIELDS.includes(k))));
  }, [origin, dest]);

  // Budget text shown in the input, in the active currency. USD is the source of truth.
  const [budgetText, setBudgetText] = useState(() => String(Math.round(fromUSD(budgetUSD, cur))));
  useEffect(() => {
    setBudgetText(budgetUSD > 0 ? String(Math.round(fromUSD(budgetUSD, cur))) : '');
    // Only re-sync when the currency changes, not while typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);
  // When fresh rates arrive, keep the number the user sees and re-derive USD from it.
  useEffect(() => {
    if (budgetText !== '') setBudgetUSD(toUSD(Number(budgetText), cur));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ratesInfo.rates]);

  const onBudgetInput = (raw) => {
    const digits = raw.replace(/\D/g, '').slice(0, 10);
    setBudgetText(digits);
    setBudgetUSD(digits === '' ? 0 : toUSD(Number(digits), cur));
  };
  const setPreset = (v) => {
    setBudgetText(String(v));
    setBudgetUSD(toUSD(v, cur));
  };

  const setOverride = useCallback((field, usd) => {
    setOverrides((o) => ({ ...o, [field]: usd }));
  }, []);

  // Low-season pricing: discount flights (both modes) and nightly lodging (trip
  // mode) by the destination's typical off-peak saving.
  const seasonAdjust = useMemo(() => {
    if (!lowSeason) return null;
    const f = Math.max(0, 1 - (country.season?.save ?? 0) / 100);
    return { flight: f, lodging: f };
  }, [lowSeason, country]);

  const calcInputs = { budget: budgetUSD, originId: origin, country, travelers, overrides, mode, adjust: seasonAdjust, bufferPct };
  const result = useMemo(
    () => calculate(calcInputs),
    // ratesInfo affects the exit fee (TRY-denominated) when live rates arrive.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [budgetUSD, origin, country, travelers, overrides, mode, seasonAdjust, bufferPct, ratesInfo],
  );

  const travelerMode = travelers === 1 ? 'solo' : travelers === 2 ? 'couple' : 'group';
  const domestic = isDomestic(origin, country);
  const currentPreset = Number(budgetText);
  // On a /go/<country>/ landing page the hero shows the country-specific H1/intro.
  const onLanding = landing && tab === 'calc' && !infoPage && !visaDest && !blog;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ocean-900/90 text-white backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3">
          <a href="/" aria-label={t.home}
            onClick={(e) => { e.preventDefault(); setInfoPage(null); setVisaDest(null); setBlog(null); setLanding(false); setTab('calc'); try { history.pushState(null, '', '/'); } catch { /* ignore */ } window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 font-extrabold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-sunset-500 text-ocean-950">
              <PlaneTakeoff className="h-5 w-5" />
            </span>
            <span className="text-lg">Tatil<span className="text-sunset-400">Hesap</span></span>
          </a>
          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <div className="flex rounded-full bg-white/10 p-0.5 text-xs font-bold ring-1 ring-sunset-400/50" role="group" aria-label={t.language}>
              {['en', 'tr'].map((l) => (
                <button key={l} type="button" onClick={() => changeLang(l)} aria-pressed={lang === l}
                  className={`rounded-full px-2.5 py-1 transition sm:px-3 ${lang === l ? 'bg-sunset-400 text-ocean-950' : 'text-white/70 hover:text-white'}`}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <label className="sr-only" htmlFor="currency">{t.currency}</label>
            <select id="currency" value={cur} onChange={(e) => setCur(e.target.value)}
              className="rounded-full border-0 bg-white/10 py-1.5 pl-3 pr-7 text-xs font-bold text-white outline-none ring-1 ring-white/15 focus:ring-sunset-400 [&>option]:text-slate-900">
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>{c.symbol} {c.code}</option>
              ))}
            </select>
            <button type="button" onClick={() => setDark((d) => !d)} aria-label={t.theme} title={t.theme}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white/20">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div ref={topRef} className="bg-hero pb-28 pt-9 text-white sm:pt-12">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sunset-300">{t.tagline}</p>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {onLanding ? t.landingH1(country.name[lang]) : t.heroTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100/80 sm:text-base">
            {onLanding ? t.landingIntro(country.name[lang]) : t.heroSub}
          </p>
          {!infoPage && !visaDest && !blog && tab === 'calc' && (
            <button type="button"
              onClick={() => { setTab('calc'); requestAnimationFrame(() => calcRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })); }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-sunset-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-sunset-600">
              <Wallet className="h-4 w-4" /> {t.heroCta}
            </button>
          )}
          {/* Top menu */}
          <div className="mt-6">
            <Tabs active={blog ? 'blog' : (infoPage || visaDest) ? null : tab} onNav={nav} t={t} />
          </div>
        </div>
      </div>

      <main className="mx-auto -mt-20 max-w-6xl space-y-8 px-4 pb-16">
        {infoPage && <PageView page={infoPage} lang={lang} />}
        {visaDest && <VisaDetail country={visaCountry} cur={cur} lang={lang} t={t} onCalc={() => leaveVisa(visaDest)} />}
        {blog && <BlogView slug={blog === 'index' ? null : blog} lang={lang} t={t} onOpen={openBlog} onHome={() => openBlog('index')} onGo={openGo} onSwitchLang={switchBlogLang} />}
        {!infoPage && !visaDest && !blog && <>
        {tab === 'discover' && (
          <div className="space-y-6">
            <WorldMap countries={COUNTRIES} lang={lang} t={t} onPick={loadScenario} />
            <DiscoverPanel cur={cur} lang={lang} t={t} initialOrigin={origin} onPick={loadScenario} />
          </div>
        )}
        {tab === 'compare' && (
          <CompareView originId={origin} budgetUSD={budgetUSD} travelers={travelers} mode={mode} tier={tier}
            overrides={overrides} cur={cur} lang={lang} t={t} initialDest={dest} />
        )}
        {tab === 'route' && (
          <RoutePlanner initialOrigin={origin === 'GLOBAL' ? 'TR' : origin} cur={cur} lang={lang} t={t} />
        )}
        {tab === 'calc' && (
        <div className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* Input panel */}
          <section ref={calcRef} className="card h-fit scroll-mt-24 space-y-5 p-5 lg:sticky lg:top-20">
            <ModeToggle mode={mode} setMode={setMode} t={t} />
            <SeasonToggle country={country} on={lowSeason} setOn={setLowSeason} lang={lang} t={t} />
            <div>
              <span className="label"><PlaneTakeoff className="mr-1 inline h-3.5 w-3.5" />{t.from}</span>
              <div className="grid grid-cols-5 gap-1.5" id="origin" role="radiogroup" aria-label={t.from}>
                {ORIGINS.map((o) => (
                  <button key={o.id} type="button" role="radio" aria-checked={origin === o.id} onClick={() => setOrigin(o.id)}
                    title={o.name[lang]}
                    className={`flex flex-col items-center gap-0.5 rounded-xl border px-1 py-2 text-[10px] font-semibold leading-tight transition ${
                      origin === o.id ? 'border-sunset-500 bg-sunset-50 text-sunset-800 dark:bg-sunset-500/10 dark:text-sunset-200' : 'border-slate-200 hover:border-sunset-300 dark:border-white/10'
                    }`}>
                    <span className="text-xl leading-none">{o.flag}</span>
                    <span className="w-full truncate text-center">{o.id === 'GLOBAL' ? 'Global' : o.name[lang]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label" htmlFor="dest"><MapPin className="mr-1 inline h-3.5 w-3.5" />{t.to}</label>
              <CountrySelect id="dest" countries={COUNTRIES} value={dest} onChange={setDest} lang={lang} t={t} />
            </div>

            <div>
              <label className="label" htmlFor="budget"><Wallet className="mr-1 inline h-3.5 w-3.5" />{t.budget}</label>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400">{CURRENCIES[cur].symbol}</span>
                <input id="budget" inputMode="numeric" autoComplete="off" value={budgetText} placeholder="0"
                  onChange={(e) => onBudgetInput(e.target.value)}
                  className="field py-3 pl-10 text-2xl font-extrabold tabular-nums" />
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {budgetUSD > 0 && cur !== 'USD' ? `≈ ${money(budgetUSD, 'USD', lang, { decimals: 0 })} · ` : ''}{t.budgetHint}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {BUDGET_PRESETS[cur].map((v) => (
                  <button key={v} type="button" onClick={() => setPreset(v)}
                    className={`chip ${currentPreset === v ? 'chip-on' : 'chip-off'}`}>
                    {CURRENCIES[cur].symbol}{num(v, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="label">{t.travelers}</span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: 'solo', icon: User, n: 1, label: t.solo },
                  { id: 'couple', icon: Users, n: 2, label: t.couple },
                  { id: 'group', icon: UsersRound, n: 4, label: t.group },
                ].map(({ id, icon: Icon, n, label }) => (
                  <button key={id} type="button" aria-pressed={travelerMode === id}
                    onClick={() => travelerMode !== id && setTravelers(n)}
                    className={`flex flex-col items-center gap-1 rounded-xl border py-2.5 text-xs font-semibold transition ${
                      travelerMode === id ? 'border-sunset-500 bg-sunset-50 text-sunset-800 dark:bg-sunset-500/10 dark:text-sunset-200' : 'border-slate-200 hover:border-sunset-300 dark:border-white/10'
                    }`}>
                    <Icon className="h-4 w-4" />{label}
                  </button>
                ))}
              </div>
              {travelerMode === 'group' && (
                <div className="mt-2.5 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 dark:bg-white/5">
                  <span className="text-sm font-medium">{t.groupSize}</span>
                  <div className="flex items-center gap-2">
                    <button type="button" aria-label="-" onClick={() => setTravelers((n) => Math.max(3, n - 1))}
                      disabled={travelers <= 3}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 font-bold disabled:opacity-40 dark:border-white/10">−</button>
                    <span className="w-6 text-center font-bold tabular-nums">{travelers}</span>
                    <button type="button" aria-label="+" onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                      disabled={travelers >= 12}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 font-bold disabled:opacity-40 dark:border-white/10">+</button>
                  </div>
                </div>
              )}
              {travelers > 1 && <p className="mt-1.5 text-xs text-slate-400">{t.sharingNote}</p>}
            </div>

            <FixedCosts perPerson={result.perPerson} overrides={overrides} setOverride={setOverride}
              showExitFee={origin === 'TR'} domestic={domestic} travelers={result.travelers}
              totalUSD={result.fixed.total} cur={cur} lang={lang} t={t} />

            <div>
              <span className="label"><Umbrella className="mr-1 inline h-3.5 w-3.5" />{t.bufferLabel}</span>
              <div className="flex flex-wrap gap-1.5">
                {[0, 5, 10, 15, 20].map((p) => (
                  <button key={p} type="button" aria-pressed={bufferPct === p} onClick={() => setBufferPct(p)}
                    className={`chip ${bufferPct === p ? 'chip-on' : 'chip-off'}`}>{p}%</button>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                {bufferPct > 0 && result.reserve > 0
                  ? t.bufferReserve(money(result.reserve, cur, lang, { decimals: 0 }))
                  : t.bufferHint}
              </p>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-ocean-50 p-3 text-xs text-ocean-800 dark:bg-white/5 dark:text-sky-200">
              <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <div>
                <span className={`mr-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold ${
                  ratesInfo.status === 'live' ? 'bg-sunset-500/15 text-sunset-700 dark:text-sunset-300'
                    : ratesInfo.status === 'loading' ? 'bg-slate-500/15 text-slate-600 dark:text-slate-300'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'}`}>
                  {ratesInfo.status === 'live' || ratesInfo.status === 'loading'
                    ? <span className={`h-1.5 w-1.5 rounded-full ${ratesInfo.status === 'live' ? 'bg-sunset-500' : 'animate-pulse bg-slate-400'}`} />
                    : <WifiOff className="h-3 w-3" />}
                  {t.rateStatus[ratesInfo.status]}
                </span>
                <p className="mt-1.5 font-semibold">
                  {t.ratesUpdated}: {new Date(`${ratesInfo.date}T12:00:00`).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <p className="mt-1 leading-relaxed">
                  1 USD = {Object.values(CURRENCIES).filter((c) => c.code !== 'USD').map((c) => `${c.symbol}${num(c.rate, lang)}`).join(' · ')}
                </p>
                {cur !== 'USD' && Number.isFinite(ratesInfo.trend?.[cur]) && (
                  <p className={`mt-1 flex items-center gap-1 text-[11px] font-semibold ${ratesInfo.trend[cur] > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-sunset-600 dark:text-sunset-400'}`}>
                    {t.fxTrend(cur, Math.abs(ratesInfo.trend[cur] * 100).toFixed(1), ratesInfo.trend[cur] > 0)}
                  </p>
                )}
                <p className="mt-1 leading-relaxed text-ocean-700/80 dark:text-sky-200/70">{ratesInfo.status === 'live' ? t.ratesNote : t.ratesOffline}</p>
              </div>
            </div>
          </section>

          {/* Results */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white/95 px-4 py-3 text-sm font-semibold shadow-card dark:bg-ocean-900/80">
              <span className="text-lg" role="img" aria-label={ORIGINS.find((o) => o.id === origin)?.name[lang]}>{ORIGINS.find((o) => o.id === origin)?.flag}</span>
              <span>{ORIGINS.find((o) => o.id === origin)?.name[lang]}</span>
              <span className="text-slate-400" aria-hidden="true">→</span>
              <span className="text-lg" role="img" aria-label={country.name[lang]}>{country.flag}</span>
              <span>{country.name[lang]}</span>
              <span className="ml-auto flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Info className="h-3.5 w-3.5" />
                {result.travelers} × · {money(result.budget, cur, lang, { decimals: 0 })}
              </span>
            </div>

            <StatusBadges origin={origin} country={country} lang={lang} t={t} />
            <button type="button" onClick={() => openVisa(dest)}
              className="-mt-2 inline-flex items-center gap-1 self-start text-xs font-semibold text-sunset-600 underline-offset-2 hover:underline dark:text-sunset-400">
              {t.visaDetailsLink(country.name[lang])} →
            </button>
            <TierCards result={result} selected={tier} onSelect={setTier} country={country} cur={cur} lang={lang} t={t} />
            <PerPersonSplit result={result} tier={tier} cur={cur} lang={lang} t={t} />
            <GoalMeter result={result} tier={tier} cur={cur} lang={lang} t={t} />
            <DetailPanel result={result} tier={tier} cur={cur} lang={lang} t={t} />
            <BestSeason country={country} lang={lang} t={t} />
            <ShareButton result={result} tier={tier} origin={origin} country={country} cur={cur} lang={lang} t={t} />
          </div>
        </div>

        {/* Secondary tools — collapsed by default so the result stays the focus */}
        <Section title={t.sectionTools} hint={t.sectionToolsHint} icon={Wrench}>
          {mode === 'trip' && <SavingsSimulator baseResult={result} inputs={calcInputs} tier={tier} cur={cur} lang={lang} t={t} />}
          <div className="grid gap-6 lg:grid-cols-2">
            <SurpriseMe originId={origin} budgetUSD={budgetUSD} travelers={travelers} mode={mode} tier={tier} overrides={overrides} lang={lang} t={t} onPick={loadScenario} />
            <SavedTrips current={{ origin, dest, budgetUSD, tier, mode }} lang={lang} t={t}
              onLoad={(x) => loadScenario({ originId: x.origin, dest: x.dest, budgetUSD: x.budgetUSD, tier: x.tier, mode: x.mode })} />
            <TripChecklist origin={origin} country={country} lang={lang} t={t} />
            <CurrencyConverter cur={cur} lang={lang} t={t} />
          </div>
        </Section>

        {/* Destination guide — collapsed by default */}
        <Section title={t.sectionGuide(country.name[lang])} hint={t.sectionGuideHint} icon={BookOpen}>
          <PriceTags country={country} cur={cur} lang={lang} t={t} />
          <LocalGuide country={country} lang={lang} t={t} />
          <CountryGuide origin={origin} country={country} cur={cur} lang={lang} t={t} />
        </Section>

        <AdSlot t={t} />
        <Faq t={t} />
        </div>
        )}

        {/* Always visible (both tabs) for SEO & discovery */}
        <PopularRoutes lang={lang} t={t} onPick={loadScenario} />
        <DestinationLinks lang={lang} t={t} onPick={openGo} />
        <SeoFaq lang={lang} t={t} />
        </>}
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
        <p className="font-bold text-slate-700 dark:text-slate-200">Tatil<span className="text-sunset-500">Hesap</span> © {new Date().getFullYear()}</p>
        <nav className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-semibold">
          <a href="/blog/" onClick={(e) => { e.preventDefault(); openBlog('index'); }}
            className="transition hover:text-sunset-600 dark:hover:text-sunset-400">{t.blogTitle}</a>
          {PAGE_KEYS.map((key) => (
            <a key={key} href={`/${PAGES[key].slug}/`}
              onClick={(e) => { e.preventDefault(); setVisaDest(null); setBlog(null); setInfoPage(key); try { history.pushState(null, '', `/${PAGES[key].slug}/`); } catch { /* ignore */ } window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="transition hover:text-sunset-600 dark:hover:text-sunset-400">
              {PAGES[key].title[lang]}
            </a>
          ))}
        </nav>
        <p className="mx-auto mt-3 max-w-xl px-4">{t.footer}</p>
        <VisitCounter lang={lang} t={t} />
      </footer>

      <ScrollChrome topLabel={t.backToTop} />
    </div>
  );
}
