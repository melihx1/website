import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRightLeft, Bookmark, BookmarkCheck, CalendarRange, CheckSquare, Dices, ListChecks,
  MapPin, Scale, Sparkles, Square, Target, Trash2, X,
} from 'lucide-react';
import { COUNTRIES, ORIGINS, findOrigin } from '../data/countries.js';
import { CURRENCIES } from '../data/rates.js';
import { calculate, visaStatus } from '../lib/calc.js';
import { money, num } from '../lib/format.js';

const lstore = {
  get(k, fb) { try { const v = localStorage.getItem(k); return v == null ? fb : JSON.parse(v); } catch { return fb; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } },
};

const VISA_SOFT = {
  none: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
  free: 'bg-sunset-50 text-sunset-700 dark:bg-sunset-500/10 dark:text-sunset-300',
  idCard: 'bg-sunset-50 text-sunset-700 dark:bg-sunset-500/10 dark:text-sunset-300',
  voa: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  required: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
};

/* A — Best-value season + optional low-season pricing toggle */
export function SeasonToggle({ country, on, setOn, lang, t }) {
  const s = country.season;
  if (!s) return null;
  return (
    <div className="rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 dark:border-amber-500/20 dark:bg-amber-500/5">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
          <CalendarRange className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">{t.bestSeason}</p>
          <p className="text-sm font-semibold leading-snug">{s.months[lang]}</p>
          <p className="text-xs text-amber-700/80 dark:text-amber-300/80">{t.seasonSave(s.save)}</p>
        </div>
      </div>
      <label className="mt-2.5 flex cursor-pointer items-center gap-2 rounded-lg bg-white/70 px-3 py-2 text-sm font-medium dark:bg-white/5">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} className="h-4 w-4 accent-amber-500" />
        <span className="flex-1">{t.applyLowSeason}</span>
      </label>
    </div>
  );
}

/* B — Savings-to-goal meter: enter a target stay, see the gap in money */
export function GoalMeter({ result, tier, cur, lang, t }) {
  const r = result.tiers[tier];
  const unitMonth = r.unit === 'month';
  const [text, setText] = useState('');
  const target = Math.max(0, Math.min(unitMonth ? 24 : 365, parseInt(text, 10) || 0));
  const daily = r.daily.total;
  const needed = result.fixed.total + target * daily;
  const diff = result.budget - needed; // + = spare, − = shortfall
  const show = target > 0 && daily > 0;

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"><Target className="h-4 w-4" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">{t.goalTitle}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.goalSub}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <input inputMode="numeric" value={text} placeholder="0"
            onChange={(e) => setText(e.target.value.replace(/\D/g, '').slice(0, 3))}
            className="w-16 rounded-lg border border-slate-200 bg-transparent px-2 py-1.5 text-right text-lg font-bold tabular-nums outline-none focus:border-sky-400 dark:border-white/10" />
          <span className="text-sm font-medium text-slate-500">{unitMonth ? t.goalUnitMonths : t.goalUnitDays}</span>
        </div>
      </div>
      {show && (
        <div className={`mt-3 rounded-xl px-4 py-2.5 text-sm font-semibold ${diff >= 0 ? 'bg-sunset-50 text-sunset-800 dark:bg-sunset-500/10 dark:text-sunset-300' : 'bg-rose-50 text-rose-800 dark:bg-rose-500/10 dark:text-rose-300'}`}>
          {diff >= 0
            ? t.goalMet(money(diff, cur, lang, { decimals: 0 }))
            : <>
                {t.goalNeed(money(-diff, cur, lang, { decimals: 0 }))}
                <span className="mt-0.5 block text-xs font-medium opacity-80">{t.goalPerMonth(money(-diff / 6, cur, lang, { decimals: 0 }))}</span>
              </>}
        </div>
      )}
    </div>
  );
}

