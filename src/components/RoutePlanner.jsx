import { useMemo, useState } from 'react';
import { MapPin, Plane, Plus, Route as RouteIcon, Trash2, User, Users, UsersRound } from 'lucide-react';
import { COUNTRIES, ORIGINS } from '../data/countries.js';
import { CURRENCIES } from '../data/rates.js';
import { TIERS, dailyBreakdown, defaultFixed, exitFeeUSD, fromUSD, toUSD } from '../lib/calc.js';
import { money, num } from '../lib/format.js';

const HOP_USD = 130; // estimated one-way regional hop between consecutive stops

const STYLE = { eco: '🎒', mid: '🏨', lux: '💎' };

/** Multi-destination trip planner: chain several stops into one budget. */
export function RoutePlanner({ initialOrigin = 'TR', cur, lang, t }) {
  const [origin, setOrigin] = useState(initialOrigin);
  const [tier, setTier] = useState('mid');
  const [travelers, setTravelers] = useState(1);
  const [stops, setStops] = useState(() => [{ id: 'IT', nights: 5 }, { id: 'GR', nights: 4 }]);
  const [budgetUSD, setBudgetUSD] = useState(3000);
  const [budgetText, setBudgetText] = useState(() => String(Math.round(fromUSD(3000, cur))));

  const onBudget = (raw) => {
    const d = raw.replace(/\D/g, '').slice(0, 10);
    setBudgetText(d); setBudgetUSD(d === '' ? 0 : toUSD(Number(d), cur));
  };
  const addStop = () => {
    const used = new Set(stops.map((s) => s.id));
    const next = COUNTRIES.find((c) => c.id !== origin && !used.has(c.id));
    if (next) setStops((s) => [...s, { id: next.id, nights: 3 }]);
  };
  const setStop = (i, patch) => setStops((s) => s.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const removeStop = (i) => setStops((s) => s.filter((_, j) => j !== i));

  const plan = useMemo(() => {
    const n = travelers;
    let ground = 0, visas = 0, insurance = 0, nights = 0;
    const legs = stops.map((s) => {
      const c = COUNTRIES.find((x) => x.id === s.id);
      if (!c) return null;
      const nn = Math.max(0, Math.min(365, Math.floor(s.nights) || 0));
      const perDay = dailyBreakdown(c, tier, n).total;
      const g = perDay * nn;
      const fixed = defaultFixed(origin, c);
      ground += g; nights += nn; visas += fixed.visa * n;
      insurance = Math.max(insurance, fixed.insurance * n);
      return { c, nights: nn, perDay, ground, visa: fixed.visa * n };
    }).filter(Boolean);

    const first = legs[0]?.c;
    const longHaul = first ? (first.flight[origin] ?? first.flight.GLOBAL) * n : 0;
    const hops = Math.max(0, legs.length - 1) * HOP_USD * n;
    const exitFee = origin === 'TR' && legs.length ? exitFeeUSD() * n : 0;
    const flights = longHaul + hops;
    const total = flights + visas + insurance + exitFee + ground;
    return { legs, nights, flights, longHaul, hops, visas, insurance, exitFee, ground, total, perPerson: total / n };
  }, [stops, origin, tier, travelers]);

  const over = plan.total - budgetUSD;
  const m0 = (usd) => money(usd, cur, lang, { decimals: 0 });

  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <RouteIcon className="h-5 w-5 text-sunset-500" />
          <h2 className="text-xl font-bold">{t.routeTitle}</h2>
        </div>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.routeSub}</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="r-origin">{t.from}</label>
            <select id="r-origin" value={origin} onChange={(e) => setOrigin(e.target.value)} className="field">
              {ORIGINS.filter((o) => o.id !== 'GLOBAL').map((o) => <option key={o.id} value={o.id}>{o.flag} {o.name[lang]}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="r-budget">{t.budget}</label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">{CURRENCIES[cur].symbol}</span>
              <input id="r-budget" inputMode="numeric" value={budgetText} onChange={(e) => onBudget(e.target.value)} className="field pl-8 font-bold tabular-nums" />
            </div>
          </div>
          <div>
            <span className="label">{t.travelStyle}</span>
            <div className="grid grid-cols-3 gap-1">
              {TIERS.map((ti) => (
                <button key={ti} type="button" aria-pressed={tier === ti} onClick={() => setTier(ti)}
                  className={`rounded-lg border py-2 text-xs font-bold transition ${tier === ti ? 'border-sunset-500 bg-sunset-50 text-sunset-700 dark:bg-sunset-500/10 dark:text-sunset-300' : 'border-slate-200 dark:border-white/10'}`}>
                  {STYLE[ti]} {t.tiers[ti].name}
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
      </section>

      {/* Stops */}
      <section className="card p-5 sm:p-6">
        <div className="space-y-3">
          {stops.map((s, i) => {
            const c = COUNTRIES.find((x) => x.id === s.id);
            return (
              <div key={i} className="flex items-center gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-white/10">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sunset-500 text-xs font-bold text-white">{i + 1}</span>
                <span className="text-xl" role="img">{c?.flag}</span>
                <select value={s.id} onChange={(e) => setStop(i, { id: e.target.value })} className="field flex-1 py-1.5">
                  {COUNTRIES.filter((x) => x.id === s.id || (x.id !== origin && !stops.some((o) => o.id === x.id))).map((x) => (
                    <option key={x.id} value={x.id}>{x.name[lang]}</option>
                  ))}
                </select>
                <div className="flex items-center gap-1">
                  <input inputMode="numeric" value={s.nights}
                    onChange={(e) => setStop(i, { nights: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                    className="field w-16 py-1.5 text-center tabular-nums" />
                  <span className="text-xs text-slate-400">{t.routeNights}</span>
                </div>
                <button type="button" onClick={() => removeStop(i)} aria-label={t.remove}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
          {stops.length === 0 && <p className="py-3 text-center text-sm text-slate-400">{t.routeEmpty}</p>}
        </div>
        <button type="button" onClick={addStop} disabled={stops.length >= 8}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-sunset-300 py-2.5 text-sm font-bold text-sunset-700 transition hover:bg-sunset-50 disabled:opacity-40 dark:border-sunset-500/40 dark:text-sunset-300 dark:hover:bg-sunset-500/5">
          <Plus className="h-4 w-4" /> {t.routeAddStop}
        </button>
      </section>

      {/* Summary */}
      {plan.legs.length > 0 && (
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-1.5 text-sm font-semibold">
            {plan.legs.map((l, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <Plane className="h-3.5 w-3.5 text-slate-400" />}
                <span>{l.c.flag} {l.c.name[lang]}</span>
              </span>
            ))}
            <span className="ml-auto text-slate-500 dark:text-slate-400">{t.routeNightsTotal(plan.nights)}</span>
          </div>
          <dl className="divide-y divide-slate-200/70 text-sm dark:divide-white/10">
            {[
              [`${t.routeFlights} (${t.routeHopsNote(Math.max(0, plan.legs.length - 1))})`, plan.flights],
              [t.visaFee, plan.visas],
              [t.visaInsurance, plan.insurance],
              ...(plan.exitFee > 0 ? [[t.routeExitFee, plan.exitFee]] : []),
              [t.routeGround, plan.ground],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between py-2">
                <dt className="text-slate-600 dark:text-slate-300">{label}</dt>
                <dd className="font-semibold tabular-nums">{m0(val)}</dd>
              </div>
            ))}
            <div className="flex justify-between py-2.5">
              <dt className="font-bold">{t.routeTotal}</dt>
              <dd className="text-lg font-extrabold tabular-nums text-sunset-600 dark:text-sunset-400">{m0(plan.total)}</dd>
            </div>
            {travelers > 1 && (
              <div className="flex justify-between py-2">
                <dt className="text-slate-600 dark:text-slate-300">{t.routePerPerson}</dt>
                <dd className="font-semibold tabular-nums">{m0(plan.perPerson)}</dd>
              </div>
            )}
          </dl>
          <div className={`mt-4 rounded-xl p-3 text-sm font-bold ${over <= 0 ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300'}`}>
            {over <= 0 ? t.routeFits(m0(-over)) : t.routeOver(m0(over))}
          </div>
          <p className="mt-2 text-[11px] text-slate-400">{t.routeDisclaimer}</p>
        </section>
      )}
    </div>
  );
}
