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

/**
 * Core calculation. All inputs/outputs in USD.
 * status: 'empty' (no budget) | 'short' (fixed costs not covered) |
 *         'noDay' (fixed covered, not a full day) | 'ok'
 */
export function calculate({ budget, originId, country, travelers, overrides }) {
  const n = Math.max(1, Math.floor(travelers) || 1);
  const perPerson = resolveFixed(originId, country, overrides);
  const fixed = {
    flight: perPerson.flight * n,
    visa: perPerson.visa * n,
    exitFee: perPerson.exitFee * n,
    insurance: perPerson.insurance * n,
  };
  fixed.total = fixed.flight + fixed.visa + fixed.exitFee + fixed.insurance;

  const safeBudget = Number.isFinite(budget) && budget > 0 ? budget : 0;
  const remaining = safeBudget - fixed.total;

  const tiers = {};
  for (const tier of TIERS) {
    const daily = dailyBreakdown(country, tier, n);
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
    const living = days * daily.total;
    tiers[tier] = {
      status,
      days,
      shortfall,
      daily,
      living,
      livingParts: {
        lodging: days * daily.lodging,
        food: days * daily.food,
        transport: days * daily.transport,
        activities: days * daily.activities,
      },
      leftover: status === 'ok' || status === 'noDay' ? remaining - living : 0,
      perPersonDaily: daily.total / n,
      exceedsStay: days > country.maxStay,
    };
  }

  return { travelers: n, budget: safeBudget, perPerson, fixed, remaining, tiers };
}