/* C — Quick currency converter using the live rates */
export function CurrencyConverter({ cur, lang, t }) {
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState(cur === 'USD' ? 'EUR' : cur);
  const [to, setTo] = useState('USD');
  const codes = Object.keys(CURRENCIES);
  const n = parseFloat(amount.replace(',', '.')) || 0;
  // display-currency amount → USD → other display currency
  const converted = (n / CURRENCIES[from].rate) * CURRENCIES[to].rate;
  const swap = () => { setFrom(to); setTo(from); };
  const sel = (val, set, id) => (
    <select aria-label={id} value={val} onChange={(e) => set(e.target.value)}
      className="rounded-lg border border-slate-200 bg-transparent px-2 py-2 text-sm font-bold outline-none focus:border-sunset-400 dark:border-white/10 [&>option]:text-slate-900">
      {codes.map((c) => <option key={c} value={c}>{CURRENCIES[c].symbol} {c}</option>)}
    </select>
  );
  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-sunset-50 text-sunset-600 dark:bg-sunset-500/10 dark:text-sunset-400"><ArrowRightLeft className="h-4 w-4" /></span>
        <div><p className="text-sm font-bold">{t.convTitle}</p><p className="text-xs text-slate-500 dark:text-slate-400">{t.convSub}</p></div>
      </div>
      <div className="flex items-end gap-2">
        <div className="flex-1">
          <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, '').slice(0, 12))}
            className="field py-2 text-lg font-bold tabular-nums" />
          <div className="mt-1.5">{sel(from, setFrom, 'from')}</div>
        </div>
        <button type="button" onClick={swap} aria-label="swap" className="mb-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
          <ArrowRightLeft className="h-4 w-4" />
        </button>
        <div className="flex-1">
          <div className="field flex items-center py-2 text-lg font-extrabold tabular-nums text-sunset-600 dark:text-sunset-400">
            {num(Math.round(converted * 100) / 100, lang)}
          </div>
          <div className="mt-1.5">{sel(to, setTo, 'to')}</div>
        </div>
      </div>
    </div>
  );
}

