import { useEffect, useState } from 'react';
import {
  BellRing, Bus, CarTaxiFront, Check, ChevronDown, Coffee, Columns3, Crown, Droplets, FileDown,
  Hotel, Lightbulb, Lock, Pizza, Plane, Sandwich, Sparkles, UtensilsCrossed, X,
} from 'lucide-react';
import { ADSENSE_CLIENT } from '../config.js';
import { money } from '../lib/format.js';

const PRICE_ICONS = {
  coffee: Coffee, streetFood: Sandwich, localMeal: UtensilsCrossed, fastFood: Pizza,
  transit: Bus, taxi: CarTaxiFront, water: Droplets,
};

export function PriceTags({ country, cur, lang, t }) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <span className="text-2xl">{country.flag}</span>
        <div>
          <h2 className="text-lg font-bold">{t.priceTags}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.priceTagsSub} · {country.city}</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {Object.entries(country.prices).map(([k, v]) => {
          const Icon = PRICE_ICONS[k];
          return (
            <div key={k} className="rounded-xl border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-3 dark:border-white/5 dark:from-white/5 dark:to-transparent">
              <Icon className="h-5 w-5 text-sunset-600 dark:text-sunset-400" />
              <p className="mt-2 text-lg font-extrabold tabular-nums">{v === 0 ? t.free : money(v, cur, lang)}</p>
              <p className="text-xs leading-tight text-slate-500 dark:text-slate-400">{t.prices[k]}</p>
            </div>
          );
        })}
      </div>
      <p className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
        <span><b>{t.localTip}:</b> {country.tip[lang]}</span>
      </p>
    </section>
  );
}

// Partner (Skyscanner / Booking.com) links are disabled until affiliate accounts are ready.
// To enable: build the deep links with AFFILIATE ids from src/config.js and render <a> tags.
export function AffiliateButtons({ t }) {
  const items = [
    { icon: Plane, label: t.findFlights, cls: 'from-sky-500 to-ocean-600' },
    { icon: Hotel, label: t.findHotels, cls: 'from-sunset-500 to-teal-600' },
  ];
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(({ icon: Icon, label, cls }) => (
          <div key={label} aria-disabled="true"
            className={`relative flex cursor-not-allowed items-center gap-3 rounded-2xl bg-gradient-to-r ${cls} p-4 font-semibold text-white opacity-60 grayscale-[35%]`}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15"><Icon className="h-5 w-5" /></span>
            <span className="flex-1 text-sm sm:text-base">{label}</span>
            <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-800">
              {t.comingSoon}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-slate-400">{t.partnerNote}</p>
    </div>
  );
}

// Injects the AdSense loader script once, as soon as a publisher ID is set in
// src/config.js — so enabling ads needs no edit to index.html.
function ensureAdsenseScript() {
  if (!ADSENSE_CLIENT || typeof document === 'undefined') return;
  if (document.querySelector('script[data-adsense-loader]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  s.crossOrigin = 'anonymous';
  s.setAttribute('data-adsense-loader', '');
  document.head.appendChild(s);
}

/** Responsive ad placeholder. Set ADSENSE_CLIENT in src/config.js to render a real unit. */
export function AdSlot({ t, slot = 'auto', className = '' }) {
  useEffect(() => {
    if (!ADSENSE_CLIENT) return;
    ensureAdsenseScript();
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* ad blocked */ }
  }, []);

  // No publisher ID yet: show a labelled placeholder while developing, but
  // render nothing on the live site so visitors never see an empty ad box.
  if (!ADSENSE_CLIENT) {
    if (!import.meta.env.DEV) return null;
    return (
      <aside aria-label={t.ad} className={`relative ${className}`}>
        <span className="absolute -top-2 left-3 bg-slate-50 px-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:bg-ocean-950">{t.ad}</span>
        <div className="grid min-h-[90px] place-items-center rounded-2xl border border-dashed border-slate-300 bg-slate-100/60 text-xs font-medium text-slate-400 dark:border-white/10 dark:bg-white/[0.02]">
          [AdSense Responsive Banner]
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label={t.ad} className={`relative ${className}`}>
      <span className="absolute -top-2 left-3 bg-slate-50 px-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:bg-ocean-950">
        {t.ad}
      </span>
      <ins className="adsbygoogle block" data-ad-client={ADSENSE_CLIENT} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}

export function ProFeatures({ onUpgrade, t }) {
  const items = [
    { icon: Columns3, title: t.proCompare, sub: t.proCompareSub },
    { icon: FileDown, title: t.proPdf, sub: t.proPdfSub },
    { icon: BellRing, title: t.proAlert, sub: t.proAlertSub },
  ];
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
        <Crown className="h-5 w-5 text-amber-500" /> {t.proFeatures}
      </h2>
      <div className="grid gap-3 md:grid-cols-3">
        {items.map(({ icon: Icon, title, sub }) => (
          <button key={title} type="button" onClick={onUpgrade}
            className="card group relative flex items-start gap-3 overflow-hidden p-4 text-left transition hover:-translate-y-0.5 hover:ring-2 hover:ring-amber-400">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block pr-6 text-sm font-bold">{title}</span>
              <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">{sub}</span>
            </span>
            <Lock className="absolute right-3 top-3 h-4 w-4 text-slate-400 group-hover:text-amber-500" />
          </button>
        ))}
      </div>
    </section>
  );
}

export function UpgradeModal({ open, onClose, t }) {
  const [clicked, setClicked] = useState(false);
  useEffect(() => {
    if (!open) return setClicked(false);
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, onClose]);
  if (!open) return null;

  const perks = [t.proCompare, t.proPdf, t.proAlert];
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ocean-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="upgrade-title" onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:bg-ocean-900 sm:rounded-3xl">
        <div className="bg-hero px-6 pb-6 pt-8 text-white">
          <button type="button" onClick={onClose} aria-label={t.close} className="absolute right-4 top-4 rounded-full p-1.5 hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-amber-950">
            <Sparkles className="h-3.5 w-3.5" /> PRO
          </span>
          <h2 id="upgrade-title" className="mt-3 text-2xl font-extrabold">{t.upgradeTitle}</h2>
          <p className="text-sm text-sky-100/80">{t.upgradeSub}</p>
        </div>
        <div className="p-6">
          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sunset-500" /> {p}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setClicked(true)}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 py-3 font-bold text-amber-950 shadow-lg shadow-amber-500/25 transition hover:brightness-105">
            {t.upgradeCta}
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">{clicked ? t.upgradeSoon : t.upgradePrice}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">{t.faqTitle}</h2>
      <div className="card divide-y divide-slate-100 dark:divide-white/5">
        {t.faq.map(([q, a], i) => (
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
