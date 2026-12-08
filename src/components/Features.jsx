import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, ArrowRight, BadgeCheck, BookOpen, CalendarDays, CalendarRange, Check, ChevronDown, Compass,
  Copy, CreditCard, Download, Hand, Home, Image as ImageIcon, PlaneLanding, Scale, Search, Share2, Sparkles,
  Route, Sun, TrendingUp, User, Users, UsersRound, Wallet, X,
} from 'lucide-react';
import { COUNTRIES, ORIGINS, findOrigin } from '../data/countries.js';
import { CONTINENTS } from '../data/geo.js';
import { CURRENCIES } from '../data/rates.js';
import { TIERS, calculate, discover, visaStatus } from '../lib/calc.js';
import { countryGuide, POPULAR_ROUTES, SEO_FAQ } from '../lib/seo.js';
import { money, moneyCeil, num } from '../lib/format.js';

const TIER_META = {
  eco: { accent: 'text-sunset-600 dark:text-sunset-400', soft: 'bg-sunset-50 dark:bg-sunset-500/10' },
  mid: { accent: 'text-sky-600 dark:text-sky-400', soft: 'bg-sky-50 dark:bg-sky-500/10' },
  lux: { accent: 'text-amber-600 dark:text-amber-400', soft: 'bg-amber-50 dark:bg-amber-500/10' },
};

/* 1 — Main tabs: calculate vs discover */
export function Tabs({ active, onNav, t }) {
  const items = [
    { id: 'calc', icon: Wallet, label: t.tabCalc },
    { id: 'discover', icon: Compass, label: t.tabDiscover },
    { id: 'compare', icon: Scale, label: t.tabCompare },
    { id: 'route', icon: Route, label: t.tabRoute },
    { id: 'blog', icon: BookOpen, label: t.blogTitle },
  ];
  return (
    <nav className="flex flex-wrap gap-1 rounded-2xl bg-white/10 p-1 backdrop-blur" aria-label={t.menu}>
      {items.map(({ id, icon: Icon, label }) => (
        <button key={id} aria-current={active === id ? 'page' : undefined} onClick={() => onNav(id)}
          className={`flex flex-1 basis-32 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-bold transition ${
            active === id ? 'bg-white text-ocean-900 shadow dark:bg-ocean-800 dark:text-white' : 'text-white/80 hover:text-white'
          }`}>
          <Icon className="h-4 w-4" />{label}
        </button>
      ))}
    </nav>
  );
}

/* 2 — Holiday vs 1-month living mode */
export function ModeToggle({ mode, setMode, t }) {
  const items = [
    { id: 'trip', icon: CalendarDays, label: t.modeTrip, sub: t.modeTripSub },
    { id: 'living', icon: Home, label: t.modeLiving, sub: t.modeLivingSub },
  ];
  return (
    <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label={`${t.modeTrip} / ${t.modeLiving}`}>
      {items.map(({ id, icon: Icon, label, sub }) => (
        <button key={id} type="button" role="radio" aria-checked={mode === id} onClick={() => setMode(id)}
          className={`rounded-xl border p-2.5 text-left transition ${
            mode === id ? 'border-sunset-500 bg-sunset-50 dark:bg-sunset-500/10' : 'border-slate-200 hover:border-sunset-300 dark:border-white/10'
          }`}>
          <span className="flex items-center gap-1.5 text-sm font-bold"><Icon className="h-4 w-4" />{label}</span>
          <span className="mt-0.5 block text-[11px] leading-tight text-slate-500 dark:text-slate-400">{sub}</span>
        </button>
      ))}
    </div>
  );
}