/* D — Saved trips (localStorage) */
const TRIPS_KEY = 'tr-saved-trips';
export function SavedTrips({ current, lang, t, onLoad }) {
  const [trips, setTrips] = useState(() => lstore.get(TRIPS_KEY, []));
  useEffect(() => lstore.set(TRIPS_KEY, trips), [trips]);
  const exists = trips.some((x) => x.origin === current.origin && x.dest === current.dest && Math.round(x.budgetUSD) === Math.round(current.budgetUSD) && x.mode === current.mode);
  const add = () => { if (!exists) setTrips((xs) => [{ ...current, id: Date.now() }, ...xs].slice(0, 12)); };
  const del = (id) => setTrips((xs) => xs.filter((x) => x.id !== id));

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"><Bookmark className="h-4 w-4" /></span>
        <div className="min-w-0 flex-1"><p className="text-sm font-bold">{t.savedTitle}</p><p className="text-xs text-slate-500 dark:text-slate-400">{t.savedSub}</p></div>
        <button type="button" onClick={add} disabled={exists}
          className="flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-600 disabled:opacity-50">
          {exists ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}{exists ? t.tripSaved : t.saveTrip}
        </button>
      </div>
      {trips.length === 0 ? (
        <p className="mt-3 text-center text-xs text-slate-400">{t.savedEmpty}</p>
      ) : (
        <ul className="mt-3 space-y-1.5">
          {trips.map((x) => {
            const o = findOrigin(x.origin); const c = COUNTRIES.find((k) => k.id === x.dest);
            if (!c) return null;
            return (
              <li key={x.id} className="flex items-center gap-2 rounded-lg border border-slate-100 px-3 py-2 text-sm dark:border-white/5">
                <span className="text-base">{o?.flag}</span><span className="text-slate-400">→</span><span className="text-base">{c.flag}</span>
                <button type="button" onClick={() => onLoad(x)} className="min-w-0 flex-1 truncate text-left font-medium hover:text-sunset-600">
                  {c.name[lang]} · {money(x.budgetUSD, 'USD', lang, { decimals: 0 })}{x.mode === 'living' ? ` · ${t.modeLiving}` : ''}
                </button>
                <button type="button" onClick={() => del(x.id)} aria-label={t.remove} className="rounded p-1 text-slate-400 hover:text-rose-500"><Trash2 className="h-3.5 w-3.5" /></button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* E — Surprise me: a random destination that fits the current budget */
export function SurpriseMe({ originId, budgetUSD, travelers, mode, tier, overrides, lang, t, onPick }) {
  const [msg, setMsg] = useState(null);
  const roll = () => {
    const fits = COUNTRIES.filter((c) => c.id !== originId)
      .map((c) => ({ c, r: calculate({ budget: budgetUSD, originId, country: c, travelers, overrides, mode }) }))
      .filter(({ r }) => r.tiers[tier].status === 'ok');
    if (fits.length === 0) { setMsg(t.surpriseNone); return; }
    const pick = fits[Math.floor(Math.random() * fits.length)];
    setMsg(null);
    onPick({ dest: pick.c.id });
  };
  return (
    <div className="card flex items-center gap-3 p-4">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-fuchsia-50 text-fuchsia-600 dark:bg-fuchsia-500/10 dark:text-fuchsia-400"><Dices className="h-4.5 w-4.5" /></span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">{t.surpriseTitle}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{msg || t.surpriseSub}</p>
      </div>
      <button type="button" onClick={roll} className="flex items-center gap-1.5 rounded-xl bg-fuchsia-500 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-fuchsia-600">
        <Sparkles className="h-4 w-4" />{t.surpriseBtn}
      </button>
    </div>
  );
}

/* F — Trip readiness checklist, generated from the route's real data */
export function TripChecklist({ origin, country, lang, t }) {
  const status = visaStatus(origin, country);
  const domestic = status === 'none';
  const key = `tr-check-${origin}-${country.id}`;
  const [done, setDone] = useState(() => lstore.get(key, {}));
  useEffect(() => { setDone(lstore.get(key, {})); }, [key]);
  const toggle = (id) => setDone((d) => { const n = { ...d, [id]: !d[id] }; lstore.set(key, n); return n; });

  const items = [];
  if (!domestic) items.push({ id: 'passport', text: t.checkPassport });
  items.push({ id: 'visa', text: t[`checkVisa_${status}`] });
  if (origin === 'TR' && !domestic) items.push({ id: 'exit', text: t.checkExitFee });
  if (!domestic) items.push({ id: 'ins', text: t.checkInsurance });
  items.push({ id: 'season', text: t.checkSeason(country.season.months[lang]) });
  items.push({ id: 'stay', text: t.checkMaxStay(country.maxStay) });
  if (country.guide) items.push({ id: 'pay', text: `${t.payment}: ${country.guide.payment[lang]}` });

  const count = items.filter((i) => done[i.id]).length;
  return (
    <section className="card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-sunset-50 text-sunset-600 dark:bg-sunset-500/10 dark:text-sunset-400"><ListChecks className="h-4.5 w-4.5" /></span>
        <div className="flex-1">
          <h2 className="text-lg font-bold">{t.checklistTitle}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.checklistSub}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold tabular-nums dark:bg-white/10">{count}/{items.length}</span>
      </div>
      <ul className="mt-4 space-y-1.5">
        {items.map((i) => (
          <li key={i.id}>
            <button type="button" onClick={() => toggle(i.id)} className="flex w-full items-start gap-2.5 rounded-lg px-2 py-2 text-left text-sm transition hover:bg-slate-50 dark:hover:bg-white/5">
              {done[i.id] ? <CheckSquare className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sunset-500" /> : <Square className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-300 dark:text-slate-600" />}
              <span className={done[i.id] ? 'text-slate-400 line-through' : ''}>{i.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* G — Compare up to 3 destinations side by side at one budget */
export function CompareView({ originId, budgetUSD, travelers, mode, tier, overrides, cur, lang, t, initialDest }) {
  const [picks, setPicks] = useState(() => {
    const base = [initialDest, 'GE', 'BG', 'TH'].filter((v, i, a) => v && a.indexOf(v) === i && v !== originId);
    return base.slice(0, 3);
  });
  const toggle = (id) => setPicks((p) => p.includes(id) ? p.filter((x) => x !== id) : (p.length < 3 ? [...p, id] : p));

  const rows = useMemo(() => picks.map((id) => {
    const c = COUNTRIES.find((k) => k.id === id);
    const r = calculate({ budget: budgetUSD, originId, country: c, travelers, overrides, mode });
    return { c, r: r.tiers[tier], fixed: r.fixed.total, status: visaStatus(originId, c) };
  }), [picks, originId, budgetUSD, travelers, mode, tier, overrides]);

  const bestDays = Math.max(0, ...rows.filter((x) => x.r.status === 'ok').map((x) => x.r.days));
  const unitMonth = mode === 'living';

  return (
    <section className="space-y-4">
      <div className="card p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400"><Scale className="h-4.5 w-4.5" /></span>
          <div><h2 className="text-lg font-bold">{t.compareTitle}</h2><p className="text-xs text-slate-500 dark:text-slate-400">{t.compareSub}</p></div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {COUNTRIES.filter((c) => c.id !== originId).map((c) => {
            const active = picks.includes(c.id);
            const disabled = !active && picks.length >= 3;
            return (
              <button key={c.id} type="button" onClick={() => toggle(c.id)} disabled={disabled}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${active ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 disabled:opacity-40 dark:bg-white/10 dark:text-slate-300'}`}>
                <span>{c.flag}</span>{c.name[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="card p-6 text-center text-sm text-slate-400">{t.compareEmpty}</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ c, r, fixed, status }) => {
            const best = r.status === 'ok' && r.days === bestDays && bestDays > 0;
            return (
              <div key={c.id} className={`card p-4 ${best ? 'ring-2 ring-sunset-500' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{c.flag}</span>
                  <div className="min-w-0 flex-1"><p className="truncate font-bold">{c.name[lang]}</p><p className="text-xs text-slate-400">{c.city}</p></div>
                  {best && <span className="rounded-full bg-sunset-500 px-2 py-0.5 text-[10px] font-bold text-white">{t.compareBest}</span>}
                </div>
                <div className="mt-3">
                  {r.status === 'ok' ? (
                    <p className="text-3xl font-extrabold text-sunset-600 dark:text-sunset-400">
                      {num(r.days, lang)} <span className="text-base font-bold text-slate-500">{unitMonth ? t.goalUnitMonths : t.goalUnitDays}</span>
                    </p>
                  ) : (
                    <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{t.tooExpensive}</p>
                  )}
                </div>
                <dl className="mt-3 space-y-1 border-t border-slate-100 pt-2 text-xs dark:border-white/10">
                  <div className="flex justify-between"><dt className="text-slate-400">{t.visaLabel}</dt><dd><span className={`rounded px-1.5 py-0.5 font-semibold ${VISA_SOFT[status]}`}>{t.visaStatuses[status]}</span></dd></div>
                  <div className="flex justify-between"><dt className="text-slate-400">{t.totalFixed}</dt><dd className="font-semibold tabular-nums">{money(fixed, cur, lang, { decimals: 0 })}</dd></div>
                  <div className="flex justify-between"><dt className="text-slate-400">{unitMonth ? t.perMonth : t.perDay}</dt><dd className="font-semibold tabular-nums">{money(r.daily.total, cur, lang)}</dd></div>
                </dl>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* H — Best time to visit: a 12-month climate strip (great / okay / poor) */
export function BestSeason({ country, lang, t }) {
  const clim = country.climate ?? [];
  if (!clim.length) return null;
  const months = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', { month: 'short' });
    return Array.from({ length: 12 }, (_, i) => fmt.format(new Date(2026, i, 1)).replace('.', ''));
  }, [lang]);
  const now = new Date().getMonth();
  const RATING = {
    2: 'bg-sunset-500',
    1: 'bg-amber-300 dark:bg-amber-400/80',
    0: 'bg-slate-200 dark:bg-white/10',
  };
  return (
    <section className="card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <CalendarRange className="h-5 w-5 text-sunset-500" />
        <h3 className="font-bold">{t.seasonWhenTitle}</h3>
      </div>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.seasonWhenSub(country.name[lang])}</p>
      <div className="mt-4 grid grid-cols-12 gap-1">
        {clim.map((r, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div title={months[i]} className={`h-10 w-full rounded-md ${RATING[r] ?? RATING[0]} ${i === now ? 'ring-2 ring-sunset-600 ring-offset-1 dark:ring-offset-ocean-900' : ''}`} />
            <span className={`text-[9px] font-semibold ${i === now ? 'text-sunset-600 dark:text-sunset-400' : 'text-slate-400'}`}>{months[i]}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-sunset-500" />{t.seasonGreat}</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-amber-300" />{t.seasonOk}</span>
        <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-slate-200 dark:bg-white/10" />{t.seasonPoor}</span>
      </div>
      {country.season?.months && (
        <p className="mt-3 rounded-xl bg-sunset-50 p-3 text-xs text-sunset-800 dark:bg-sunset-500/10 dark:text-sunset-200">
          💰 {t.seasonValue(country.season.months[lang], country.season.save)}
        </p>
      )}
    </section>
  );
}
