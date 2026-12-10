// Additional per-country data layer, merged onto COUNTRIES in countries.js.
// Kept separate so the numeric core (countries.js) stays focused and low-risk.
//
// voa:       visa-on-arrival / e-visa available to most nationalities.
// idCardTR:  Turkish citizens may enter with a national ID / visa-free.
// season:    { save: % cheaper in low season, months: {en,tr} }
// monthly:   furnished 1-bed digital-nomad baseline (USD / month, mid level):
//            rent + utilities + internet + groceries. Scaled per tier in calc.js.
// guide:     { tipping, payment, airport } practical local tips (EN/TR).

const g = (tippingEn, tippingTr, payEn, payTr, airEn, airTr) => ({
  tipping: { en: tippingEn, tr: tippingTr },
  payment: { en: payEn, tr: payTr },
  airport: { en: airEn, tr: airTr },
});
const season = (save, en, tr) => ({ save, months: { en, tr } });
const monthly = (rent, utilities, internet, groceries) => ({ rent, utilities, internet, groceries });

export const EXTRA = {
  BG: {
    idCardTR: true,
    season: season(30, 'Nov–Mar (outside the ski & beach peaks)', 'Kasım–Mart (kayak ve plaj sezonu dışında)'),
    monthly: monthly(600, 120, 20, 250),
    guide: g(
      'Not expected; round up or leave ~10% for good table service.',
      'Beklenmez; iyi serviste yuvarlayın ya da ~%10 bırakın.',
      'Cards widely accepted, but keep small lev cash for markets and buses.',
      'Kart yaygın; pazar ve otobüs için az leva nakit bulundurun.',
      'Sofia metro Line 1/4 links the airport to the centre for about €0.80 — skip the taxi.',
      'Sofya metrosu (1/4) havalimanını merkeze ~€0,80’e bağlar — taksiye gerek yok.',
    ),
  },
  GE: {
    idCardTR: true,
    season: season(25, 'Oct–Apr (shoulder & winter)', 'Ekim–Nisan (ara ve kış sezonu)'),
    monthly: monthly(500, 90, 25, 220),
    guide: g(
      'Not expected; a few lari for great service is plenty.',
      'Beklenmez; iyi serviste birkaç lari yeter.',
      'Cash (lari) still rules small eateries; cards fine in cities.',
      'Küçük lokantalarda nakit (lari) yaygın; şehirde kart sorunsuz.',
      'Bolt from Tbilisi airport costs a few dollars; bus 337 is cheapest.',
      'Tiflis havalimanından Bolt birkaç dolar; en ucuzu 337 otobüsü.',
    ),
  },
  TH: {
    idCardTR: false,
    season: season(35, 'May–Oct (green season)', 'Mayıs–Ekim (yeşil sezon)'),
    monthly: monthly(450, 90, 20, 250),
    guide: g(
      'Not customary; round up taxis and tip ~20 THB in restaurants.',
      'Âdet değil; takside yuvarlayın, restoranda ~20 THB bırakın.',
      'Cash for street food & markets; cards and PromptPay in malls.',
      'Sokak yemeği ve pazarda nakit; AVM’lerde kart ve PromptPay.',
      'Airport Rail Link into Bangkok is ~45 THB vs. 400+ by taxi.',
      'Bangkok’a Airport Rail Link ~45 THB; taksi 400+ THB.',
    ),
  },
  JP: {
    idCardTR: false,
    season: season(20, 'Jan–Mar & Jun (outside sakura & autumn)', 'Ocak–Mart ve Haziran (sakura/sonbahar dışı)'),
    monthly: monthly(1300, 140, 45, 450),
    guide: g(
      'No tipping — it can cause confusion or offence.',
      'Bahşiş yok — şaşkınlığa ya da rahatsızlığa yol açabilir.',
      'IC card (Suica/Pasmo) for transport; cash still common off the big cities.',
      'Ulaşımda IC kart (Suica/Pasmo); büyük şehir dışında nakit yaygın.',
      'Keisei Skyliner / Narita Express beat taxis by hours and hundreds of yen.',
      'Keisei Skyliner / Narita Express taksiden saatler ve yüzlerce yen ucuz.',
    ),
  },
  IT: {
    season: season(30, 'Nov–Mar (except Christmas)', 'Kasım–Mart (Noel hariç)'),
    monthly: monthly(1100, 150, 35, 350),
    guide: g(
      'Service often included (coperto); round up or leave a couple of euro.',
      'Servis çoğu zaman dahil (coperto); yuvarlayın ya da birkaç euro bırakın.',
      'Cards accepted almost everywhere; keep coins for coperto and espresso.',
      'Kart neredeyse her yerde; coperto ve espresso için bozuk bulundurun.',
      'Rome: Leonardo Express €14, or the FL1 regional train is far cheaper.',
      'Roma: Leonardo Express €14; FL1 bölgesel treni çok daha ucuz.',
    ),
  },
  ES: {
    season: season(30, 'Nov–Mar (city breaks)', 'Kasım–Mart (şehir turları)'),
    monthly: monthly(1150, 130, 35, 330),
    guide: g(
      'Small change is enough; locals rarely tip more than a euro or two.',
      'Bozuk para yeter; yerliler nadiren bir-iki eurodan fazla bırakır.',
      'Contactless everywhere; a little cash for small bars.',
      'Her yerde temassız; küçük barlar için biraz nakit.',
      'Barcelona: Aerobús €7 or metro L9 Sud, not a €35 taxi.',
      'Barselona: Aerobús €7 ya da metro L9 Sud — €35 taksi değil.',
    ),
  },
  DE: {
    season: season(25, 'Nov–Mar (except Christmas markets)', 'Kasım–Mart (Noel pazarları hariç)'),
    monthly: monthly(1200, 170, 35, 320),
    guide: g(
      'Round up and say the total you want to pay; ~5–10% is normal.',
      'Yuvarlayın ve ödeyeceğiniz tutarı söyleyin; ~%5–10 normaldir.',
      'Carry cash — many bakeries, bars and Imbiss are cash-only.',
      'Nakit taşıyın — birçok fırın, bar ve Imbiss sadece nakit.',
      'Berlin: a single VBB ticket on the S-Bahn beats the airport taxi.',
      'Berlin: S-Bahn’da tek VBB bileti havalimanı taksisini geçer.',
    ),
  },
  US: {
    season: season(25, 'Jan–Mar (off-peak)', 'Ocak–Mart (sezon dışı)'),
    monthly: monthly(3000, 180, 60, 500),
    guide: g(
      'Tipping is expected: 18–20% in restaurants, $1–2 per drink/bag.',
      'Bahşiş beklenir: restoranda %18–20, içecek/valiz başına 1–2 $.',
      'Cards everywhere; tap to ride the subway. Prices exclude sales tax.',
      'Her yerde kart; metroda temassız. Fiyatlara satış vergisi dahil değil.',
      'NYC: the AirTrain + subway is ~$11 vs. $70+ for a yellow cab.',
      'NYC: AirTrain + metro ~11 $; sarı taksi 70+ $.',
    ),
  },
  GB: {
    season: season(25, 'Nov–Mar (except New Year)', 'Kasım–Mart (yılbaşı hariç)'),
    monthly: monthly(2200, 200, 40, 400),
    guide: g(
      '10–12.5% is often added as a service charge; no need to add more.',
      'Çoğu zaman %10–12,5 servis eklenir; üstüne eklemeye gerek yok.',
      'Contactless everywhere; your card caps daily Tube fares automatically.',
      'Her yerde temassız; kart metro ücretini günlük otomatik sınırlar.',
      'London: the Elizabeth line from Heathrow is far cheaper than a black cab.',
      'Londra: Heathrow’dan Elizabeth hattı siyah taksiden çok ucuz.',
    ),
  },
  GR: {
    season: season(35, 'Oct–Apr (outside island summer)', 'Ekim–Nisan (ada yazı dışında)'),
    monthly: monthly(550, 120, 30, 300),
    guide: g(
      'Round up or leave 5–10% at tavernas for good service.',
      'Tavernalarda iyi serviste yuvarlayın ya da %5–10 bırakın.',
      'Cash still handy on islands; cards fine in Athens & resorts.',
      'Adalarda nakit işe yarar; Atina ve tatil yerlerinde kart sorunsuz.',
      'Athens: metro Line 3 to the airport is €9 vs. ~€40 taxi.',
      'Atina: havalimanına metro 3. hat €9; taksi ~€40.',
    ),
  },
  EG: {
    voa: true,
    season: season(30, 'Apr–May & Oct–Nov (mild)', 'Nisan–Mayıs ve Ekim–Kasım (ılıman)'),
    monthly: monthly(350, 60, 25, 200),
    guide: g(
      'Tipping (baksheesh) is woven in: 10% plus small notes for helpers.',
      'Bahşiş (baksheesh) hayatın parçası: %10 artı yardımcılara bozuk.',
      'Cash (Egyptian pound) is king; carry small notes everywhere.',
      'Nakit (Mısır lirası) esastır; her yere küçük banknot taşıyın.',
      'Agree the taxi price before you get in, or use Uber/Careem from the airport.',
      'Takside binmeden fiyat anlaşın ya da havalimanından Uber/Careem.',
    ),
  },
  ME: {
    idCardTR: true,
    season: season(35, 'Oct–May (outside the coast peak)', 'Ekim–Mayıs (kıyı sezonu dışında)'),
    monthly: monthly(500, 100, 25, 260),
    guide: g(
      'Round up or leave ~10% for good service.',
      'İyi serviste yuvarlayın ya da ~%10 bırakın.',
      'Cash (euro) for small places; cards in hotels and bigger restaurants.',
      'Küçük yerlerde nakit (euro); otel ve büyük restoranda kart.',
      'Blue line buses and shared vans along the coast cost a fraction of taxis.',
      'Kıyıdaki mavi otobüsler ve dolmuşlar taksinin çok altında.',
    ),
  },
  RS: {
    idCardTR: true,
    season: season(30, 'Nov–Mar (city season)', 'Kasım–Mart (şehir sezonu)'),
    monthly: monthly(450, 90, 25, 250),
    guide: g(
      'Round up the bill; 10% is generous for great service.',
      'Hesabı yuvarlayın; iyi serviste %10 cömerttir.',
      'Cash (dinar) for cafés & markets; cards common in Belgrade.',
      'Kafe ve pazarda nakit (dinar); Belgrad’da kart yaygın.',
      'Belgrade: the A1 minibus to the centre is cheap; city buses are free.',
      'Belgrad: merkeze A1 minibüsü ucuz; şehir otobüsleri ücretsiz.',
    ),
  },
  KR: {
    season: season(20, 'Nov–Mar (except Lunar New Year)', 'Kasım–Mart (Ay Yeni Yılı hariç)'),
    monthly: monthly(900, 130, 25, 350),
    guide: g(
      'No tipping — it is simply not part of the culture.',
      'Bahşiş yok — kültürün parçası değil.',
      'T-money card for everything; cards accepted almost everywhere.',
      'Her şey için T-money kart; kart neredeyse her yerde geçer.',
      'AREX all-stop train from Incheon is ~₩4,500 vs. a ₩70,000 taxi.',
      'Incheon’dan AREX treni ~₩4.500; taksi ₩70.000.',
    ),
  },
  ID: {
    voa: true,
    season: season(30, 'Oct–Apr shoulder (avoid Jul–Aug)', 'Ekim–Nisan ara sezon (Tem–Ağu hariç)'),
    monthly: monthly(550, 70, 30, 250),
    guide: g(
      'Not required; round up or leave 10% where there is no service charge.',
      'Gerekli değil; servis yoksa yuvarlayın ya da %10 bırakın.',
      'Cash (rupiah) for warungs & scooters; cards in cafés and hotels.',
      'Warung ve scooter’da nakit (rupiah); kafe ve otelde kart.',
      'Grab/Gojek from the airport is metered and far cheaper than touts.',
      'Havalimanından Grab/Gojek sayaçlı ve seyyar şoförlerden çok ucuz.',
    ),
  },
  FR: {
    season: season(30, 'Nov–Mar (except holidays)', 'Kasım–Mart (tatiller hariç)'),
    monthly: monthly(1400, 160, 35, 380),
    guide: g(
      'Service is included (service compris); leave a euro or two if pleased.',
      'Servis dahildir (service compris); memnunsanız bir-iki euro bırakın.',
      'Cards everywhere, often with a €1 minimum; keep a little cash.',
      'Her yerde kart, çoğu zaman €1 alt sınır; biraz nakit bulundurun.',
      'Paris: the RER B or Roissybus beats a ~€55 fixed-price taxi.',
      'Paris: RER B ya da Roissybus ~€55 sabit taksiden ucuz.',
    ),
  },
  PT: {
    season: season(30, 'Nov–Mar (city & south)', 'Kasım–Mart (şehir ve güney)'),
    monthly: monthly(1000, 110, 30, 300),
    guide: g(
      'Round up or leave 5–10% for good service.',
      'İyi serviste yuvarlayın ya da %5–10 bırakın.',
      'Cards and MB WAY widely used; small cash for pastelarias.',
      'Kart ve MB WAY yaygın; pastelaria için az nakit.',
      'Lisbon: the metro red line to the centre is ~€1.80 vs. a taxi.',
      'Lizbon: merkeze metro kırmızı hat ~€1,80; taksiden ucuz.',
    ),
  },
  AE: {
    voa: true,
    season: season(40, 'May–Sep (hot, but hotels crash)', 'Mayıs–Eylül (sıcak ama oteller çok ucuz)'),
    monthly: monthly(1600, 180, 60, 400),
    guide: g(
      'A 10% service charge is often added; extra tipping is optional.',
      'Çoğu zaman %10 servis eklenir; ek bahşiş isteğe bağlı.',
      'Cards everywhere; a Nol card covers the metro and buses.',
      'Her yerde kart; Nol kart metro ve otobüsü kapsar.',
      'Dubai Metro Red Line runs from the airport for a few dirham.',
      'Dubai Metro Kırmızı Hat havalimanından birkaç dirheme.',
    ),
  },
  MX: {
    season: season(25, 'May–Jun & Sep–Oct (green/shoulder)', 'Mayıs–Haziran ve Eylül–Ekim (yeşil/ara sezon)'),
    monthly: monthly(650, 80, 30, 280),
    guide: g(
      'Tipping expected: 10–15% in restaurants, small change elsewhere.',
      'Bahşiş beklenir: restoranda %10–15, başka yerde bozuk.',
      'Cash (peso) for markets & taxis; cards fine in cities.',
      'Pazar ve takside nakit (peso); şehirde kart sorunsuz.',
      'From CDMX airport use the official Metrobús or an app, not street cabs.',
      'Mexico City havalimanında resmi Metrobús ya da uygulama; seyyar taksi değil.',
    ),
  },
  CZ: {
    season: season(30, 'Nov–Mar (outside Christmas markets)', 'Kasım–Mart (Noel pazarları hariç)'),
    monthly: monthly(650, 140, 22, 260),
    guide: g(
      'Round up or leave ~10% in restaurants; hand the tip to the waiter directly.',
      'Restoranda yuvarlayın ya da ~%10 bırakın; bahşişi doğrudan garsona verin.',
      'Cards accepted widely; keep koruna cash for small pubs and trams.',
      'Kart yaygın; küçük birahane ve tramvay için koruna nakit bulundurun.',
      'Bus 119 + metro from the airport is ~40 CZK vs. 700+ by taxi.',
      'Havalimanından 119 otobüs + metro ~40 CZK; taksi 700+ CZK.',
    ),
  },
  VN: {
    voa: true,
    season: season(30, 'Apr–Sep (shoulder in the north)', 'Nisan–Eylül (kuzeyde ara sezon)'),
    monthly: monthly(380, 70, 18, 220),
    guide: g(
      'Not customary; rounding up is appreciated for great service.',
      'Âdet değil; iyi serviste yuvarlamak hoş karşılanır.',
      'Cash (đồng) rules; cards work in hotels and bigger restaurants.',
      'Nakit (đồng) yaygın; otel ve büyük restoranlarda kart geçer.',
      'Airport minibus 86 into central Hanoi costs ~45,000 đồng.',
      'Havalimanından Hanoi merkezine 86 minibüsü ~45.000 đồng.',
    ),
  },
  MA: {
    season: season(25, 'Nov–Feb (mild) & Jun–Aug', 'Kasım–Şubat (ılıman) ve Haziran–Ağustos'),
    monthly: monthly(430, 80, 20, 230),
    guide: g(
      'Tip 5–10 dirham for good service; small change for guides and porters.',
      'İyi serviste 5–10 dirhem bırakın; rehber ve hamallara bozuk para.',
      'Cash (dirham) for souks and taxis; cards only in hotels and malls.',
      'Çarşı ve takside nakit (dirhem); kart sadece otel ve AVM’lerde.',
      'Agree the petit-taxi fare before you get in, or insist on the meter.',
      'Petit-taksiye binmeden ücreti konuşun ya da taksimetre ısrarı yapın.',
    ),
  },
  AL: {
    idCardTR: true,
    season: season(30, 'Oct–May (outside the beach peak)', 'Ekim–Mayıs (plaj sezonu dışında)'),
    monthly: monthly(400, 90, 18, 220),
    guide: g(
      'Not expected; round up the bill for good service.',
      'Beklenmez; iyi serviste hesabı yuvarlayın.',
      'Cash (lek) almost everywhere; euros accepted on the coast.',
      'Neredeyse her yerde nakit (lek); kıyıda euro geçer.',
      'The airport Rinas Express bus to Tirana is ~400 lek; shared taxis cost more.',
      'Havalimanından Tiran’a Rinas Express otobüsü ~400 lek; dolmuş taksi daha pahalı.',
    ),
  },
  NL: {
    season: season(25, 'Oct–Mar (outside tulip & summer peaks)', 'Ekim–Mart (lale ve yaz sezonu dışında)'),
    monthly: monthly(1300, 200, 35, 350),
    guide: g(
      'Service is included; round up or leave ~5–10% for great service.',
      'Servis dahildir; iyi serviste yuvarlayın ya da ~%5–10 bırakın.',
      'Cards (and often only cards) everywhere; some spots refuse cash.',
      'Her yerde kart (çoğu zaman sadece kart); bazı yerler nakit kabul etmez.',
      'The train from Schiphol to Amsterdam Centraal is ~€5 and takes 15 min.',
      'Schiphol’dan Amsterdam Centraal’a tren ~€5 ve 15 dakika.',
    ),
  },
  TR: {
    season: season(30, 'Nov–Mar (outside summer coast peak)', 'Kasım–Mart (yaz kıyı sezonu dışında)'),
    monthly: monthly(500, 110, 20, 240),
    guide: g(
      'Tip ~5–10% in restaurants; round up taxis.',
      'Restoranda ~%5–10 bahşiş; taksiyi yuvarlayın.',
      'Cards very common; keep lira cash for markets, ferries and small eateries.',
      'Kart çok yaygın; pazar, vapur ve küçük lokantalar için lira nakit bulundurun.',
      'From İstanbul (IST) the Havaist bus or M11 metro beats a taxi into town.',
      'İstanbul (IST) havalimanından şehre Havaist otobüsü ya da M11 metro taksiyi geçer.',
    ),
  },
  // --- 25 additional destinations ---
  HU: { guide: g(
    'Not expected; round up or ~10% for good service.', 'Beklenmez; iyi serviste yuvarla ya da ~%10.',
    'Cards widely accepted; keep some forint for markets.', 'Kart yaygın; pazar için biraz forint bulundur.',
    'Airport bus 100E runs straight to the centre, far cheaper than a taxi.', 'Havalimanı 100E otobüsü merkeze gider, taksiden çok ucuz.') },
  AT: { guide: g(
    'Round up the bill; ~5–10% for good service.', 'Hesabı yuvarla; iyi serviste ~%5–10.',
    'Cards everywhere, but some cafés are cash-only.', 'Kart her yerde; bazı kafeler sadece nakit.',
    'The CAT and S-Bahn S7 link Vienna airport to the city cheaply.', 'CAT ve S-Bahn S7 Viyana havalimanını şehre ucuza bağlar.') },
  HR: { voa: false, guide: g(
    'Not required; round up for good service.', 'Gerekmez; iyi serviste yuvarla.',
    'Cards common; carry euro cash for small coastal spots.', 'Kart yaygın; küçük kıyı yerleri için euro nakit taşı.',
    'From Dubrovnik airport the shuttle bus is cheapest to the old town.', 'Dubrovnik havalimanından eski şehre en ucuzu shuttle otobüs.') },
  CH: { guide: g(
    'Not expected; service is included.', 'Beklenmez; servis dâhildir.',
    'Cards accepted everywhere.', 'Kart her yerde geçerli.',
    'Swiss trains from the airport are frequent; a day pass can pay off.', 'Havalimanından İsviçre trenleri sık; günlük kart kârlı olabilir.') },
  PL: { guide: g(
    'Round up or ~10% for good service.', 'Yuvarla ya da iyi serviste ~%10.',
    'Cards widely accepted; keep złoty for kiosks.', 'Kart yaygın; büfeler için złoty bulundur.',
    'Krakow airport train reaches the centre in ~20 min, cheaply.', 'Krakov havalimanı treni merkeze ~20 dk’da ucuza ulaşır.') },
  BA: { idCardTR: false, guide: g(
    'Not expected; round up the bill.', 'Beklenmez; hesabı yuvarla.',
    'Cash (convertible mark) rules; cards only in cities.', 'Nakit (konvertibl mark) yaygın; kart sadece şehirde.',
    'Sarajevo airport is close; a short taxi or bus reaches the centre.', 'Saraybosna havalimanı yakın; kısa taksi ya da otobüs merkeze ulaşır.') },
  RU: { guide: g(
    'Not expected; round up for good service.', 'Beklenmez; iyi serviste yuvarla.',
    'Carry cash; many foreign cards do not work.', 'Nakit taşı; birçok yabancı kart çalışmaz.',
    'The Aeroexpress train links Moscow airports to the centre cheaply.', 'Aeroexpress treni Moskova havalimanlarını merkeze ucuza bağlar.') },
  SE: { guide: g(
    'Not expected; service is included.', 'Beklenmez; servis dâhildir.',
    'Almost cashless — cards and phones work everywhere.', 'Neredeyse nakitsiz — kart ve telefon her yerde.',
    'The Arlanda Express is fast; the Flygbussarna coach is cheaper.', 'Arlanda Express hızlı; Flygbussarna otobüsü daha ucuz.') },
  AZ: { voa: true, guide: g(
    'Not expected; round up for good service.', 'Beklenmez; iyi serviste yuvarla.',
    'Cards fine in Baku; carry manat elsewhere.', 'Bakü’de kart sorunsuz; dışında manat taşı.',
    'The H1 airport bus to Baku is very cheap; buy an BakıKart.', 'Havalimanından Bakü’ye H1 otobüsü çok ucuz; BakıKart al.') },
  QA: { guide: g(
    'Not expected; often a service charge is added.', 'Beklenmez; genelde servis ücreti eklenir.',
    'Cards widely accepted.', 'Kart yaygın kabul edilir.',
    'The Doha Metro reaches the airport and is cheap and modern.', 'Doha Metrosu havalimanına ulaşır, ucuz ve modern.') },
  MY: { voa: false, guide: g(
    'Not expected; round up for good service.', 'Beklenmez; iyi serviste yuvarla.',
    'Cards common in cities; carry ringgit for hawker stalls.', 'Şehirde kart yaygın; sokak tezgâhları için ringgit taşı.',
    'The KLIA Ekspres is fast; the airport bus is cheapest.', 'KLIA Ekspres hızlı; havalimanı otobüsü en ucuz.') },
  SG: { guide: g(
    'Not expected; service charge is included.', 'Beklenmez; servis ücreti dâhildir.',
    'Card and contactless accepted everywhere.', 'Kart ve temassız her yerde geçerli.',
    'The MRT from Changi to the city is cheap, clean and fast.', 'Changi’den şehre MRT ucuz, temiz ve hızlı.') },
  IN: { voa: true, guide: g(
    'Round up or ~10% in restaurants.', 'Yuvarla ya da restoranda ~%10.',
    'Carry rupee cash; UPI is local, cards hit-or-miss.', 'Rupi nakit taşı; UPI yerel, kart bazen çalışmaz.',
    'Use the Delhi Metro airport line; prepaid taxis avoid haggling.', 'Delhi Metrosu havalimanı hattını kullan; ön ödemeli taksi pazarlığı önler.') },
  MV: { guide: g(
    'Not expected; resorts add service charge.', 'Beklenmez; resortlar servis ücreti ekler.',
    'Cards fine at resorts; carry cash on local islands.', 'Resortlarda kart sorunsuz; yerel adalarda nakit taşı.',
    'Public ferries or speedboats link Malé to local islands cheaply.', 'Kamu feribotları veya sürat tekneleri Malé’yi yerel adalara ucuza bağlar.') },
  LK: { voa: true, guide: g(
    'Round up or ~10% for good service.', 'Yuvarla ya da iyi serviste ~%10.',
    'Carry rupee cash; cards work in cities and hotels.', 'Rupi nakit taşı; kart şehir ve otellerde çalışır.',
    'The airport is near Negombo; trains onward are scenic and cheap.', 'Havalimanı Negombo’ya yakın; sonraki trenler manzaralı ve ucuz.') },
  UZ: { guide: g(
    'Not expected; round up for good service.', 'Beklenmez; iyi serviste yuvarla.',
    'Carry som cash; cards work in bigger cities.', 'Som nakit taşı; kart büyük şehirlerde çalışır.',
    'High-speed Afrosiyob trains link Tashkent, Samarkand and Bukhara.', 'Hızlı Afrosiyob trenleri Taşkent, Semerkant ve Buhara’yı bağlar.') },
  JO: { voa: true, guide: g(
    'Round up or ~10% for good service.', 'Yuvarla ya da iyi serviste ~%10.',
    'Cards in cities; carry dinar for taxis and Petra area.', 'Şehirde kart; taksi ve Petra için dinar taşı.',
    'Buy the Jordan Pass before you fly — it waives the visa fee.', 'Uçmadan önce Jordan Pass al — vize ücretini kaldırır.') },
  KZ: { guide: g(
    'Not expected; round up for good service.', 'Beklenmez; iyi serviste yuvarla.',
    'Cards common in Almaty; carry tenge elsewhere.', 'Almatı’da kart yaygın; dışında tenge taşı.',
    'Almaty airport is close; buses and Yandex taxis are cheap.', 'Almatı havalimanı yakın; otobüs ve Yandex taksi ucuz.') },
  TN: { guide: g(
    'Round up the bill for good service.', 'İyi serviste hesabı yuvarla.',
    'Carry dinar cash; cards only in hotels and malls.', 'Dinar nakit taşı; kart sadece otel ve AVM’de.',
    'Agree the taxi fare or ask for the meter from Tunis airport.', 'Tunus havalimanından taksi ücretini önceden anlaş ya da taksimetre iste.') },
  KE: { voa: true, guide: g(
    'Round up or ~10% in restaurants.', 'Yuvarla ya da restoranda ~%10.',
    'M-Pesa is king; carry shilling cash, cards in cities.', 'M-Pesa yaygın; şilin nakit taşı, şehirde kart.',
    'Arrange airport pickup in advance; avoid unofficial taxis at night.', 'Havalimanı transferini önceden ayarla; geceleri korsan taksiden kaçın.') },
  TZ: { voa: true, guide: g(
    'Round up for good service.', 'İyi serviste yuvarla.',
    'Carry shilling (or USD) cash; cards rare outside hotels.', 'Şilin (ya da USD) nakit taşı; otel dışında kart nadir.',
    'From Zanzibar airport agree the taxi fare before you set off.', 'Zanzibar havalimanından yola çıkmadan taksi ücretini anlaş.') },
  BR: { guide: g(
    'Service (~10%) is usually added to the bill.', 'Servis (~%10) genelde hesaba eklenir.',
    'Cards widely accepted; carry some real for small spots.', 'Kart yaygın; küçük yerler için biraz real taşı.',
    'Use official airport taxis or apps; avoid flashing valuables.', 'Resmi havalimanı taksisi ya da uygulama kullan; değerli eşya gösterme.') },
  AR: { guide: g(
    'Round up or ~10% for good service.', 'Yuvarla ya da iyi serviste ~%10.',
    'Carry cash; exchange rates reward USD — ask locals about it.', 'Nakit taşı; kur USD’yi ödüllendirir — yerlilere sor.',
    'From Ezeiza airport use official taxis or a booked transfer.', 'Ezeiza havalimanından resmi taksi ya da rezerve transfer kullan.') },
  CA: { guide: g(
    '~15% is expected in restaurants.', 'Restoranda ~%15 beklenir.',
    'Cards and contactless accepted everywhere.', 'Kart ve temassız her yerde geçerli.',
    'The UP Express links Toronto Pearson to downtown in ~25 min.', 'UP Express, Toronto Pearson’ı merkeze ~25 dk’da bağlar.') },
  CU: { voa: true, guide: g(
    'Round up or ~10% for good service.', 'Yuvarla ya da iyi serviste ~%10.',
    'Bring cash (euro/USD); most foreign cards do not work.', 'Nakit (euro/USD) getir; çoğu yabancı kart çalışmaz.',
    'Agree the taxi fare from Havana airport before getting in.', 'Havana havalimanından binmeden taksi ücretini anlaş.') },
};
