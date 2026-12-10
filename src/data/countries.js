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
// e-visa / visa-on-arrival priced the same for every passport (approx. USD).
const EVISA = (fee) => ({ TR: fee, DE: fee, GB: fee, US: fee, GLOBAL: fee });
// Visa required for Turkish (and global) passports; waived for DE/GB/US.
const VISA_REQ = (fee) => ({ TR: fee, DE: 0, GB: 0, US: 0, GLOBAL: fee });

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
  {
    id: 'HU', flag: '🇭🇺', iata: 'BUD', city: 'Budapest',
    name: { en: 'Hungary', tr: 'Macaristan' },
    flight: f(180, 120, 140, 850, 500), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(22, 20, 5, 10), mid: d(75, 45, 12, 25), lux: d(210, 95, 40, 80) },
    prices: p(2.2, 4, 12, 9, 1.1, 8, 0.7),
    tip: { en: 'The thermal baths (Széchenyi) and a 24-hour transit pass are the best-value days in Budapest.', tr: 'Budapeşte’de kaplıcalar (Széchenyi) ve 24 saatlik ulaşım kartı en kârlı günleri sunar.' },
  },
  {
    id: 'AT', flag: '🇦🇹', iata: 'VIE', city: 'Vienna',
    name: { en: 'Austria', tr: 'Avusturya' },
    flight: f(200, 110, 150, 900, 520), visa: SCHENGEN_VISA, insurance: 30, maxStay: 90,
    daily: { eco: d(30, 24, 7, 12), mid: d(100, 55, 14, 30), lux: d(260, 110, 45, 95) },
    prices: p(3.5, 6, 16, 11, 2.6, 14, 1.0),
    tip: { en: 'Many museums are free on certain days; a Vienna transit day pass beats single tickets fast.', tr: 'Birçok müze belirli günlerde ücretsiz; Viyana günlük ulaşım kartı tekli bileti hızla geçer.' },
  },
  {
    id: 'HR', flag: '🇭🇷', iata: 'DBV', city: 'Dubrovnik',
    name: { en: 'Croatia', tr: 'Hırvatistan' },
    flight: f(190, 140, 160, 950, 540), visa: SCHENGEN_VISA, insurance: 28, maxStay: 90,
    daily: { eco: d(28, 22, 6, 12), mid: d(95, 50, 13, 30), lux: d(260, 110, 45, 100) },
    prices: p(3, 5, 15, 10, 2, 12, 0.9),
    tip: { en: 'Visit the Adriatic in May–June or September to dodge summer crowds and peak prices.', tr: 'Adriyatik’e yaz kalabalığı ve zirve fiyatlardan kaçmak için Mayıs–Haziran veya Eylül’de git.' },
  },
  {
    id: 'CH', flag: '🇨🇭', iata: 'ZRH', city: 'Zurich',
    name: { en: 'Switzerland', tr: 'İsviçre' },
    flight: f(230, 120, 140, 900, 560), visa: SCHENGEN_VISA, insurance: 35, maxStay: 90,
    daily: { eco: d(45, 30, 10, 15), mid: d(140, 70, 20, 40), lux: d(340, 140, 55, 120) },
    prices: p(5, 9, 28, 16, 4.5, 25, 1.2),
    tip: { en: 'Supermarket picnics and a regional rail pass are the only way to keep Switzerland affordable.', tr: 'Market pikniği ve bölgesel tren kartı İsviçre’yi uygun tutmanın tek yolu.' },
  },
  {
    id: 'PL', flag: '🇵🇱', iata: 'KRK', city: 'Krakow',
    name: { en: 'Poland', tr: 'Polonya' },
    flight: f(190, 110, 120, 850, 520), visa: SCHENGEN_VISA, insurance: 25, maxStay: 90,
    daily: { eco: d(20, 18, 5, 9), mid: d(70, 42, 11, 24), lux: d(200, 90, 38, 78) },
    prices: p(2.4, 4.5, 11, 8, 1.1, 8, 0.7),
    tip: { en: 'Krakow’s old town is walkable and cheap; the milk-bar canteens serve hearty meals for a few dollars.', tr: 'Krakov’un eski şehri yürünebilir ve ucuz; “milk bar” lokantaları birkaç dolara doyurucu yemek verir.' },
  },
  {
    id: 'BA', flag: '🇧🇦', iata: 'SJJ', city: 'Sarajevo',
    name: { en: 'Bosnia & Herzegovina', tr: 'Bosna Hersek' },
    flight: f(170, 160, 180, 950, 540), visa: FREE, insurance: 22, maxStay: 90,
    daily: { eco: d(16, 15, 4, 8), mid: d(55, 35, 9, 20), lux: d(160, 80, 32, 68) },
    prices: p(1.6, 3, 9, 7, 0.8, 5, 0.6),
    tip: { en: 'Sarajevo and Mostar are very cheap; try ćevapi and Bosnian coffee in the old bazaar.', tr: 'Saraybosna ve Mostar çok ucuz; eski çarşıda ćevapi ve Bosna kahvesi dene.' },
  },
  {
    id: 'RU', flag: '🇷🇺', iata: 'MOW', city: 'Moscow',
    name: { en: 'Russia', tr: 'Rusya' },
    flight: f(260, 300, 320, 900, 650), visa: FREE, insurance: 30, maxStay: 60,
    daily: { eco: d(22, 18, 4, 10), mid: d(75, 42, 9, 25), lux: d(210, 95, 35, 90) },
    prices: p(2.5, 4, 12, 8, 0.6, 6, 0.7),
    tip: { en: 'The Moscow metro is cheap, fast and worth seeing for its palatial stations alone.', tr: 'Moskova metrosu ucuz, hızlı ve saray gibi istasyonları için bile görülmeye değer.' },
  },
  {
    id: 'SE', flag: '🇸🇪', iata: 'ARN', city: 'Stockholm',
    name: { en: 'Sweden', tr: 'İsveç' },
    flight: f(240, 150, 150, 850, 560), visa: SCHENGEN_VISA, insurance: 32, maxStay: 90,
    daily: { eco: d(38, 28, 9, 12), mid: d(120, 62, 16, 35), lux: d(300, 125, 50, 110) },
    prices: p(4, 8, 20, 12, 3.8, 22, 1.1),
    tip: { en: 'Use “fika” café deals and the SL transit card; many Stockholm museums are free.', tr: '“Fika” kafe menülerini ve SL ulaşım kartını kullan; Stockholm’deki birçok müze ücretsiz.' },
  },
  {
    id: 'AZ', flag: '🇦🇿', iata: 'GYD', city: 'Baku',
    name: { en: 'Azerbaijan', tr: 'Azerbaycan' },
    flight: f(220, 420, 460, 1100, 700), visa: EVISA(26), insurance: 25, maxStay: 30,
    daily: { eco: d(20, 16, 4, 9), mid: d(70, 38, 9, 22), lux: d(200, 90, 35, 80) },
    prices: p(2.5, 3.5, 11, 8, 0.2, 5, 0.6),
    tip: { en: 'Baku’s walled old city (İçərişəhər) and the seaside boulevard are free to wander.', tr: 'Bakü’nün surlu eski şehri (İçərişəhər) ve deniz kenarı bulvarı ücretsiz gezilir.' },
  },
  {
    id: 'QA', flag: '🇶🇦', iata: 'DOH', city: 'Doha',
    name: { en: 'Qatar', tr: 'Katar' },
    flight: f(350, 400, 420, 950, 650), visa: FREE, insurance: 30, maxStay: 30,
    daily: { eco: d(35, 25, 7, 12), mid: d(110, 55, 15, 35), lux: d(300, 120, 50, 120) },
    prices: p(4, 6, 16, 10, 1.1, 10, 0.8),
    tip: { en: 'The Museum of Islamic Art and the Souq Waqif are low-cost highlights; go November–March.', tr: 'İslam Sanatı Müzesi ve Souq Waqif düşük maliyetli başlıca yerler; Kasım–Mart ideal.' },
  },
  {
    id: 'MY', flag: '🇲🇾', iata: 'KUL', city: 'Kuala Lumpur',
    name: { en: 'Malaysia', tr: 'Malezya' },
    flight: f(650, 700, 680, 1200, 800), visa: FREE, insurance: 35, maxStay: 90,
    daily: { eco: d(16, 14, 4, 10), mid: d(60, 32, 10, 26), lux: d(200, 90, 40, 100) },
    prices: p(2, 2.5, 6, 6, 0.8, 4, 0.5),
    tip: { en: 'Hawker centres and KL’s free Batu Caves make for cheap, memorable days.', tr: 'Sokak yemeği merkezleri ve KL’nin ücretsiz Batu Mağaraları ucuz ve unutulmaz günler sunar.' },
  },
  {
    id: 'SG', flag: '🇸🇬', iata: 'SIN', city: 'Singapore',
    name: { en: 'Singapore', tr: 'Singapur' },
    flight: f(700, 750, 700, 1150, 850), visa: FREE, insurance: 38, maxStay: 90,
    daily: { eco: d(30, 20, 6, 12), mid: d(110, 50, 14, 35), lux: d(300, 120, 45, 120) },
    prices: p(3.5, 4, 10, 9, 1.3, 9, 0.9),
    tip: { en: 'Eat at hawker centres (Michelin-cheap), and Gardens by the Bay’s outdoor areas are free.', tr: 'Hawker merkezlerinde ye (Michelin ucuzluğunda); Gardens by the Bay’in açık alanları ücretsiz.' },
  },
  {
    id: 'IN', flag: '🇮🇳', iata: 'DEL', city: 'Delhi',
    name: { en: 'India', tr: 'Hindistan' },
    flight: f(450, 550, 500, 1100, 700), visa: EVISA(25), insurance: 35, maxStay: 30,
    daily: { eco: d(12, 10, 3, 8), mid: d(50, 26, 8, 22), lux: d(190, 80, 35, 95) },
    prices: p(1.5, 1.2, 5, 5, 0.3, 3, 0.4),
    tip: { en: 'Trains and the Delhi metro are cheap; the Taj Mahal is a short trip from Delhi to Agra.', tr: 'Trenler ve Delhi metrosu ucuz; Tac Mahal Delhi’den Agra’ya kısa bir gezi.' },
  },
  {
    id: 'MV', flag: '🇲🇻', iata: 'MLE', city: 'Malé',
    name: { en: 'Maldives', tr: 'Maldivler' },
    flight: f(600, 750, 780, 1300, 900), visa: FREE, insurance: 40, maxStay: 30,
    daily: { eco: d(60, 35, 10, 20), mid: d(180, 70, 25, 60), lux: d(600, 180, 80, 250) },
    prices: p(4, 6, 18, 12, 1, 10, 1.5),
    tip: { en: 'Stay on a local island (Maafushi) instead of a resort to cut costs by more than half.', tr: 'Maliyeti yarıdan fazla düşürmek için resort yerine yerel bir adada (Maafushi) kal.' },
  },
  {
    id: 'LK', flag: '🇱🇰', iata: 'CMB', city: 'Colombo',
    name: { en: 'Sri Lanka', tr: 'Sri Lanka' },
    flight: f(550, 650, 620, 1250, 800), visa: EVISA(50), insurance: 35, maxStay: 30,
    daily: { eco: d(14, 11, 4, 9), mid: d(55, 28, 9, 24), lux: d(190, 80, 35, 95) },
    prices: p(1.6, 1.5, 5, 5, 0.3, 3, 0.4),
    tip: { en: 'The hill-country train from Kandy to Ella is one of the world’s most scenic — and cheap.', tr: 'Kandy’den Ella’ya dağ treni dünyanın en manzaralılarından — üstelik ucuz.' },
  },
  {
    id: 'UZ', flag: '🇺🇿', iata: 'TAS', city: 'Tashkent',
    name: { en: 'Uzbekistan', tr: 'Özbekistan' },
    flight: f(320, 550, 600, 1200, 750), visa: FREE, insurance: 28, maxStay: 30,
    daily: { eco: d(16, 13, 4, 8), mid: d(55, 30, 8, 20), lux: d(170, 78, 32, 75) },
    prices: p(1.8, 2, 7, 6, 0.3, 4, 0.4),
    tip: { en: 'The Silk Road cities of Samarkand and Bukhara are stunning and remarkably cheap.', tr: 'İpek Yolu şehirleri Semerkant ve Buhara büyüleyici ve son derece ucuz.' },
  },
  {
    id: 'JO', flag: '🇯🇴', iata: 'AMM', city: 'Amman',
    name: { en: 'Jordan', tr: 'Ürdün' },
    flight: f(300, 450, 420, 1100, 650), visa: EVISA(56), insurance: 35, maxStay: 30,
    daily: { eco: d(22, 16, 5, 12), mid: d(75, 40, 12, 32), lux: d(220, 95, 40, 110) },
    prices: p(2.5, 3, 9, 8, 0.6, 7, 0.7),
    tip: { en: 'The Jordan Pass covers Petra plus the visa fee — buy it before you fly to save money.', tr: 'Jordan Pass, Petra’yı ve vize ücretini kapsar — tasarruf için uçmadan önce al.' },
  },
  {
    id: 'KZ', flag: '🇰🇿', iata: 'ALA', city: 'Almaty',
    name: { en: 'Kazakhstan', tr: 'Kazakistan' },
    flight: f(350, 600, 640, 1200, 780), visa: FREE, insurance: 28, maxStay: 30,
    daily: { eco: d(18, 15, 4, 9), mid: d(60, 34, 9, 22), lux: d(185, 82, 34, 80) },
    prices: p(2.2, 3, 9, 7, 0.4, 5, 0.5),
    tip: { en: 'Almaty sits under the mountains; the Shymbulak cable car and Medeu rink are easy day trips.', tr: 'Almatı dağların eteğinde; Shymbulak teleferiği ve Medeu pisti kolay günübirlik turlar.' },
  },
  {
    id: 'TN', flag: '🇹🇳', iata: 'TUN', city: 'Tunis',
    name: { en: 'Tunisia', tr: 'Tunus' },
    flight: f(260, 300, 280, 1100, 650), visa: FREE, insurance: 28, maxStay: 90,
    daily: { eco: d(16, 13, 4, 8), mid: d(55, 30, 8, 20), lux: d(170, 78, 32, 75) },
    prices: p(1.8, 2.5, 8, 6, 0.4, 4, 0.5),
    tip: { en: 'Sidi Bou Said’s blue-and-white village and the Carthage ruins are a cheap, easy day out.', tr: 'Sidi Bou Said’in mavi-beyaz köyü ve Kartaca kalıntıları ucuz, kolay bir gün gezisi.' },
  },
  {
    id: 'KE', flag: '🇰🇪', iata: 'NBO', city: 'Nairobi',
    name: { en: 'Kenya', tr: 'Kenya' },
    flight: f(520, 600, 580, 1200, 800), visa: EVISA(34), insurance: 45, maxStay: 90,
    daily: { eco: d(25, 18, 6, 20), mid: d(85, 45, 14, 55), lux: d(300, 120, 50, 200) },
    prices: p(2.5, 3, 9, 8, 0.5, 6, 0.7),
    tip: { en: 'A safari is the splurge; book a group tour from Nairobi to share the vehicle and guide cost.', tr: 'Safari en büyük masraf; araç ve rehber masrafını paylaşmak için Nairobi’den grup turu al.' },
  },
  {
    id: 'TZ', flag: '🇹🇿', iata: 'ZNZ', city: 'Zanzibar',
    name: { en: 'Tanzania', tr: 'Tanzanya' },
    flight: f(560, 620, 640, 1300, 850), visa: EVISA(50), insurance: 45, maxStay: 90,
    daily: { eco: d(24, 17, 5, 15), mid: d(80, 42, 12, 45), lux: d(280, 115, 48, 180) },
    prices: p(2.2, 2.5, 8, 7, 0.5, 6, 0.6),
    tip: { en: 'Zanzibar’s Stone Town and beaches are cheap; spice tours and dhow sunsets cost little.', tr: 'Zanzibar’ın Stone Town’u ve plajları ucuz; baharat turları ve dhow gün batımı az tutar.' },
  },
  {
    id: 'BR', flag: '🇧🇷', iata: 'GIG', city: 'Rio de Janeiro',
    name: { en: 'Brazil', tr: 'Brezilya' },
    flight: f(900, 850, 820, 700, 950), visa: FREE, insurance: 45, maxStay: 90,
    daily: { eco: d(22, 18, 6, 12), mid: d(80, 45, 13, 35), lux: d(240, 110, 45, 120) },
    prices: p(2, 4, 11, 8, 1, 7, 0.7),
    tip: { en: 'Rio’s beaches, Sugarloaf views and Lapa nightlife are the highlights; watch your belongings.', tr: 'Rio’nun plajları, Sugarloaf manzarası ve Lapa gece hayatı başlıca yerler; eşyalarına dikkat et.' },
  },
  {
    id: 'AR', flag: '🇦🇷', iata: 'EZE', city: 'Buenos Aires',
    name: { en: 'Argentina', tr: 'Arjantin' },
    flight: f(1000, 950, 920, 800, 1050), visa: FREE, insurance: 45, maxStay: 90,
    daily: { eco: d(20, 16, 5, 11), mid: d(70, 40, 12, 32), lux: d(220, 100, 42, 110) },
    prices: p(2.5, 4, 12, 8, 0.6, 6, 0.6),
    tip: { en: 'Buenos Aires is great value; see free tango in San Telmo and eat superb, cheap steak.', tr: 'Buenos Aires çok hesaplı; San Telmo’da ücretsiz tango izle, nefis ve ucuz biftek ye.' },
  },
  {
    id: 'CA', flag: '🇨🇦', iata: 'YYZ', city: 'Toronto',
    name: { en: 'Canada', tr: 'Kanada' },
    flight: f(850, 700, 500, 350, 800), visa: VISA_REQ(100), insurance: 40, maxStay: 180,
    daily: { eco: d(40, 28, 8, 14), mid: d(130, 62, 16, 38), lux: d(320, 130, 50, 120) },
    prices: p(3, 8, 18, 11, 2.6, 15, 1.0),
    tip: { en: 'City transit day passes and free waterfront/park areas keep Canadian cities affordable.', tr: 'Şehir ulaşım günlük kartları ve ücretsiz sahil/park alanları Kanada şehirlerini uygun tutar.' },
  },
  {
    id: 'CU', flag: '🇨🇺', iata: 'HAV', city: 'Havana',
    name: { en: 'Cuba', tr: 'Küba' },
    flight: f(950, 800, 780, 500, 950), visa: EVISA(30), insurance: 40, maxStay: 90,
    daily: { eco: d(25, 18, 6, 12), mid: d(75, 40, 14, 32), lux: d(200, 95, 45, 100) },
    prices: p(2, 4, 12, 9, 0.5, 8, 0.8),
    tip: { en: 'Stay in a casa particular (family guesthouse); carry cash, as foreign cards often fail.', tr: 'Casa particular (aile pansiyonu) tercih et; yabancı kartlar çoğu zaman çalışmaz, nakit taşı.' },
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
