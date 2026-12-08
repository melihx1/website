import { CURRENCIES, TR_EXIT_FEE_TRY } from '../data/rates.js';

export const TIERS = ['eco', 'mid', 'lux'];
const EPS = 1e-9;

/** Converts a USD amount into the display currency. */
export const fromUSD = (usd, cur) => usd * CURRENCIES[cur].rate;
/** Converts a display-currency amount into USD. */
export const toUSD = (amount, cur) => amount / CURRENCIES[cur].rate;

export const exitFeeUSD = () => TR_EXIT_FEE_TRY / CURRENCIES.TRY.rate;

export const isDomestic = (originId, country) => originId === country.id;

/**
 * Visa status code for a route, for the badge in the results panel.
 * 'none' (domestic) | 'free' | 'idCard' | 'voa' | 'required'
 */
export function visaStatus(originId, country) {
  if (isDomestic(originId, country)) return 'none';
  const fee = country.visa[originId] ?? country.visa.GLOBAL;
  if (fee <= 0) return originId === 'TR' && country.idCardTR ? 'idCard' : 'free';
  if (country.voa) return 'voa';
  return 'required';
}

/**
 * Default per-person fixed costs (USD) for a route.
 */
export function defaultFixed(originId, country) {
  const domestic = isDomestic(originId, country);
  return {
    flight: country.flight[originId] ?? country.flight.GLOBAL,
    visa: domestic ? 0 : country.visa[originId] ?? country.visa.GLOBAL,
    exitFee: originId === 'TR' && !domestic ? exitFeeUSD() : 0,
    insurance: domestic ? 0 : country.insurance,
  };
}

/** Per-person fixed costs with user overrides (null/undefined = automatic). */
export function resolveFixed(originId, country, overrides = {}) {
  const base = defaultFixed(originId, country);
  const out = {};
  for (const key of Object.keys(base)) {
    const o = overrides[key];
    out[key] = Number.isFinite(o) && o >= 0 ? o : base[key];
  }
  return out;
}

/**
 * Daily cost for the whole group in a tier, with smart sharing:
 * - Lodging: mid/lux rooms hold 2 people (rooms = ⌈n/2⌉). Economy: a solo
 *   traveller takes a dorm bed; 2+ travellers share budget private rooms
 *   costing 1.6× a dorm bed (⌈n/2⌉ rooms).
 * - Food & activities: per person.
 * - Local transport: economy = transit per person; mid = shared taxis
 *   (each extra person adds 60%); lux = private car per 4 people.
 */
export function dailyBreakdown(country, tier, travelers) {
  const n = Math.max(1, Math.floor(travelers) || 1);
  const t = country.daily[tier];
  const rooms = Math.ceil(n / 2);

  let lodging;
  if (tier === 'eco') lodging = n === 1 ? t.lodging : rooms * t.lodging * 1.6;
  else lodging = rooms * t.lodging;

  let transport;
  if (tier === 'eco') transport = t.transport * n;
  else if (tier === 'mid') transport = t.transport * (1 + 0.6 * (n - 1));
  else transport = t.transport * Math.ceil(n / 4);

  const food = t.food * n;
  const activities = t.activities * n;
  return { lodging, food, transport, activities, total: lodging + food + transport + activities };
}

// Savings-simulator multipliers (1 = no change). Applied to the named parts.
const applyAdjust = (daily, adjust) => {
  if (!adjust) return daily;
  const lodging = daily.lodging * (adjust.lodging ?? 1);
  const food = daily.food * (adjust.food ?? 1);
  const out = { ...daily, lodging, food };
  out.total = lodging + food + daily.transport + daily.activities;
  return out;
};

/**
 * Monthly cost for the whole group in the "1-month living" mode, with sharing:
 * rent + utilities + internet (per home, ⌈n/2⌉ homes) + groceries + local
 * transport (per person). Tier scales rent/groceries; eco cheaper, lux pricier.
 */
export function monthlyBreakdown(country, tier, travelers) {
  const n = Math.max(1, Math.floor(travelers) || 1);
  const homes = Math.ceil(n / 2);
  const m = country.monthly;
  const scale = tier === 'eco' ? 0.65 : tier === 'lux' ? 2.2 : 1;
  const groceryScale = tier === 'eco' ? 0.8 : tier === 'lux' ? 1.8 : 1;
  const rent = m.rent * scale * homes;
  const utilities = m.utilities * homes;
  const internet = m.internet * homes;
  const groceries = m.groceries * groceryScale * n;
  // Living means fewer taxis: ~18 transit-equivalent days a month, per person.
  const transport = country.daily[tier].transport * 18 * n;
  return {
    rent, utilities, internet, groceries, transport,
    total: rent + utilities + internet + groceries + transport,
  };
}