/* 3 — Visa + season status badges */
const VISA_STYLE = {
  free: 'bg-sunset-100 text-sunset-800 dark:bg-sunset-500/15 dark:text-sunset-300',
  idCard: 'bg-teal-100 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300',
  voa: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300',
  required: 'bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300',
  none: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300',
};
export function StatusBadges({ origin, country, lang, t }) {
  const vs = visaStatus(origin, country);
  return (
    <div className="flex flex-wrap gap-2">
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${VISA_STYLE[vs]}`}>
        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {t.visaLabel}: {t.visaStatuses[vs]}
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800 dark:bg-violet-500/15 dark:text-violet-300">
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        {t.seasonBadge(country.season.save, country.season.months[lang])}
      </span>
    </div>
  );
}

/* 4 — Per-person vs group cost split for the selected tier */
export function PerPersonSplit({ result, tier, cur, lang, t }) {
  const r = result.tiers[tier];
  if (result.travelers < 2 || !(r.status === 'ok' || r.status === 'noDay')) return null;
  const rows = [
    { label: t.groupCost, value: result.fixed.total + r.living, strong: false },
    { label: t.perPersonCost, value: r.perPersonTotal, strong: true },
  ];
  return (
    <div className="grid grid-cols-2 gap-3">
      {rows.map((row) => (
        <div key={row.label} className={`card p-4 ${row.strong ? 'ring-2 ring-sunset-500' : ''}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{row.label}</p>
          <p className={`mt-1 text-xl font-extrabold tabular-nums ${row.strong ? 'text-sunset-600 dark:text-sunset-400' : ''}`}>
            {money(row.value, cur, lang, { decimals: 0 })}
          </p>
          <p className="text-[11px] text-slate-400">{result.travelers} × · {t.split}</p>
        </div>
      ))}
    </div>
  );
}

