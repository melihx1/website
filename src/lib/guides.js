// Guide/blog articles. Shared by the in-app BlogView and the build-time static
// pre-render (/blog/ and /blog/<slug>/), so there is one bilingual source.
// Each block is { h } (heading), { p } (paragraph) or { list: [..] } (bullets).

export const GUIDES = [
  {
    slug: 'budget-trip-planning-2026',
    date: '2026-01-15',
    title: { en: 'How to Plan a Budget Trip in 2026', tr: 'Bütçe Dostu Tatil Nasıl Planlanır (2026)' },
    desc: {
      en: 'A simple, step-by-step way to turn a fixed budget into a realistic trip — flights, visa, insurance and daily spending.',
      tr: 'Sabit bir bütçeyi gerçekçi bir tatile çevirmenin basit, adım adım yolu — uçak, vize, sigorta ve günlük harcama.',
    },
    blocks: [
      { p: { en: 'The hardest part of planning a trip is not choosing where to go — it is knowing whether your money actually stretches that far. The trick is to separate fixed costs from daily costs.', tr: 'Tatil planlamanın en zor kısmı nereye gideceğini seçmek değil, paranın gerçekten yetip yetmeyeceğini bilmektir. İşin sırrı sabit masrafları günlük masraflardan ayırmaktır.' } },
      { h: { en: 'Step 1: Subtract the fixed costs first', tr: '1. Adım: Önce sabit masrafları düş' } },
      { p: { en: 'Round-trip flights, visa fees, the Türkiye exit fee and travel insurance are paid once, no matter how long you stay. Subtract them from your budget before anything else.', tr: 'Gidiş-dönüş uçak, vize ücreti, yurt dışı çıkış harcı ve seyahat sigortası, ne kadar kalırsan kal bir kez ödenir. Her şeyden önce bunları bütçeden düş.' } },
      { h: { en: 'Step 2: Divide the rest by your daily cost', tr: '2. Adım: Kalanı günlük masrafa böl' } },
      { p: { en: 'Whatever is left is your spending money. Divide it by a realistic daily cost — backpacker, comfort or VIP — and you have the number of days you can actually stay.', tr: 'Kalan para harcanabilir paradır. Bunu gerçekçi bir günlük masrafa (ekonomik, konfor veya VIP) böldüğünde gerçekte kaç gün kalabileceğini bulursun.' } },
      { h: { en: 'Step 3: Add a buffer', tr: '3. Adım: Bir tampon ekle' } },
      { list: {
        en: ['Keep 10–15% aside for surprises (a missed bus, a pricey tour, a medical copay).', 'Travel in the shoulder season — it is often 20–35% cheaper.', 'Share rooms and transfers; per-person costs drop fast in a group.'],
        tr: ['Sürprizler için %10–15 kenara ayır (kaçan otobüs, pahalı tur, sağlık katkısı).', 'Ara sezonda git — çoğu zaman %20–35 daha ucuz.', 'Oda ve transferleri paylaş; grupta kişi başı masraf hızla düşer.'],
      } },
      { p: { en: 'Our calculator does all of this automatically — pick a destination and budget to see your trip length instantly.', tr: 'Hesaplayıcımız tüm bunları otomatik yapar — bir ülke ve bütçe seç, tatil süreni anında gör.' } },
    ],
  },
  {
    slug: 'cheapest-countries-from-turkiye',
    date: '2026-01-20',
    title: { en: 'Cheapest Countries to Travel from Türkiye', tr: 'Türkiye’den En Ucuz Gidilecek Ülkeler' },
    desc: {
      en: 'Where your lira stretches furthest in 2026 — short flights, low daily costs and easy entry.',
      tr: '2026’da lirandan en çok verim alacağın yerler — kısa uçuş, düşük günlük masraf ve kolay giriş.',
    },
    blocks: [
      { p: { en: 'If you are leaving from Türkiye, some destinations give you far more days per lira than others. The winners combine a cheap flight, low daily costs and visa-free or ID-card entry.', tr: 'Türkiye’den çıkıyorsan bazı ülkeler lira başına çok daha fazla gün verir. Kazananlar ucuz uçak, düşük günlük masraf ve vizesiz/kimlikle girişi birleştirir.' } },
      { h: { en: 'Top value picks', tr: 'En iyi değer seçimleri' } },
      { list: {
        en: ['Georgia — visa-free, a short flight, and some of the lowest daily costs around.', 'Bulgaria — ID-card entry for Turkish citizens and cheap Black Sea coast.', 'Albania & Montenegro — easy entry, low prices, beautiful coastlines.', 'Serbia — visa-free, central, and budget-friendly.'],
        tr: ['Gürcistan — vizesiz, kısa uçuş ve bölgenin en düşük günlük masrafları.', 'Bulgaristan — Türk vatandaşlarına kimlikle giriş ve ucuz Karadeniz kıyısı.', 'Arnavutluk & Karadağ — kolay giriş, düşük fiyat, güzel kıyılar.', 'Sırbistan — vizesiz, merkezi ve bütçe dostu.'],
      } },
      { p: { en: 'Farther afield, Southeast Asia (Thailand, Vietnam) has very low daily costs, but the long flight eats into a short budget — they pay off on longer trips.', tr: 'Daha uzakta Güneydoğu Asya (Tayland, Vietnam) çok düşük günlük masrafa sahip ama uzun uçuş kısa bütçeyi yer — uzun gezilerde kârlı olur.' } },
      { p: { en: 'Use the "Discover by budget" tab to rank every destination for your exact budget and travel style.', tr: 'Her ülkeyi kendi bütçen ve tarzın için sıralamak üzere “Bütçene göre keşfet” sekmesini kullan.' } },
    ],
  },
  {
    slug: 'visa-free-turkish-passport',
    date: '2026-01-25',
    title: { en: 'Easy-Entry Countries for Turkish Passport Holders', tr: 'Türk Pasaportuyla Kolay Girilen Ülkeler' },
    desc: {
      en: 'Visa-free, ID-card and e-visa destinations that are quick to enter on a Turkish passport.',
      tr: 'Türk pasaportuyla hızlı girilen vizesiz, kimlikle ve e-vize ülkeleri.',
    },
    blocks: [
      { p: { en: 'Visa logistics can make or break a quick getaway. Several popular destinations need no visa in advance for Turkish citizens — and a few accept a national ID card.', tr: 'Vize işlemleri kısa bir kaçamağı yapar ya da bozar. Birçok popüler ülke Türk vatandaşlarından önceden vize istemez — birkaçı kimlik kartını bile kabul eder.' } },
      { h: { en: 'No visa needed in advance', tr: 'Önceden vize gerekmez' } },
      { list: {
        en: ['Georgia, Serbia, Albania, Montenegro — visa-free for tourism.', 'Bulgaria — Turkish citizens may enter with a national ID card.', 'Thailand, Indonesia, Malaysia — visa-free or visa-on-arrival for short stays.'],
        tr: ['Gürcistan, Sırbistan, Arnavutluk, Karadağ — turizm için vizesiz.', 'Bulgaristan — Türk vatandaşları kimlik kartıyla girebilir.', 'Tayland, Endonezya, Malezya — kısa kalışlarda vizesiz ya da kapıda vize.'],
      } },
      { p: { en: 'For Schengen countries (Italy, Spain, Greece, France…) Turkish citizens still need a visa arranged in advance — budget time and the fee into your plan.', tr: 'Schengen ülkeleri (İtalya, İspanya, Yunanistan, Fransa…) için Türk vatandaşları hâlâ önceden vize almalı — süreyi ve ücreti planına kat.' } },
      { p: { en: 'Open any destination’s visa page for the current rules, fees and allowed stay. Always confirm with the official source before booking.', tr: 'Güncel kural, ücret ve kalış süresi için herhangi bir ülkenin vize sayfasını aç. Rezervasyondan önce resmi kaynaktan mutlaka teyit et.' } },
    ],
  },
  {
    slug: 'best-time-to-travel',
    date: '2026-02-01',
    title: { en: 'Best Time to Travel: A Season Guide', tr: 'En İyi Seyahat Zamanı: Sezon Rehberi' },
    desc: {
      en: 'How to pick the month that balances good weather, fewer crowds and lower prices.',
      tr: 'İyi hava, az kalabalık ve düşük fiyatı dengeleyen ayı nasıl seçersin.',
    },
    blocks: [
      { p: { en: 'The month you travel changes both the experience and the price. The sweet spot is usually the shoulder season — just before or after the peak.', tr: 'Seyahat ettiğin ay hem deneyimi hem fiyatı değiştirir. İdeal nokta genelde ara sezondur — zirvenin hemen öncesi veya sonrası.' } },
      { h: { en: 'The shoulder-season rule', tr: 'Ara sezon kuralı' } },
      { p: { en: 'In most of Europe, late spring (May–June) and early autumn (September–October) bring warm weather, thinner crowds and prices 20–35% below the summer peak.', tr: 'Avrupa’nın çoğunda geç ilkbahar (Mayıs–Haziran) ve erken sonbahar (Eylül–Ekim) sıcak hava, daha az kalabalık ve yazın zirvesinden %20–35 düşük fiyat getirir.' } },
      { h: { en: 'Watch the extremes', tr: 'Uçlara dikkat' } },
      { list: {
        en: ['Dubai, Egypt: avoid high summer — go November–March.', 'Southeast Asia: the dry season is comfiest; the green season is cheapest.', 'Japan: spring (cherry blossom) and autumn (foliage) are peak-beautiful.'],
        tr: ['Dubai, Mısır: yaz ortasından kaçın — Kasım–Mart ideal.', 'Güneydoğu Asya: kuru sezon en konforlu; yeşil sezon en ucuz.', 'Japonya: ilkbahar (sakura) ve sonbahar (yapraklar) en güzel dönem.'],
      } },
      { p: { en: 'Every destination page shows a 12-month “best time to visit” strip — check it before you lock in dates.', tr: 'Her ülke sayfasında 12 aylık “ne zaman gitmeli” şeridi var — tarihleri kesinleştirmeden önce bak.' } },
    ],
  },
  {
    slug: 'winter-sun-escapes-from-turkiye',
    date: '2026-12-09',
    title: { en: 'Winter Sun Escapes from Türkiye on a Budget', tr: 'Türkiye’den Bütçeyle Kış Güneşi Kaçamakları' },
    desc: {
      en: 'Where to chase warm weather in December–February without wrecking your budget — short flights, easy entry and low daily costs.',
      tr: 'Aralık–Şubat arası bütçeni bozmadan sıcak hava aramak için en iyi yerler — kısa uçuş, kolay giriş ve düşük günlük masraf.',
    },
    blocks: [
      { p: { en: 'When Türkiye turns grey in December, a week of sun is the best value escape you can buy — if you pick a destination where winter is actually high season and prices stay sane.', tr: 'Aralıkta Türkiye griye dönünce bir haftalık güneş alabileceğin en kârlı kaçamaktır — tabii kışın gerçekten sezon olan ve fiyatların makul kaldığı bir yer seçersen.' } },
      { h: { en: 'Best-value winter sun picks', tr: 'En iyi değerli kış güneşi seçimleri' } },
      { list: {
        en: ['Dubai (UAE) — reliably warm, visa-free, and December is its most comfortable month.', 'Egypt — the Red Sea coast is warm, cheap and short-haul from Türkiye.', 'Thailand — the dry season peaks now; low daily costs reward a longer stay.'],
        tr: ['Dubai (BAE) — kesin sıcak, vizesiz ve Aralık en konforlu ayı.', 'Mısır — Kızıldeniz kıyısı sıcak, ucuz ve Türkiye’ye yakın.', 'Tayland — kuru sezon şimdi zirvede; düşük günlük masraf uzun kalışı ödüllendirir.'],
      } },
      { h: { en: 'Run the numbers before you book', tr: 'Rezervasyondan önce hesabı yap' } },
      { p: { en: 'Winter flights to sun destinations swing a lot in price, so the flight is usually your biggest variable. Subtract it first, then see how many days your budget buys on the ground.', tr: 'Güneş ülkelerine kış uçuşları fiyatça çok oynar, yani uçak genelde en büyük değişkenindir. Önce onu düş, sonra bütçenin sahada kaç gün aldığını gör.' } },
      { links: {
        en: [
          { href: '/go/united-arab-emirates/', text: 'Dubai trip budget calculator' },
          { href: '/go/egypt/', text: 'Egypt trip budget calculator' },
          { href: '/go/thailand/', text: 'Thailand trip budget calculator' },
          { href: '/blog/best-time-to-travel/', text: 'Best time to travel: a season guide' },
        ],
        tr: [
          { href: '/go/united-arab-emirates/', text: 'Dubai tatil bütçesi hesaplama' },
          { href: '/go/egypt/', text: 'Mısır tatil bütçesi hesaplama' },
          { href: '/go/thailand/', text: 'Tayland tatil bütçesi hesaplama' },
          { href: '/blog/best-time-to-travel/', text: 'En iyi seyahat zamanı: sezon rehberi' },
        ],
      } },
    ],
  },
  {
    slug: 'new-year-trip-on-a-budget-2027',
    date: '2026-12-09',
    title: { en: 'Where to Spend New Year 2027 on a Budget', tr: '2027 Yılbaşını Bütçeyle Nerede Geçirmeli' },
    desc: {
      en: 'Festive New Year destinations that stay affordable from Türkiye — plus how to dodge the holiday price spike.',
      tr: 'Türkiye’den uygun kalan şenlikli yılbaşı rotaları — ve tatil zammından nasıl kaçılır.',
    },
    blocks: [
      { p: { en: 'New Year is the single priciest week to travel, but a few destinations give you fireworks, atmosphere and a bill you can actually afford — if you book the flight early and keep the daily spend in check.', tr: 'Yılbaşı seyahat için en pahalı haftadır ama birkaç rota sana havai fişek, atmosfer ve gerçekten karşılayabileceğin bir hesap verir — tabii uçağı erken alıp günlük harcamayı kontrol edersen.' } },
      { h: { en: 'Affordable New Year atmospheres', tr: 'Uygun yılbaşı atmosferleri' } },
      { list: {
        en: ['Georgia (Tbilisi) — visa-free, lively, and one of the cheapest city breaks around.', 'Serbia (Belgrade) — famous for New Year street concerts and low prices.', 'Czechia (Prague) — a fairytale old town; go a few days before the 31st to save.'],
        tr: ['Gürcistan (Tiflis) — vizesiz, canlı ve en ucuz şehir kaçamaklarından.', 'Sırbistan (Belgrad) — yılbaşı sokak konserleriyle ünlü ve ucuz.', 'Çekya (Prag) — masal gibi bir eski şehir; tasarruf için 31’den birkaç gün önce git.'],
      } },
      { h: { en: 'How to dodge the holiday spike', tr: 'Tatil zammından nasıl kaçılır' } },
      { p: { en: 'Fly out a day or two before the crowd and come back after the 2nd — mid-holiday dates cost far less. Keep 10–15% of your budget as a buffer for pricey New Year’s Eve dinners and surge-priced taxis.', tr: 'Kalabalıktan bir iki gün önce çık, 2’sinden sonra dön — tatil ortası tarihleri çok daha ucuz. Pahalı yılbaşı yemekleri ve zamlı taksiler için bütçenin %10–15’ini tampon tut.' } },
      { links: {
        en: [
          { href: '/go/georgia/', text: 'Georgia trip budget calculator' },
          { href: '/go/serbia/', text: 'Serbia trip budget calculator' },
          { href: '/go/czechia/', text: 'Czechia trip budget calculator' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Cheapest countries to travel from Türkiye' },
        ],
        tr: [
          { href: '/go/georgia/', text: 'Gürcistan tatil bütçesi hesaplama' },
          { href: '/go/serbia/', text: 'Sırbistan tatil bütçesi hesaplama' },
          { href: '/go/czechia/', text: 'Çekya tatil bütçesi hesaplama' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Türkiye’den en ucuz gidilecek ülkeler' },
        ],
      } },
    ],
  },
];

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug);
export const findGuide = (slug) => GUIDES.find((g) => g.slug === slug);
