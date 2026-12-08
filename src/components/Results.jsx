import { AlertTriangle, Backpack, BedDouble, Bus, Gem, Hotel, Home, PartyPopper, Plane, Plug, ShieldCheck, ShoppingCart, Stamp, Ticket, Utensils, Wallet, Wifi } from 'lucide-react';
import { TIERS } from '../lib/calc.js';
import { money, moneyCeil, num } from '../lib/format.js';

const TIER_STYLE = {
  eco: { icon: Backpack, accent: 'text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-500', soft: 'bg-emerald-50 dark:bg-emerald-500/10' },
  mid: { icon: Hotel, accent: 'text-sky-600 dark:text-sky-400', ring: 'ring-sky-500', soft: 'bg-sky-50 dark:bg-sky-500/10' },
  lux: { icon: Gem, accent: 'text-amber-600 dark:text-amber-400', ring: 'ring-amber-500', soft: 'bg-amber-50 dark:bg-amber-500/10' },
};

function TierCard({ tier, r, result, selected, onSelect, country, cur, lang, t }) {
  const s = TIER_STYLE[tier];
  const Icon = s.icon;
  const info = t.tiers[tier];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`card group relative flex flex-col p-5 text-left transition hover:-translate-y-0.5 ${
        selected ? `ring-2 ${s.ring}` : ''
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${s.soft} ${s.accent}`}>
          <Icon className="h-5 w-5" />
        </span>
        <div className={`min-w-0 flex-1 ${selected ? 'pr-14' : ''}`}>
          <h3 className="font-bold">{info.name}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {money(r.daily.total, cur, lang)} {r.unit === 'month' ? t.perMonth : t.perDay}
          </p>
        </div>
        {selected && (
          <span className={`absolute right-3 top-3 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${s.soft} ${s.accent}`}>
            {t.selected}
          </span>
        )}
      </div>

      <div className="mt-5 min-h-[92px]">
        {r.status === 'ok' && (
          <>
            {lang === 'en' && <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t.daysLabel}</p>}
            <p className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${s.accent}`}>
              {r.unit === 'month'
                ? (lang === 'tr' ? `${num(r.days, lang)} Ay` : t.monthsEnough(r.days))
                : (lang === 'tr' ? `${num(r.days, lang)} Gün` : t.daysEnough(r.days))}
            </p>
            {lang === 'tr' && <p className="text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Yeter</p>}
            {r.exceedsStay && (
              <p className="mt-2 flex items-start gap-1 text-xs font-medium text-amber-600 dark:text-amber-400">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {t.stayWarn(country.maxStay)}
              </p>
            )}
          </>
        )}
        {(r.status === 'short' || r.status === 'noDay') && (
          <div className="rounded-xl bg-rose-50 p-3 text-sm dark:bg-rose-500/10">
            <p className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4" /> {t.shortTitle}
            </p>
            <p className="mt-1 text-rose-700/90 dark:text-rose-200/90">
              {r.status === 'short'
                ? t.shortFixed(moneyCeil(r.shortfall, cur, lang))
                : (r.unit === 'month' ? t.shortMonth : t.shortDay)(moneyCeil(r.shortfall, cur, lang))}
            </p>
          </div>
        )}
        {r.status === 'empty' && (
          <div className="rounded-xl bg-slate-100 p-3 text-sm dark:bg-white/5">
            <p className="font-bold">{t.emptyTitle}</p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{t.emptyBody(moneyCeil(r.shortfall, cur, lang))}</p>
          </div>
        )}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{info.desc}</p>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-white/10">
        <span className="text-slate-500 dark:text-slate-400">
          {money(r.perPersonDaily, cur, lang)} {r.unit === 'month' ? t.perPersonMonth : t.perPersonDay}
        </span>
        <span className={`font-semibold ${s.accent} group-hover:underline`}>{t.viewDetails} →</span>
      </div>
    </button>
  );
}

export function TierCards({ result, selected, onSelect, country, cur, lang, t }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {TIERS.map((tier) => (
        <TierCard
          key={tier}
          tier={tier}
          r={result.tiers[tier]}
          result={result}
          selected={selected === tier}
          onSelect={() => onSelect(tier)}
          country={country}
          cur={cur}
          lang={lang}
          t={t}
        />
      ))}
    </div>
  );
}

const SEGMENTS = [
  { key: 'flight', icon: Plane, color: 'bg-ocean-700', group: 'fixed' },
  { key: 'visa', icon: Stamp, color: 'bg-ocean-500', group: 'fixed' },
  { key: 'exitFee', icon: Ticket, color: 'bg-ocean-400', group: 'fixed' },
  { key: 'insurance', icon: ShieldCheck, color: 'bg-sky-300', group: 'fixed' },
  // Trip-mode living parts
  { key: 'lodging', icon: BedDouble, color: 'bg-emerald-600', group: 'living', suffix: 'nightly' },
  { key: 'food', icon: Utensils, color: 'bg-emerald-500', group: 'living', suffix: 'daily' },
  { key: 'activities', icon: PartyPopper, color: 'bg-lime-400', group: 'living', suffix: 'daily' },
  // Living-mode parts
  { key: 'rent', icon: Home, color: 'bg-emerald-600', group: 'living', suffix: 'monthly' },
  { key: 'utilities', icon: Plug, color: 'bg-emerald-500', group: 'living', suffix: 'monthly' },
  { key: 'internet', icon: Wifi, color: 'bg-teal-500', group: 'living', suffix: 'monthly' },
  { key: 'groceries', icon: ShoppingCart, color: 'bg-lime-500', group: 'living', suffix: 'monthly' },
  // Shared by both
  { key: 'transport', icon: Bus, color: 'bg-teal-400', group: 'living', suffix: 'daily' },
];

export function DetailPanel({ result, tier, cur, lang, t }) {
  const r = result.tiers[tier];
  const values = { ...result.fixed, ...r.livingParts };
  const leftover = Math.max(0, r.leftover);
  // Scale against whichever is larger so the bar never overflows when the budget is short.
  const base = Math.max(result.budget, result.fixed.total + r.living + leftover, 1);
  const segments = SEGMENTS.filter((s) => values[s.key] > 0.004);
  const pct = (v) => `${(v / base) * 100}%`;

  return (
    <section className="card p-5 sm:p-6" aria-live="polite">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t.breakdown}</p>
          <h3 className="text-lg font-bold">{t.breakdownFor(t.tiers[tier].name)}</h3>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {t.totalBudget}: <b className="text-slate-900 dark:text-white">{money(result.budget, cur, lang, { decimals: 0 })}</b>
        </p>
      </div>

      <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/5" role="img" aria-label={t.breakdown}>
        {segments.map((s) => (
          <div key={s.key} className={`${s.color} h-full transition-all duration-500`} style={{ width: pct(values[s.key]) }} title={t[s.key]} />
        ))}
        {leftover > 0 && <div className="h-full bg-slate-300 transition-all duration-500 dark:bg-white/20" style={{ width: pct(leftover) }} title={t.leftover} />}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {['fixed', 'living'].map((g) => (
          <div key={g}>
            <div className="mb-2 flex items-baseline justify-between">
              <h4 className="text-sm font-bold">{g === 'fixed' ? t.totalFixed : t.totalLiving}</h4>
              <span className="text-base font-extrabold tabular-nums">
                {money(g === 'fixed' ? result.fixed.total : r.living, cur, lang, { decimals: 0 })}
              </span>
            </div>
            <ul className="space-y-1.5 text-sm">
              {SEGMENTS.filter((s) => s.group === g && (g === 'fixed' ? values[s.key] > 0.004 : r.daily[s.key] != null)).map((s) => {
                const Icon = s.icon;
                const suffix = s.suffix === 'nightly' ? t.nightly : s.suffix === 'monthly' ? t.perMonthShort : t.daily;
                return (
                  <li key={s.key} className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
                    <Icon className="h-3.5 w-3.5 text-slate-400" />
                    <span className="flex-1 text-slate-600 dark:text-slate-300">{t[s.key]}</span>
                    {g === 'living' && (
                      <span className="text-xs text-slate-400 tabular-nums">
                        {money(r.daily[s.key], cur, lang)}{suffix}
                      </span>
                    )}
                    <span className="w-24 text-right font-semibold tabular-nums">{money(values[s.key], cur, lang, { decimals: 0 })}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm dark:bg-white/5">
        <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <Wallet className="h-4 w-4" /> {t.leftover}
        </span>
        <span className="font-bold tabular-nums">
          {r.status === 'short' || r.status === 'empty' ? '—' : money(leftover, cur, lang)}
        </span>
      </div>
    </section>
  );
}
