import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Info, Pencil, Plane, RotateCcw, ShieldCheck, Stamp, Ticket } from 'lucide-react';
import { CURRENCIES } from '../data/rates.js';
import { money } from '../lib/format.js';

const ICONS = { flight: Plane, visa: Stamp, exitFee: Ticket, insurance: ShieldCheck };

function round2(n) {
  return Math.round(n * 100) / 100;
}

/** One editable per-person amount. Stores USD upstream; displays in the active currency. */
function Row({ field, label, usd, edited, cur, onSet, onReset, t }) {
  const Icon = ICONS[field];
  const display = round2(usd * CURRENCIES[cur].rate);
  const [text, setText] = useState(String(display));
  const focused = useRef(false);

  useEffect(() => {
    if (!focused.current) setText(String(display));
  }, [display]);

  const commit = (raw) => {
    const cleaned = raw.replace(',', '.').replace(/[^\d.]/g, '');
    setText(cleaned);
    if (cleaned === '') return;
    const v = Number(cleaned);
    if (Number.isFinite(v) && v >= 0) onSet(v / CURRENCIES[cur].rate);
  };

  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ocean-50 text-ocean-600 dark:bg-white/5 dark:text-sky-300">
        <Icon className="h-4 w-4" />
      </span>
      <label htmlFor={`fx-${field}`} className="min-w-0 flex-1 text-sm font-medium">
        <span className="block leading-tight">{label}</span>
        <span className="text-xs text-slate-400">
          {edited ? <span className="font-semibold text-amber-600 dark:text-amber-400">{t.edited}</span> : t.auto} · {t.perPerson}
        </span>
      </label>
      <div className="relative w-24 shrink-0">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
          {CURRENCIES[cur].symbol}
        </span>
        <input
          id={`fx-${field}`}
          inputMode="decimal"
          value={text}
          onFocus={() => (focused.current = true)}
          onBlur={() => {
            focused.current = false;
            setText(String(display));
          }}
          onChange={(e) => commit(e.target.value)}
          className="field py-2 pl-7 pr-2 text-right tabular-nums"
        />
      </div>
      <button
        type="button"
        onClick={onReset}
        disabled={!edited}
        title={t.reset}
        aria-label={t.reset}
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-0 dark:hover:bg-white/10"
      >
        <RotateCcw className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function FixedCosts({ perPerson, overrides, setOverride, showExitFee, domestic, travelers, totalUSD, cur, lang, t }) {
  const [open, setOpen] = useState(false);
  const fields = ['flight', 'visa', ...(showExitFee ? ['exitFee'] : []), 'insurance'];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-3.5 py-3 text-left"
      >
        <Pencil className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <span className="flex-1 text-sm font-semibold">{t.fixedCosts}</span>
        <span className="text-sm font-bold tabular-nums">{money(totalUSD, cur, lang, { decimals: 0 })}</span>
        <ChevronDown className={`h-4 w-4 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-slate-200 px-3.5 pb-2 pt-1 dark:border-white/10">
          <p className="flex items-start gap-1.5 pt-2 text-xs text-slate-500 dark:text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            {domestic ? t.domestic : t.fixedEdit}
            {travelers > 1 && ` (×${travelers})`}
          </p>
          <div className="divide-y divide-slate-100 dark:divide-white/5">
            {fields.map((f) => (
              <Row
                key={f}
                field={f}
                label={t[f]}
                usd={perPerson[f]}
                edited={overrides[f] != null}
                cur={cur}
                t={t}
                onSet={(v) => setOverride(f, v)}
                onReset={() => setOverride(f, null)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