/**
 * Core calculation. All inputs/outputs in USD.
 * mode: 'trip' (per-day) | 'living' (per-month). adjust: savings multipliers.
 * status: 'empty' (no budget) | 'short' (fixed costs not covered) |
 *         'noDay' (fixed covered, not a full unit) | 'ok'
 */
export function calculate({ budget, originId, country, travelers, overrides, mode = 'trip', adjust = null, bufferPct = 0 }) {
  const n = Math.max(1, Math.floor(travelers) || 1);
  const living = mode === 'living';
  const perPerson = resolveFixed(originId, country, overrides);
  const flightPP = perPerson.flight * (adjust?.flight ?? 1);
  const fixed = {
    flight: flightPP * n,
    visa: perPerson.visa * n,
    exitFee: perPerson.exitFee * n,
    insurance: perPerson.insurance * n,
  };
  fixed.total = fixed.flight + fixed.visa + fixed.exitFee + fixed.insurance;

  const safeBudget = Number.isFinite(budget) && budget > 0 ? budget : 0;
  // Unexpected-expense buffer: set aside a % of the budget before anything else.
  const pct = Math.min(50, Math.max(0, Number(bufferPct) || 0));
  const reserve = safeBudget * (pct / 100);
  const remaining = safeBudget - reserve - fixed.total;

  const tiers = {};
  for (const tier of TIERS) {
    const daily = living
      ? monthlyBreakdown(country, tier, n)
      : applyAdjust(dailyBreakdown(country, tier, n), adjust);
    let status, days = 0, shortfall = 0;
    if (safeBudget <= 0) {
      status = 'empty';
      shortfall = fixed.total + daily.total;
    } else if (remaining < -EPS) {
      status = 'short';
      shortfall = -remaining;
    } else {
      days = Math.floor(remaining / daily.total + EPS);
      if (days === 0) {
        status = 'noDay';
        shortfall = daily.total - remaining;
      } else status = 'ok';
    }
    const spent = days * daily.total;
    // Per-part totals, keyed the same as `daily` (lodging/food/… or rent/…).
    const livingParts = {};
    for (const k of Object.keys(daily)) if (k !== 'total') livingParts[k] = days * daily[k];
    tiers[tier] = {
      status,
      days,
      unit: living ? 'month' : 'day',
      shortfall,
      daily,
      living: spent,
      livingParts,
      leftover: status === 'ok' || status === 'noDay' ? remaining - spent : 0,
      perPersonDaily: daily.total / n,
      perPersonLiving: spent / n,
      perPersonFixed: fixed.total / n,
      perPersonTotal: (fixed.total + spent) / n,
      exceedsStay: !living && days > country.maxStay,
    };
  }

  return { travelers: n, budget: safeBudget, mode, perPerson, fixed, reserve, bufferPct: pct, remaining, tiers };
}

/**
 * Reverse search: which destinations fit a budget, for a given stay length
 * and travel style. Returns rows sorted by best value (most spare budget first).
 * desiredDays: in trip mode = nights; in living mode = months.
 */
export function discover({ countries, budget, originId, travelers, tier, mode = 'trip', desiredDays = null, overrides = {} }) {
  const rows = [];
  for (const country of countries) {
    if (originId === country.id) continue; // skip domestic
    const r = calculate({ budget, originId, country, travelers, overrides, mode });
    const tr = r.tiers[tier];
    const affordable = tr.status === 'ok';
    const meetsGoal = desiredDays ? tr.days >= desiredDays : affordable;
    rows.push({
      country,
      days: tr.days,
      status: tr.status,
      fixed: r.fixed.total,
      daily: tr.daily.total,
      shortfall: tr.shortfall,
      leftover: tr.leftover,
      extraDays: desiredDays && affordable ? tr.days - desiredDays : 0,
      affordable,
      meetsGoal,
    });
  }
  // Those meeting the goal first, then by most days, then most leftover.
  rows.sort((a, b) =>
    (b.meetsGoal - a.meetsGoal) || (b.days - a.days) || (b.leftover - a.leftover));
  return rows;
}
