// All amounts in USD.
// flight: round-trip economy estimate per person, by origin.
// visa:   entry cost per person, by origin passport (GLOBAL = conservative, visa-required).
// insurance: travel medical insurance per person, typical trip (≤30 days).
// daily[tier] = { lodging (per room/bed night, solo), food, transport, activities (per person/day) }
// prices: single-item local prices.

export const ORIGINS = [
  { id: 'TR', flag: '🇹🇷', name: { en: 'Türkiye', tr: 'Türkiye' }, iata: 'IST' },
  { id: 'DE', flag: '🇩🇪', name: { en: 'Germany', tr: 'Almanya' }, iata: 'FRA' },
  { id: 'GB', flag: '🇬🇧', name: { en: 'United Kingdom', tr: 'İngiltere' }, iata: 'LOND' },
  { id: 'US', flag: '🇺🇸', name: { en: 'United States', tr: 'ABD' }, iata: 'NYCA' },
  { id: 'GLOBAL', flag: '🌍', name: { en: 'Global average', tr: 'Global Ortalama' }, iata: null },
];

const SCHENGEN_VISA = { TR: 105, DE: 0, GB: 0, US: 0, GLOBAL: 105 };
const FREE = { TR: 0, DE: 0, GB: 0, US: 0, GLOBAL: 0 };

const d = (lodging, food, transport, activities) => ({ lodging, food, transport, activities });
const p = (coffee, streetFood, localMeal, fastFood, transit, taxi, water) => ({
  coffee, streetFood, localMeal, fastFood, transit, taxi, water,
});
const f = (TR, DE, GB, US, GLOBAL) => ({ TR, DE, GB, US, GLOBAL });