/* 5 — Savings simulator */
export function SavingsSimulator({ baseResult, inputs, tier, cur, lang, t }) {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState({ flight: false, food: false, lodging: false });
  // Stack these savings on top of any base adjustment already applied (e.g. the
  // low-season discount) rather than replacing it.
  const baseAdj = inputs.adjust || {};
  const adjust = {
    flight: (baseAdj.flight ?? 1) * (on.flight ? 0.8 : 1),
    food: (baseAdj.food ?? 1) * (on.food ? 0.75 : 1),
    lodging: (baseAdj.lodging ?? 1) * (on.lodging ? 0.8 : 1),
  };
  const saved = useMemo(
    () => calculate({ ...inputs, adjust }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [inputs.budget, inputs.originId, inputs.country, inputs.travelers, inputs.overrides, inputs.mode, inputs.adjust, on.flight, on.food, on.lodging],
  );
  const base = baseResult.tiers[tier];
  const now = saved.tiers[tier];
  const gain = base.status === 'ok' || base.status === 'noDay' ? now.days - base.days : 0;
  const anyOn = on.flight || on.food || on.lodging;

  const toggles = [
    { id: 'flight', label: t.savingFlight, sub: t.savingFlightSub },
    { id: 'food', label: t.savingFood, sub: t.savingFoodSub },
    { id: 'lodging', label: t.savingLodging, sub: t.savingLodgingSub },
  ];

  return (
    <div className="card overflow-hidden">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex w-full items-center gap-3 p-4 text-left">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-sunset-50 text-sunset-600 dark:bg-sunset-500/10 dark:text-sunset-400">
          <TrendingUp className="h-4.5 w-4.5" />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-bold">{t.savingsTitle}</span>
          <span className="block text-xs text-slate-500 dark:text-slate-400">{t.savingsSub}</span>
        </span>
        {anyOn && now.unit === 'day' && (
          <span className="rounded-full bg-sunset-500 px-2.5 py-1 text-xs font-bold text-white">{t.savingsResult(Math.max(0, gain))}</span>
        )}
        <ChevronDown className={`h-4 w-4 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="space-y-2 border-t border-slate-100 p-4 dark:border-white/10">
          {toggles.map(({ id, label, sub }) => (
            <label key={id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-white/10">
              <input type="checkbox" checked={on[id]} onChange={(e) => setOn((s) => ({ ...s, [id]: e.target.checked }))}
                className="h-4 w-4 accent-sunset-500" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{label}</span>
                <span className="block text-xs text-sunset-600 dark:text-sunset-400">{sub}</span>
              </span>
            </label>
          ))}
          <div className="flex items-center justify-between rounded-xl bg-sunset-50 px-4 py-3 dark:bg-sunset-500/10">
            <span className="text-sm font-semibold text-sunset-800 dark:text-sunset-300">
              {anyOn ? (now.unit === 'month' ? t.monthsEnough(now.days) : t.daysEnough(now.days)) : t.savingsNone}
            </span>
            {anyOn && now.unit === 'day' && (
              <span className="text-lg font-extrabold text-sunset-600 dark:text-sunset-400">{t.savingsResult(Math.max(0, gain))}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* 6 — Local money guide */
export function LocalGuide({ country, lang, t }) {
  if (!country.guide) return null;
  const rows = [
    { icon: Hand, label: t.tipping, text: country.guide.tipping[lang] },
    { icon: CreditCard, label: t.payment, text: country.guide.payment[lang] },
    { icon: PlaneLanding, label: t.airport, text: country.guide.airport[lang] },
  ];
  return (
    <section className="card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="text-2xl" role="img" aria-label={country.name[lang]}>{country.flag}</span>
        <div>
          <h2 className="text-lg font-bold">{t.guideTitle}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.guideSub}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {rows.map(({ icon: Icon, label, text }) => (
          <div key={label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-4 dark:border-white/5 dark:bg-white/[0.02]">
            <p className="flex items-center gap-1.5 text-sm font-bold"><Icon className="h-4 w-4 text-sunset-600 dark:text-sunset-400" />{label}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 7 — Viral share card (HTML5 canvas → PNG) */
export function ShareButton({ result, tier, origin, country, cur, lang, t }) {
  const [open, setOpen] = useState(false);
  const r = result.tiers[tier];
  if (!(r.status === 'ok')) return null;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sunset-400 bg-sunset-50/50 py-3 text-sm font-bold text-sunset-700 transition hover:bg-sunset-50 dark:border-sunset-500/40 dark:bg-sunset-500/5 dark:text-sunset-300">
        <Share2 className="h-4 w-4" /> {t.shareBtn}
      </button>
      {open && <ShareModal result={result} tier={tier} origin={origin} country={country} cur={cur} lang={lang} t={t} onClose={() => setOpen(false)} />}
    </>
  );
}

function ShareModal({ result, tier, country, cur, lang, t, onClose }) {
  const canvasRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const r = result.tiers[tier];

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  const budgetStr = money(result.budget, cur, lang, { decimals: 0 });
  const countryName = country.name[lang];
  const unitIsMonth = r.unit === 'month';
  const headline = unitIsMonth
    ? t.shareHeadlineMonths(budgetStr, countryName, t.months(r.days))
    : t.shareHeadline(budgetStr, countryName, r.days);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const W = 1080, H = 1350;
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    // Background gradient (turquoise sea → sunset coral)
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#052b2e'); g.addColorStop(0.55, '#124448'); g.addColorStop(1, '#7c2a10');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // Soft glows
    const glow = (cx, cy, rad, col) => { const rg = x.createRadialGradient(cx, cy, 0, cx, cy, rad); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.fillRect(0, 0, W, H); };
    glow(220, 180, 420, 'rgba(251,94,52,0.38)');
    glow(900, 1150, 480, 'rgba(44,192,192,0.28)');
    x.textAlign = 'center';
    // Brand
    x.fillStyle = 'rgba(255,255,255,0.85)';
    x.font = '700 42px system-ui, sans-serif';
    x.fillText('✈  TatilHesap', W / 2, 120);
    // Flag
    x.font = '150px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    x.fillText(country.flag, W / 2, 310);
    // Big days/months number
    x.fillStyle = '#ff7a54';
    x.font = '900 200px system-ui, sans-serif';
    x.fillText(String(r.days), W / 2, 520);
    x.fillStyle = 'rgba(255,255,255,0.95)';
    x.font = '800 60px system-ui, sans-serif';
    x.fillText(unitIsMonth ? (lang === 'tr' ? 'AY' : (r.days === 1 ? 'MONTH' : 'MONTHS')) : (lang === 'tr' ? 'GÜN' : 'DAYS'), W / 2, 595);
    // Country name
    x.fillStyle = '#fff';
    x.font = '800 76px system-ui, sans-serif';
    x.fillText(countryName, W / 2, 700);
    // Budget pill
    x.fillStyle = 'rgba(255,255,255,0.12)';
    const pillW = 560, pillH = 100, pillX = (W - pillW) / 2, pillY = 745;
    if (x.roundRect) { x.beginPath(); x.roundRect(pillX, pillY, pillW, pillH, 50); x.fill(); }
    else x.fillRect(pillX, pillY, pillW, pillH);
    x.fillStyle = 'rgba(255,255,255,0.7)';
    x.font = '600 30px system-ui, sans-serif';
    x.fillText(lang === 'tr' ? 'BÜTÇE' : 'BUDGET', W / 2 - 120, pillY + 63);
    x.fillStyle = '#fff';
    x.font = '800 52px system-ui, sans-serif';
    x.fillText(budgetStr, W / 2 + 70, pillY + 66);
    // Cost breakdown panel (the one-page budget summary)
    const money0 = (usd) => money(usd, cur, lang, { decimals: 0 });
    const rows = [
      [lang === 'tr' ? 'Uçak (gidiş-dönüş)' : 'Flights (round trip)', money0(result.fixed.flight)],
      [lang === 'tr' ? 'Vize & harçlar' : 'Visa & fees', money0(result.fixed.visa + result.fixed.exitFee)],
      [lang === 'tr' ? 'Seyahat sigortası' : 'Travel insurance', money0(result.fixed.insurance)],
      [unitIsMonth ? (lang === 'tr' ? `Yaşam × ${r.days} ay` : `Living × ${r.days} mo`)
        : (lang === 'tr' ? `Günlük × ${r.days} gün` : `On-ground × ${r.days} d`), money0(r.living)],
    ];
    let yy = 930;
    const lx = 150, rx = W - 150;
    for (const [label, val] of rows) {
      x.textAlign = 'left'; x.fillStyle = 'rgba(255,255,255,0.80)'; x.font = '500 40px system-ui, sans-serif';
      x.fillText(label, lx, yy);
      x.textAlign = 'right'; x.fillStyle = '#fff'; x.font = '700 40px system-ui, sans-serif';
      x.fillText(val, rx, yy);
      yy += 66;
    }
    // Divider + per-person total
    x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(lx, yy - 20); x.lineTo(rx, yy - 20); x.stroke();
    yy += 36;
    x.textAlign = 'left'; x.fillStyle = 'rgba(255,255,255,0.80)'; x.font = '600 42px system-ui, sans-serif';
    x.fillText(lang === 'tr' ? 'Kişi başı toplam' : 'Per person total', lx, yy);
    x.textAlign = 'right'; x.fillStyle = '#ff7a54'; x.font = '800 46px system-ui, sans-serif';
    x.fillText(money0(r.perPersonTotal), rx, yy);
    // Footer
    x.textAlign = 'center';
    x.fillStyle = 'rgba(255,255,255,0.55)';
    x.font = '500 34px system-ui, sans-serif';
    x.fillText('tatilhesap.com', W / 2, 1300);
  }, [country, r, result.fixed, budgetStr, countryName, unitIsMonth, cur, lang]);

  const download = () => {
    const c = canvasRef.current;
    if (!c) return;
    c.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tatilhesap-${country.id}-${r.days}${unitIsMonth ? 'mo' : 'd'}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(`${headline} — TatilHesap`); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { /* clipboard blocked */ }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ocean-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={t.shareTitle} onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm overflow-hidden rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-ocean-900 sm:rounded-3xl">
        <button type="button" onClick={onClose} aria-label={t.close} className="absolute right-3 top-3 z-10 rounded-full bg-black/5 p-1.5 hover:bg-black/10 dark:bg-white/10">
          <X className="h-5 w-5" />
        </button>
        <h2 className="mb-3 flex items-center gap-2 text-base font-bold"><ImageIcon className="h-4 w-4 text-sunset-500" />{t.shareTitle}</h2>
        <canvas ref={canvasRef} className="w-full rounded-2xl shadow-lg" style={{ aspectRatio: '1080 / 1350' }} />
        <p className="mt-3 text-center text-sm font-medium text-slate-600 dark:text-slate-300">{headline}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={copy}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold transition hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
            {copied ? <Check className="h-4 w-4 text-sunset-500" /> : <Copy className="h-4 w-4" />}{copied ? t.copied : t.copyText}
          </button>
          <button type="button" onClick={download}
            className="flex items-center justify-center gap-2 rounded-xl bg-sunset-500 py-2.5 text-sm font-bold text-white transition hover:bg-sunset-600">
            <Download className="h-4 w-4" />{t.downloadPng}
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-slate-400">{t.shareHint}</p>
      </div>
    </div>
  );
}

/* 1 (cont.) — Discover by budget panel */
const STYLE_ICONS = { eco: '🎒', mid: '🏨', lux: '💎' };
export function DiscoverPanel({ cur, lang, t, initialOrigin = 'GLOBAL', onPick }) {
  const [origin, setOrigin] = useState(initialOrigin);
  const [budgetUSD, setBudgetUSD] = useState(1500);
  const [budgetText, setBudgetText] = useState(() => String(Math.round(1500 * CURRENCIES[cur].rate)));
  // Kept as a string so the field can be emptied and typed freely (no snap-to-0).
  const [daysText, setDaysText] = useState('10');
  const [tier, setTier] = useState('eco');
  const [travelers, setTravelers] = useState(1);
  // Keep the displayed amount in the active currency; USD is the source of truth.
  useEffect(() => {
    setBudgetText(budgetUSD > 0 ? String(Math.round(budgetUSD * CURRENCIES[cur].rate)) : '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);
  const onBudget = (raw) => {
    const digits = raw.replace(/\D/g, '').slice(0, 10);
    setBudgetText(digits);
    setBudgetUSD(digits === '' ? 0 : Number(digits) / CURRENCIES[cur].rate);
  };

  // Parsed desired stay: empty / 0 ⇒ no minimum (null). Capped at 90 days.
  const n = parseInt(daysText, 10);
  const desired = Number.isFinite(n) && n > 0 ? Math.min(90, n) : null;
  const onDays = (raw) => {
    const digits = raw.replace(/\D/g, '').slice(0, 3);
    // Clamp so the field and the effective value never disagree.
    setDaysText(digits === '' ? '' : String(Math.min(90, parseInt(digits, 10))));
  };

  // Filters: continent, visa ease, and max flight time from Istanbul.
  const [fCont, setFCont] = useState('all');
  const [fVisa, setFVisa] = useState('all');
  const [fFlight, setFFlight] = useState('all');

  const allRows = useMemo(
    () => discover({ countries: COUNTRIES, budget: budgetUSD, originId: origin, travelers, tier, desiredDays: desired }),
    [budgetUSD, origin, travelers, tier, desired],
  );
  const rows = useMemo(() => allRows.filter((r) => {
    const c = r.country;
    if (fCont !== 'all' && c.continent !== fCont) return false;
    if (fVisa === 'easy' && ['required'].includes(visaStatus(origin, c))) return false;
    if (fVisa === 'free' && !['none', 'free', 'idCard'].includes(visaStatus(origin, c))) return false;
    if (fFlight !== 'all' && c.flightHrsTR > Number(fFlight)) return false;
    return true;
  }), [allRows, fCont, fVisa, fFlight, origin]);
  const reachable = rows.filter((r) => r.affordable);

  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-6">
        <h2 className="text-xl font-bold">{t.discoverTitle}</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.discoverSub}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="label" htmlFor="disc-origin">{t.from}</label>
            <select id="disc-origin" value={origin} onChange={(e) => setOrigin(e.target.value)} className="field">
              {ORIGINS.map((o) => <option key={o.id} value={o.id}>{o.flag} {o.id === 'GLOBAL' ? (lang === 'tr' ? 'Global' : 'Global') : o.name[lang]}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="disc-budget">{t.budget}</label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">{CURRENCIES[cur].symbol}</span>
              <input id="disc-budget" inputMode="numeric" value={budgetText}
                onChange={(e) => onBudget(e.target.value)}
                className="field pl-8 font-bold tabular-nums" />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="disc-days">{t.desiredDays}</label>
            <input id="disc-days" inputMode="numeric" value={daysText} placeholder={t.anyLength}
              onChange={(e) => onDays(e.target.value)}
              className="field tabular-nums" />
            <p className="mt-1 text-[11px] text-slate-400">{desired ? t.minStay(desired) : t.anyLengthHint}</p>
          </div>
          <div>
            <span className="label">{t.travelStyle}</span>
            <div className="grid grid-cols-3 gap-1">
              {TIERS.map((ti) => (
                <button key={ti} type="button" aria-pressed={tier === ti} onClick={() => setTier(ti)}
                  className={`rounded-lg border py-2 text-xs font-bold transition ${tier === ti ? 'border-sunset-500 bg-sunset-50 text-sunset-700 dark:bg-sunset-500/10 dark:text-sunset-300' : 'border-slate-200 dark:border-white/10'}`}>
                  {STYLE_ICONS[ti]} {t.tiers[ti].name}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="label mb-0">{t.travelers}</span>
          {[{ n: 1, icon: User }, { n: 2, icon: Users }, { n: 4, icon: UsersRound }].map(({ n, icon: Icon }) => (
            <button key={n} type="button" aria-pressed={travelers === n} onClick={() => setTravelers(n)}
              className={`chip ${travelers === n ? 'chip-on' : 'chip-off'}`}><Icon className="mr-1 inline h-3.5 w-3.5" />{n === 4 ? '3-4' : n}</button>
          ))}
        </div>

        <div className="mt-5 grid gap-3 border-t border-slate-200/70 pt-4 dark:border-white/10 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="f-cont">{t.filterContinent}</label>
            <select id="f-cont" value={fCont} onChange={(e) => setFCont(e.target.value)} className="field">
              <option value="all">{t.filterAll}</option>
              {Object.entries(CONTINENTS).map(([k, v]) => <option key={k} value={k}>{v[lang]}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-visa">{t.filterVisa}</label>
            <select id="f-visa" value={fVisa} onChange={(e) => setFVisa(e.target.value)} className="field">
              <option value="all">{t.filterAll}</option>
              <option value="easy">{t.filterVisaEasy}</option>
              <option value="free">{t.filterVisaFree}</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-flight">{t.filterFlight}</label>
            <select id="f-flight" value={fFlight} onChange={(e) => setFFlight(e.target.value)} className="field">
              <option value="all">{t.filterAll}</option>
              <option value="3">{t.filterFlightUnder(3)}</option>
              <option value="5">{t.filterFlightUnder(5)}</option>
              <option value="9">{t.filterFlightUnder(9)}</option>
            </select>
          </div>
        </div>
      </section>

      <p className="flex items-center gap-2 px-1 text-sm font-semibold">
        <Compass className="h-4 w-4 text-sunset-500" />
        {reachable.length > 0 ? t.discoverCount(reachable.length) : t.discoverNone}
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <button key={row.country.id} type="button"
            onClick={() => onPick({ dest: row.country.id, originId: origin, budgetUSD, tier })}
            className={`card flex flex-col p-4 text-left transition hover:-translate-y-0.5 ${row.affordable ? '' : 'opacity-60'}`}>
            <div className="flex items-center gap-2">
              <span className="text-2xl" role="img" aria-label={row.country.name[lang]}>{row.country.flag}</span>
              <span className="flex-1 font-bold">{row.country.name[lang]}</span>
              {desired && row.meetsGoal
                ? <span className="rounded-full bg-sunset-100 px-2 py-0.5 text-[10px] font-bold text-sunset-700 dark:bg-sunset-500/15 dark:text-sunset-300">{t.goalMet}</span>
                : row.affordable
                  ? <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">{t.fits}</span>
                  : <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">{t.tooExpensive}</span>}
            </div>
            {row.affordable ? (
              <>
                <p className="mt-3 text-2xl font-extrabold text-sunset-600 dark:text-sunset-400">{num(row.days, lang)} <span className="text-base font-bold text-slate-500 dark:text-slate-400">{t.days}</span></p>
                {desired && !row.meetsGoal
                  ? <p className="text-xs font-medium text-amber-600 dark:text-amber-400">{t.shortOfGoal(desired - row.days)}</p>
                  : row.leftover > 0 && <p className="text-xs font-medium text-sunset-600 dark:text-sunset-400">{t.extraBudget(moneyCeil(row.leftover, cur, lang))}</p>}
              </>
            ) : (
              <p className="mt-3 flex items-center gap-1 text-sm font-medium text-rose-600 dark:text-rose-400">
                <AlertTriangle className="h-3.5 w-3.5" />{t.needMore(moneyCeil(row.shortfall, cur, lang))}
              </p>
            )}
            <span className="mt-3 flex items-center gap-1 border-t border-slate-100 pt-2 text-xs font-semibold text-sunset-600 dark:border-white/10 dark:text-sunset-400">
              {t.plan} <ArrowRight className="h-3 w-3" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* 8 — Popular budget routes */
export function PopularRoutes({ lang, t, onPick }) {
  return (
    <section>
      <h2 className="mb-1 flex items-center gap-2 text-lg font-bold"><Sparkles className="h-5 w-5 text-amber-500" />{t.routesTitle}</h2>
      <p className="mb-3 text-sm text-slate-500 dark:text-slate-400">{t.routesSub}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {POPULAR_ROUTES.map((route) => {
          const o = findOrigin(route.originId);
          const c = COUNTRIES.find((x) => x.id === route.dest);
          return (
            <button key={route.id} type="button" onClick={() => onPick(route)}
              className="card flex items-center gap-3 p-4 text-left transition hover:-translate-y-0.5 hover:ring-2 hover:ring-sunset-400">
              <span className="text-xl" aria-hidden="true">{o?.flag}<span className="mx-0.5 text-slate-300">→</span>{c?.flag}</span>
              <span className="flex-1 text-sm font-semibold leading-tight">{route.title[lang]}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-sunset-500" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* 9 — Dynamic SEO country guide (long-tail content) */
export function CountryGuide({ origin, country, cur, lang, t }) {
  const [open, setOpen] = useState(false);
  const flightUSD = country.flight[origin] ?? country.flight.GLOBAL;
  const exitUSD = origin === 'TR' && origin !== country.id ? 1250 / CURRENCIES.TRY.rate : 0;
  const text = countryGuide({
    country, lang,
    originName: findOrigin(origin)?.name[lang] ?? '',
    flight: money(flightUSD, cur, lang, { decimals: 0 }),
    midDaily: money(country.daily.mid.lodging + country.daily.mid.food + country.daily.mid.transport + country.daily.mid.activities, cur, lang),
    ecoDaily: money(country.daily.eco.lodging + country.daily.eco.food + country.daily.eco.transport + country.daily.eco.activities, cur, lang),
    visaText: t.visaStatuses[visaStatus(origin, country)],
    exitFee: exitUSD ? money(exitUSD, cur, lang, { decimals: 0 }) : null,
    seasonMonths: country.season.months[lang],
    seasonPct: country.season.save,
  });
  const short = text.slice(0, 240);
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <span className="text-xl" role="img" aria-label={country.name[lang]}>{country.flag}</span>
        {t.seoGuideTitle(country.name[lang])}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {open ? text : `${short}…`}
      </p>
      <button type="button" onClick={() => setOpen((o) => !o)}
        className="mt-2 text-sm font-semibold text-sunset-600 hover:underline dark:text-sunset-400">
        {open ? '—' : t.seoReadMore}
      </button>
    </section>
  );
}

/* 9 (cont.) — SEO FAQ accordion */
export function SeoFaq({ lang, t }) {
  const [open, setOpen] = useState(0);
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">{t.seoFaqTitle}</h2>
      <div className="card divide-y divide-slate-100 dark:divide-white/5">
        {SEO_FAQ[lang].map(([q, a], i) => (
          <div key={i}>
            <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
              className="flex w-full items-center gap-3 px-5 py-4 text-left text-sm font-semibold">
              <span className="flex-1">{q}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
