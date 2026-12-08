import { BadgeCheck, CalendarClock, CreditCard, Plane, ShieldCheck, Globe } from 'lucide-react';
import { visaFacts, VISA_LABEL } from '../lib/visa.js';
import { money } from '../lib/format.js';

const TONE = {
  free: 'text-emerald-600 dark:text-emerald-400', none: 'text-slate-500',
  idCard: 'text-sunset-600 dark:text-sunset-400', voa: 'text-amber-600 dark:text-amber-400',
  required: 'text-rose-600 dark:text-rose-400',
};

/** Full-page visa detail view for one destination (route: /visa/<slug>/). */
export function VisaDetail({ country, cur, lang, t, onCalc }) {
  const f = visaFacts(country);
  const fee = (usd) => (usd > 0 ? money(usd, cur, lang, { decimals: 0 }) : t.visaNoFee);

  const Row = ({ icon: Icon, label, value, note }) => (
    <div className="flex gap-3 border-t border-slate-200/70 py-3 first:border-0 dark:border-white/10">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-sunset-500" />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
        <p className="font-bold">{value}</p>
        {note && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{note}</p>}
      </div>
    </div>
  );

  return (
    <article className="card mx-auto max-w-3xl p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="text-4xl" role="img" aria-label={country.name[lang]}>{country.flag}</span>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t.visaPageTitle(country.name[lang])}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.visaPageSub(country.name[lang])}</p>
        </div>
      </div>

      <div className="mt-6">
        <Row icon={BadgeCheck} label={t.visaFromTR}
          value={<span className={TONE[f.vsTR]}>{VISA_LABEL[f.vsTR][lang]}</span>}
          note={f.noteTR?.[lang]} />
        <Row icon={Globe} label={t.visaMostPassports}
          value={<span className={TONE[f.vsGlobal]}>{VISA_LABEL[f.vsGlobal][lang]}</span>}
          note={f.noteGlobal?.[lang]} />
        <Row icon={CreditCard} label={t.visaFee}
          value={`${t.visaFromTRShort}: ${fee(f.feeTR)} · ${t.visaGlobalShort}: ${fee(f.feeGlobal)}`} />
        <Row icon={CalendarClock} label={t.visaMaxStay}
          value={t.visaMaxStayVal(f.maxStay)} />
        <Row icon={ShieldCheck} label={t.visaInsurance}
          value={f.insurance > 0 ? t.visaInsuranceVal(money(f.insurance, cur, lang, { decimals: 0 })) : t.visaInsuranceNone} />
      </div>

      <p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
        ⚠️ {t.visaDisclaimer}
      </p>

      <button type="button" onClick={onCalc}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-sunset-500 px-5 py-3 font-bold text-white shadow-sm transition hover:bg-sunset-600">
        <Plane className="h-4 w-4" /> {t.visaCalcCta(country.name[lang])}
      </button>
    </article>
  );
}