export const COUNTRIES = [
  {
    id: 'BG', flag: '🇧🇬', iata: 'SOF', city: 'Sofia',
    name: { en: 'Bulgaria', tr: 'Bulgaristan' },
    flight: f(140, 150, 170, 750, 450), visa: SCHENGEN_VISA, insurance: 20, maxStay: 90,
    daily: { eco: d(18, 18, 4, 8), mid: d(65, 40, 10, 20), lux: d(190, 90, 40, 70) },
    prices: p(1.8, 3.5, 10, 8, 1, 5, 0.8),
    tip: {
      en: 'Black Sea coast is cheapest in June & September; Plovdiv is a great low-cost base.',
      tr: 'Karadeniz kıyısı Haziran ve Eylül’de en ucuz; Plovdiv düşük bütçeli harika bir üs.',
    },
  },
  {
    id: 'GE', flag: '🇬🇪', iata: 'TBS', city: 'Tbilisi',
    name: { en: 'Georgia', tr: 'Gürcistan' },
    flight: f(170, 260, 300, 850, 500), visa: FREE, insurance: 20, maxStay: 365,
    daily: { eco: d(15, 16, 3, 8), mid: d(55, 35, 8, 20), lux: d(170, 85, 35, 70) },
    prices: p(2.2, 2.5, 9, 7, 0.4, 4, 0.6),
    tip: {
      en: 'Use Bolt instead of street taxis in Tbilisi; marshrutkas to Kazbegi cost only a few dollars.',
      tr: 'Tiflis’te sokak taksisi yerine Bolt kullanın; Kazbegi minibüsleri birkaç dolar tutar.',
    },
  },
  {
    id: 'TH', flag: '🇹🇭', iata: 'BKK', city: 'Bangkok',
    name: { en: 'Thailand', tr: 'Tayland' },
    flight: f(650, 750, 800, 1100, 700), visa: FREE, insurance: 35, maxStay: 60,
    daily: { eco: d(14, 15, 5, 12), mid: d(60, 35, 12, 30), lux: d(220, 100, 45, 110) },
    prices: p(2.2, 1.8, 6, 7, 1.2, 4, 0.5),
    tip: {
      en: 'Night markets beat restaurants on price and taste; islands cost ~30% more than Chiang Mai.',
      tr: 'Gece pazarları fiyat ve lezzette restoranları geçer; adalar Chiang Mai’den ~%30 pahalı.',
    },
  },
  {
    id: 'JP', flag: '🇯🇵', iata: 'TYO', city: 'Tokyo',
    name: { en: 'Japan', tr: 'Japonya' },
    flight: f(900, 950, 1000, 1000, 1000), visa: FREE, insurance: 40, maxStay: 90,
    daily: { eco: d(30, 28, 10, 12), mid: d(110, 60, 18, 35), lux: d(380, 170, 60, 130) },
    prices: p(3.5, 5, 9, 6.5, 1.4, 12, 0.8),
    tip: {
      en: 'Konbini breakfasts and lunch sets (teishoku) keep food costs surprisingly low.',
      tr: 'Konbini kahvaltıları ve öğle set menüleri (teishoku) yemek masrafını şaşırtıcı ölçüde düşürür.',
    },
  },
  {
    id: 'IT', flag: '🇮🇹', iata: 'ROME', city: 'Rome',
    name: { en: 'Italy', tr: 'İtalya' },
    flight: f(220, 170, 160, 850, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(35, 30, 6, 15), mid: d(130, 60, 14, 35), lux: d(380, 160, 55, 120) },
    prices: p(1.5, 6, 22, 10, 1.8, 18, 1.0),
    tip: {
      en: 'Drink espresso standing at the bar — table service can triple the price.',
      tr: 'Espressoyu barda ayakta için — masada servis fiyatı üç katına çıkarabilir.',
    },
  },
  {
    id: 'ES', flag: '🇪🇸', iata: 'BCN', city: 'Barcelona',
    name: { en: 'Spain', tr: 'İspanya' },
    flight: f(250, 160, 140, 800, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(30, 28, 6, 14), mid: d(115, 55, 13, 32), lux: d(350, 150, 50, 110) },
    prices: p(2.0, 5, 17, 10, 1.7, 14, 0.9),
    tip: {
      en: 'Look for the "menú del día": a 3-course lunch with a drink at fixed price.',
      tr: '"Menú del día"yı arayın: içecekli 3 çeşit öğle yemeği sabit fiyata.',
    },
  },
  {
    id: 'DE', flag: '🇩🇪', iata: 'BER', city: 'Berlin',
    name: { en: 'Germany', tr: 'Almanya' },
    flight: f(190, 90, 140, 750, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(35, 30, 9, 14), mid: d(120, 55, 15, 30), lux: d(330, 150, 50, 100) },
    prices: p(3.5, 7, 18, 11, 3.5, 18, 0.9),
    tip: {
      en: 'The Deutschlandticket gives unlimited regional transport nationwide for a flat monthly fee.',
      tr: 'Deutschlandticket ile aylık sabit ücrete tüm ülkede sınırsız bölgesel ulaşım.',
    },
  },
  {
    id: 'US', flag: '🇺🇸', iata: 'NYCA', city: 'New York',
    name: { en: 'United States', tr: 'ABD' },
    flight: f(1000, 650, 600, 300, 900), visa: f(185, 40, 40, 0, 185), insurance: 60, maxStay: 90,
    daily: { eco: d(45, 40, 10, 20), mid: d(190, 75, 25, 45), lux: d(500, 200, 80, 150) },
    prices: p(5, 6, 25, 13, 2.9, 25, 1.8),
    tip: {
      en: 'Prices exclude sales tax and 18–20% tips — budget for them on every meal.',
      tr: 'Fiyatlara satış vergisi ve %18–20 bahşiş dahil değil — her öğünde hesaba katın.',
    },
  },
  {
    id: 'GB', flag: '🇬🇧', iata: 'LOND', city: 'London',
    name: { en: 'United Kingdom', tr: 'İngiltere' },
    flight: f(250, 150, 80, 700, 550), visa: f(165, 21, 0, 21, 165), insurance: 30, maxStay: 180,
    daily: { eco: d(40, 35, 10, 18), mid: d(160, 65, 18, 40), lux: d(450, 180, 60, 140) },
    prices: p(4.5, 8, 25, 11, 3.6, 22, 1.3),
    tip: {
      en: 'Most major London museums are free; contactless fares are capped daily.',
      tr: 'Londra’nın büyük müzelerinin çoğu ücretsiz; temassız ödemede günlük ücret tavanı var.',
    },
  },
  {
    id: 'GR', flag: '🇬🇷', iata: 'ATH', city: 'Athens',
    name: { en: 'Greece', tr: 'Yunanistan' },
    flight: f(180, 180, 200, 900, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(28, 24, 5, 12), mid: d(100, 50, 12, 30), lux: d(320, 140, 50, 110) },
    prices: p(4, 4.5, 18, 10, 1.4, 12, 0.6),
    tip: {
      en: 'Island ferries add up — pick 2 nearby islands instead of hopping across the Aegean.',
      tr: 'Feribotlar birikir — Ege’yi baştan başa gezmek yerine yakın 2 ada seçin.',
    },
  },
  {
    id: 'EG', flag: '🇪🇬', iata: 'CAI', city: 'Cairo',
    name: { en: 'Egypt', tr: 'Mısır' },
    flight: f(300, 380, 420, 950, 550), visa: f(25, 25, 25, 25, 25), insurance: 25, maxStay: 30,
    daily: { eco: d(12, 10, 4, 15), mid: d(55, 25, 10, 40), lux: d(220, 80, 40, 120) },
    prices: p(2, 1.5, 6, 6, 0.3, 3, 0.3),
    tip: {
      en: 'Site tickets (Pyramids, Luxor) are the big cost — the activity budget covers them.',
      tr: 'Asıl masraf ören yeri biletleri (Piramitler, Luksor) — aktivite bütçesi bunları kapsar.',
    },
  },
  {
    id: 'ME', flag: '🇲🇪', iata: 'TGD', city: 'Podgorica',
    name: { en: 'Montenegro', tr: 'Karadağ' },
    flight: f(200, 200, 220, 900, 500), visa: FREE, insurance: 20, maxStay: 90,
    daily: { eco: d(22, 22, 5, 10), mid: d(80, 42, 12, 25), lux: d(260, 110, 45, 90) },
    prices: p(2, 4, 15, 8, 1.6, 8, 0.8),
    tip: {
      en: 'Kotor and Budva double in price in July–August; stay in Herceg Novi for value.',
      tr: 'Kotor ve Budva Temmuz–Ağustos’ta iki kat pahalı; uygun fiyat için Herceg Novi’de kalın.',
    },
  },
  {
    id: 'RS', flag: '🇷🇸', iata: 'BEG', city: 'Belgrade',
    name: { en: 'Serbia', tr: 'Sırbistan' },
    flight: f(150, 170, 200, 850, 450), visa: FREE, insurance: 20, maxStay: 90,
    daily: { eco: d(18, 20, 3, 8), mid: d(70, 38, 10, 22), lux: d(220, 95, 40, 80) },
    prices: p(2.2, 3.5, 13, 7, 0, 7, 0.7),
    tip: {
      en: 'Public transport in Belgrade is free since 2025 — your transit budget barely moves.',
      tr: 'Belgrad’da toplu taşıma 2025’ten beri ücretsiz — ulaşım bütçeniz neredeyse hiç azalmaz.',
    },
  },
  {
    id: 'KR', flag: '🇰🇷', iata: 'SEL', city: 'Seoul',
    name: { en: 'South Korea', tr: 'Güney Kore' },
    flight: f(800, 850, 900, 1000, 950), visa: f(8, 0, 0, 0, 8), insurance: 35, maxStay: 90,
    daily: { eco: d(28, 25, 6, 12), mid: d(100, 50, 15, 30), lux: d(330, 140, 50, 110) },
    prices: p(4, 3.5, 9, 7, 1.1, 8, 0.8),
    tip: {
      en: 'Grab a T-money card on arrival; palaces are free if you wear a hanbok.',
      tr: 'Varışta T-money kart alın; hanbok giyerseniz saraylara giriş ücretsiz.',
    },
  },
  {
    id: 'ID', flag: '🇮🇩', iata: 'DPS', city: 'Bali',
    name: { en: 'Bali, Indonesia', tr: 'Bali, Endonezya' },
    flight: f(850, 900, 950, 1200, 900), visa: f(42, 42, 42, 42, 42), insurance: 35, maxStay: 30,
    daily: { eco: d(15, 14, 6, 12), mid: d(65, 32, 15, 30), lux: d(260, 100, 45, 120) },
    prices: p(2.5, 2, 6, 5, 0.5, 3, 0.4),
    tip: {
      en: 'Visa on arrival + Bali tourist levy are included. Renting a scooter is the cheapest way around.',
      tr: 'Kapıda vize + Bali turist vergisi dahildir. Scooter kiralamak en ucuz ulaşım yolu.',
    },
  },
  {
    id: 'FR', flag: '🇫🇷', iata: 'PARI', city: 'Paris',
    name: { en: 'France', tr: 'Fransa' },
    flight: f(230, 140, 120, 800, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(40, 32, 7, 16), mid: d(150, 65, 15, 38), lux: d(450, 190, 60, 140) },
    prices: p(2.8, 6, 22, 11, 2.7, 20, 1.0),
    tip: {
      en: 'Boulangerie sandwiches and the "formule déjeuner" are the budget traveller’s best friends.',
      tr: 'Fırın sandviçleri ve "formule déjeuner" öğle menüleri bütçe gezginin en iyi dostları.',
    },
  },
  {
    id: 'PT', flag: '🇵🇹', iata: 'LIS', city: 'Lisbon',
    name: { en: 'Portugal', tr: 'Portekiz' },
    flight: f(300, 170, 150, 750, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(28, 25, 5, 12), mid: d(100, 45, 12, 28), lux: d(300, 130, 45, 100) },
    prices: p(1.0, 4, 14, 9, 2.0, 10, 0.6),
    tip: {
      en: 'Porto is ~20% cheaper than Lisbon; a bica (espresso) still costs around one euro.',
      tr: 'Porto, Lizbon’dan ~%20 ucuz; bir bica (espresso) hâlâ bir euro civarında.',
    },
  },
  {
    id: 'AE', flag: '🇦🇪', iata: 'DXB', city: 'Dubai',
    name: { en: 'United Arab Emirates', tr: 'Birleşik Arap Emirlikleri' },
    flight: f(280, 450, 500, 1100, 500), visa: f(90, 0, 0, 0, 90), insurance: 30, maxStay: 90,
    daily: { eco: d(40, 30, 8, 25), mid: d(150, 65, 20, 50), lux: d(480, 200, 70, 180) },
    prices: p(5, 4, 15, 10, 1.6, 9, 0.5),
    tip: {
      en: 'Hotel rates drop up to 50% in summer; the metro covers most landmarks cheaply.',
      tr: 'Otel fiyatları yazın %50’ye kadar düşer; metro simge yapıların çoğuna ucuza ulaşır.',
    },
  },
  {
    id: 'MX', flag: '🇲🇽', iata: 'MEX', city: 'Mexico City',
    name: { en: 'Mexico', tr: 'Meksika' },
    flight: f(1100, 800, 800, 400, 800), visa: f(53, 0, 0, 0, 53), insurance: 35, maxStay: 180,
    daily: { eco: d(18, 18, 5, 12), mid: d(70, 40, 12, 30), lux: d(260, 110, 45, 110) },
    prices: p(2.5, 1.5, 9, 8, 0.3, 5, 0.7),
    tip: {
      en: 'Street tacos cost under a dollar each; CDMX metro rides are a few cents.',
      tr: 'Sokak tacoları tanesi bir doların altında; Mexico City metrosu birkaç sent.',
    },
  },
  {
    id: 'CZ', flag: '🇨🇿', iata: 'PRG', city: 'Prague',
    name: { en: 'Czechia', tr: 'Çekya' },
    flight: f(160, 90, 110, 700, 450), visa: SCHENGEN_VISA, insurance: 22, maxStay: 90,
    daily: { eco: d(25, 22, 5, 10), mid: d(90, 45, 12, 25), lux: d(260, 120, 45, 90) },
    prices: p(2.5, 5, 9, 8, 1.2, 8, 0.8),
    tip: {
      en: 'Tram & metro day passes are cheap; drink local beer — it is often cheaper than water.',
      tr: 'Tramvay ve metro günlük biletleri ucuz; yerel bira için — çoğu zaman sudan ucuz.',
    },
  },
  {
    id: 'VN', flag: '🇻🇳', iata: 'HAN', city: 'Hanoi',
    name: { en: 'Vietnam', tr: 'Vietnam' },
    flight: f(700, 750, 780, 1050, 750), visa: f(25, 25, 25, 25, 25), insurance: 35, maxStay: 90,
    daily: { eco: d(12, 12, 4, 8), mid: d(45, 28, 8, 18), lux: d(160, 75, 30, 70) },
    prices: p(1.5, 1.2, 4, 5, 0.5, 3, 0.4),
    tip: {
      en: 'Grab bikes beat taxis; a bowl of phở on a plastic stool costs a dollar or two.',
      tr: 'Grab motorları taksiyi geçer; plastik tabureli bir kâse phở bir-iki dolar.',
    },
  },
  {
    id: 'MA', flag: '🇲🇦', iata: 'RAK', city: 'Marrakech',
    name: { en: 'Morocco', tr: 'Fas' },
    flight: f(250, 130, 120, 700, 500), visa: FREE, insurance: 28, maxStay: 90,
    daily: { eco: d(20, 16, 4, 10), mid: d(70, 38, 10, 25), lux: d(230, 100, 40, 90) },
    prices: p(1.2, 2, 8, 7, 0.5, 4, 0.4),
    tip: {
      en: 'Haggle in the souks — start at a third of the asking price; mint tea is a social ritual.',
      tr: 'Çarşılarda pazarlık yapın — istenenin üçte birinden başlayın; nane çayı sosyal bir ritüel.',
    },
  },
  {
    id: 'AL', flag: '🇦🇱', iata: 'TIA', city: 'Tirana',
    name: { en: 'Albania', tr: 'Arnavutluk' },
    flight: f(120, 90, 110, 750, 450), visa: FREE, insurance: 20, maxStay: 90,
    daily: { eco: d(16, 15, 4, 8), mid: d(55, 32, 9, 20), lux: d(170, 80, 35, 70) },
    prices: p(1.5, 3, 8, 7, 0.5, 4, 0.6),
    tip: {
      en: 'The Riviera (Himarë, Ksamil) is cheapest in June & September; furgon minibuses cost a few euros.',
      tr: 'Riviera (Himarë, Ksamil) Haziran ve Eylül’de en ucuz; furgon minibüsleri birkaç euro.',
    },
  },
  {
    id: 'NL', flag: '🇳🇱', iata: 'AMS', city: 'Amsterdam',
    name: { en: 'Netherlands', tr: 'Hollanda' },
    flight: f(200, 90, 90, 650, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(45, 32, 7, 15), mid: d(150, 65, 15, 40), lux: d(400, 170, 55, 130) },
    prices: p(3, 6, 18, 11, 3.4, 20, 1.0),
    tip: {
      en: 'Rent a bike instead of taxis; museumkaart pays off fast if you visit three-plus museums.',
      tr: 'Taksi yerine bisiklet kiralayın; üç+ müze gezecekseniz müze kartı hızla amorti eder.',
    },
  },
  {
    id: 'TR', flag: '🇹🇷', iata: 'IST', city: 'Istanbul',
    name: { en: 'Türkiye', tr: 'Türkiye' },
    flight: f(60, 150, 160, 900, 500), visa: FREE, insurance: 25, maxStay: 90,
    daily: { eco: d(18, 16, 4, 10), mid: d(65, 38, 10, 25), lux: d(210, 95, 40, 90) },
    prices: p(1.5, 3, 8, 7, 0.6, 5, 0.4),
    tip: {
      en: 'Use an İstanbulkart for ferries, trams and buses; a simit and çay breakfast costs almost nothing.',
      tr: 'Vapur, tramvay ve otobüs için İstanbulkart alın; simit-çay kahvaltısı neredeyse bedava.',
    },
  },
];

// Merge the additional data layer (visa status inputs, season, monthly living,
// local guide) onto each country. Purely additive — numeric core is unchanged.
import { EXTRA } from './extra.js';
import { GEO } from './geo.js';
for (const c of COUNTRIES) {
  const e = EXTRA[c.id] ?? {};
  c.voa = e.voa ?? false;
  c.idCardTR = e.idCardTR ?? false;
  c.season = e.season ?? { save: 20, months: { en: 'the low season', tr: 'düşük sezon' } };
  c.monthly = e.monthly ?? { rent: 800, utilities: 120, internet: 30, groceries: 300 };
  c.guide = e.guide ?? null;
  const gg = GEO[c.id] ?? {};
  c.continent = gg.continent ?? 'EU';
  c.lat = gg.lat ?? 0;
  c.lng = gg.lng ?? 0;
  c.flightHrsTR = gg.flightHrsTR ?? 4;
  c.climate = gg.climate ?? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
}

export const findCountry = (id) => COUNTRIES.find((c) => c.id === id);
export const findOrigin = (id) => ORIGINS.find((o) => o.id === id);
