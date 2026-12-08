import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate, dailyBreakdown, defaultFixed, fromUSD, toUSD } from '../src/lib/calc.js';
import { COUNTRIES, findCountry } from '../src/data/countries.js';
import { CURRENCIES, TR_EXIT_FEE_TRY } from '../src/data/rates.js';

const BG = findCountry('BG');
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} ≈ ${b}`);

test('dataset has 15+ complete destinations', () => {
  assert.ok(COUNTRIES.length >= 15);
  for (const c of COUNTRIES) {
    for (const o of ['TR', 'DE', 'GB', 'US', 'GLOBAL']) {
      assert.ok(c.flight[o] > 0, `${c.id} flight ${o}`);
      assert.ok(c.visa[o] >= 0, `${c.id} visa ${o}`);
    }
    for (const t of ['eco', 'mid', 'lux']) {
      const d = c.daily[t];
      assert.ok(d.lodging > 0 && d.food > 0 && d.transport > 0 && d.activities > 0, `${c.id} ${t}`);
    }
    assert.ok(c.daily.eco.lodging < c.daily.mid.lodging && c.daily.mid.lodging < c.daily.lux.lodging);
    assert.ok(c.name.en && c.name.tr && c.tip.en && c.tip.tr);
  }
});

test('Türkiye departure adds exit fee; others do not', () => {
  close(defaultFixed('TR', BG).exitFee, TR_EXIT_FEE_TRY / CURRENCIES.TRY.rate);
  assert.equal(defaultFixed('DE', BG).exitFee, 0);
  assert.equal(defaultFixed('GLOBAL', BG).exitFee, 0);
});

test('domestic trip has no visa/insurance', () => {
  const de = findCountry('DE');
  const fx = defaultFixed('DE', de);
  assert.equal(fx.visa, 0);
  assert.equal(fx.insurance, 0);
});

test('solo economy days are exact', () => {
  // DE→BG: flight 150 + visa 0 + insurance 20 = 170; eco daily 18+18+4+8 = 48
  const r = calculate({ budget: 1000, originId: 'DE', country: BG, travelers: 1, overrides: {} });
  close(r.fixed.total, 170);
  close(r.tiers.eco.daily.total, 48);
  assert.equal(r.tiers.eco.days, Math.floor(830 / 48)); // 17
  close(r.tiers.eco.leftover, 830 - 17 * 48);
  assert.equal(r.tiers.eco.status, 'ok');
});

test('exact-fit budget yields whole day (no float drift)', () => {
  const r = calculate({ budget: 170 + 48 * 10, originId: 'DE', country: BG, travelers: 1, overrides: {} });
  assert.equal(r.tiers.eco.days, 10);
  close(r.tiers.eco.leftover, 0);
});

test('budget below fixed costs reports shortfall', () => {
  const r = calculate({ budget: 100, originId: 'DE', country: BG, travelers: 1, overrides: {} });
  assert.equal(r.tiers.eco.status, 'short');
  close(r.tiers.eco.shortfall, 70);
  assert.equal(r.tiers.lux.days, 0);
});

test('fixed covered but not one day', () => {
  const r = calculate({ budget: 200, originId: 'DE', country: BG, travelers: 1, overrides: {} });
  assert.equal(r.tiers.eco.status, 'noDay');
  close(r.tiers.eco.shortfall, 48 - 30);
});

test('zero / negative / NaN budget is empty', () => {
  for (const b of [0, -50, NaN, undefined]) {
    const r = calculate({ budget: b, originId: 'TR', country: BG, travelers: 2, overrides: {} });
    assert.equal(r.tiers.mid.status, 'empty');
    assert.equal(r.tiers.mid.days, 0);
  }
});

test('lodging sharing for groups', () => {
  // mid: 2 people share one room
  close(dailyBreakdown(BG, 'mid', 2).lodging, 65);
  close(dailyBreakdown(BG, 'mid', 3).lodging, 130);
  // eco: solo dorm vs shared private
  close(dailyBreakdown(BG, 'eco', 1).lodging, 18);
  close(dailyBreakdown(BG, 'eco', 2).lodging, 18 * 1.6);
  // lux transfer: one car up to 4 people
  close(dailyBreakdown(BG, 'lux', 4).transport, 40);
  close(dailyBreakdown(BG, 'lux', 5).transport, 80);
  // per-person cost falls when sharing
  assert.ok(dailyBreakdown(BG, 'mid', 2).total / 2 < dailyBreakdown(BG, 'mid', 1).total);
});

test('overrides replace defaults and are multiplied by travelers', () => {
  const r = calculate({ budget: 2000, originId: 'TR', country: BG, travelers: 2, overrides: { flight: 50, visa: 0, exitFee: null } });
  close(r.fixed.flight, 100);
  close(r.fixed.visa, 0);
  close(r.fixed.exitFee, 2 * TR_EXIT_FEE_TRY / CURRENCIES.TRY.rate);
});

test('currency round-trip', () => {
  for (const c of Object.keys(CURRENCIES)) close(toUSD(fromUSD(1234.5, c), c), 1234.5);
});
