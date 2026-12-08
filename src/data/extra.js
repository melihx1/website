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
};
