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
      en: 'Where to chase warm weather in December–February without wrecking your budget — what to see, what to eat and roughly what a day costs in Dubai, Egypt and Thailand.',
      tr: 'Aralık–Şubat arası bütçeni bozmadan sıcak hava aramak için en iyi yerler — Dubai, Mısır ve Tayland’da ne gezilir, ne yenir ve günlük masraf kabaca ne kadar.',
    },
    blocks: [
      { p: { en: 'When Türkiye turns grey in December, a week of sun is one of the best-value escapes you can buy — if you pick a destination where winter is actually high season and daily costs stay reasonable. Below are three favourites, with what to do, what to eat and roughly what a day costs so you can plan the trip, not just dream about it.', tr: 'Aralıkta Türkiye griye dönünce bir haftalık güneş alabileceğin en kârlı kaçamaklardan biridir — tabii kışın gerçekten sezon olan ve günlük masrafın makul kaldığı bir yer seçersen. Aşağıda üç favori yer var; ne yapılır, ne yenir ve günlük masraf kabaca ne kadar, böylece sadece hayalini kurmak yerine planını yaparsın.' } },

      { h: { en: 'Dubai (UAE) — guaranteed sun, visa-free', tr: 'Dubai (BAE) — garantili güneş, vizesiz' } },
      { p: { en: 'December is Dubai’s most comfortable month: 24–27°C, warm sea and no rain. It has a reputation for being expensive, but you only overspend if you let it — the metro is cheap, the beaches are free, and a huge share of the best food is street-priced.', tr: 'Aralık Dubai’nin en konforlu ayı: 24–27°C, ılık deniz ve yağmursuz. Pahalı diye bilinir ama ancak izin verirsen fazla harcarsın — metro ucuz, plajlar ücretsiz ve en iyi yemeklerin büyük kısmı sokak fiyatına.' } },
      { p: { en: 'What to see: walk the old Al Fahidi district and take a 1 AED abra (water taxi) across the creek to the gold and spice souks; go up to the (free) observation spots around the Dubai Fountain in the evening; spend a day on JBR or Kite Beach. What to eat: a shawarma and fresh juice for a few dollars, a thali in Karama, or Emirati machboos (spiced rice with meat). A comfortable day runs roughly $45–70 per person excluding the hotel; backpacker-style with hostels and street food can be far less.', tr: 'Ne gezilir: eski Al Fahidi mahallesinde yürü ve 1 AED’lik abra (su taksisi) ile dereyi geçip altın ve baharat çarşılarına git; akşam Dubai Fıskiyesi çevresindeki (ücretsiz) seyir noktalarına çık; bir gününü JBR veya Kite Beach’te geçir. Ne yenir: birkaç dolara şavarma ve taze meyve suyu, Karama’da thali ya da Emirati machboos (etli baharatlı pilav). Konforlu bir gün otel hariç kişi başı kabaca 45–70$; hostel ve sokak yemeğiyle ekonomik tarzda çok daha az.' } },

      { h: { en: 'Egypt — Red Sea warmth, very cheap', tr: 'Mısır — Kızıldeniz sıcaklığı, çok ucuz' } },
      { p: { en: 'The Red Sea coast (Hurghada, Marsa Alam) stays warm and sunny through winter, and it is one of the cheapest warm-water destinations within a short flight of Türkiye. Snorkelling and diving here are world-class and cost a fraction of European prices.', tr: 'Kızıldeniz kıyısı (Hurghada, Marsa Alam) kış boyunca sıcak ve güneşli kalır ve Türkiye’ye kısa uçuş mesafesindeki en ucuz sıcak-su rotalarından biridir. Şnorkel ve dalış burada dünya çapında ve Avrupa fiyatlarının çok altında.' } },
      { p: { en: 'What to see: a snorkelling boat day over the reefs, a desert quad or stargazing night, and — if you have 2–3 spare days — an overnight trip to Luxor for the temples and the Valley of the Kings. What to eat: koshari (rice, pasta, lentils and crispy onion) for about a dollar, ful and taameya (Egyptian falafel) for breakfast, and fresh grilled fish on the coast. On-ground costs are low: a simple day can be $20–35 per person, so here the flight is almost your whole budget — the longer you stay, the cheaper each day feels.', tr: 'Ne gezilir: resifler üzerinde şnorkel tekne turu, çölde ATV veya yıldız gözlem gecesi ve — 2–3 boş günün varsa — tapınaklar ve Krallar Vadisi için Luksor’a gecelik bir kaçamak. Ne yenir: yaklaşık bir dolara koshari (pirinç, makarna, mercimek ve kızarmış soğan), kahvaltıda ful ve taameya (Mısır usulü falafel) ve kıyıda taze ızgara balık. Sahadaki masraf düşük: sade bir gün kişi başı 20–35$, yani burada uçak neredeyse tüm bütçen — ne kadar uzun kalırsan günlük o kadar ucuzlar.' } },

      { h: { en: 'Thailand — peak dry season right now', tr: 'Tayland — şu an kuru sezonun zirvesi' } },
      { p: { en: 'December–February is Thailand’s dry season: sunny, less humid and perfect for the islands. The flight from Türkiye is long and is your biggest cost, so Thailand pays off on a two-week-plus trip, where ultra-low daily costs more than make up for the ticket.', tr: 'Aralık–Şubat Tayland’ın kuru sezonu: güneşli, daha az nemli ve adalar için mükemmel. Türkiye’den uçuş uzun ve en büyük masrafın, bu yüzden Tayland iki haftadan uzun gezilerde kârlı — çok düşük günlük masraf bilet parasını fazlasıyla çıkarır.' } },
      { p: { en: 'What to see: temples and street-food markets in Bangkok, the old city and night bazaars of Chiang Mai, and island time on Krabi or Koh Lanta. What to eat: pad thai and mango sticky rice from a street cart, a steaming bowl of boat noodles, green curry, and fresh fruit shakes — most street meals are $1.5–3. A relaxed day outside the flight is often $25–40 per person including a guesthouse.', tr: 'Ne gezilir: Bangkok’ta tapınaklar ve sokak-yemeği pazarları, Chiang Mai’nin eski şehri ve gece bazarları, Krabi veya Koh Lanta’da ada keyfi. Ne yenir: sokak tezgâhından pad thai ve mango sticky rice, buğusu tüten bir kâse tekne eriştesi, yeşil köri ve taze meyve shake’leri — çoğu sokak yemeği 1,5–3$. Uçak hariç rahat bir gün genelde misafirhane dâhil kişi başı 25–40$.' } },

      { h: { en: 'Run the numbers before you book', tr: 'Rezervasyondan önce hesabı yap' } },
      { p: { en: 'Winter flights to sun destinations swing a lot in price, so the flight is usually your biggest variable. Subtract it first, then see how many days your budget actually buys on the ground — that one number decides whether a nearer, pricier-per-day spot or a far, cheap-per-day one wins for your budget.', tr: 'Güneş ülkelerine kış uçuşları fiyatça çok oynar, yani uçak genelde en büyük değişkenindir. Önce onu düş, sonra bütçenin sahada gerçekte kaç gün aldığını gör — o tek sayı, yakın ve günlüğü pahalı bir yerin mi yoksa uzak ve günlüğü ucuz bir yerin mi senin bütçene uyduğunu belirler.' } },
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
      en: 'Festive, affordable New Year cities from Türkiye — what to do on the night, what to eat and what a day costs in Tbilisi, Belgrade and Prague.',
      tr: 'Türkiye’den uygun ve şenlikli yılbaşı şehirleri — Tiflis, Belgrad ve Prag’da o gece ne yapılır, ne yenir ve günlük masraf ne kadar.',
    },
    blocks: [
      { p: { en: 'New Year is the single priciest week to travel, but a few cities give you fireworks, atmosphere and a bill you can actually afford — if you book the flight early and keep the daily spend in check. Here are three that punch above their price, with what to do on the night, what to eat and a rough daily cost.', tr: 'Yılbaşı seyahat için en pahalı haftadır ama birkaç şehir sana havai fişek, atmosfer ve gerçekten karşılayabileceğin bir hesap verir — tabii uçağı erken alıp günlük harcamayı kontrol edersen. İşte fiyatının üstünde iş çıkaran üç şehir; o gece ne yapılır, ne yenir ve günlük masraf kabaca ne kadar.' } },

      { h: { en: 'Tbilisi, Georgia — visa-free and lively', tr: 'Tiflis, Gürcistan — vizesiz ve canlı' } },
      { p: { en: 'Visa-free, a short flight and famously cheap, Tbilisi is one of the easiest New Year trips from Türkiye. The old town fills with lights, and locals celebrate loud and warm.', tr: 'Vizesiz, kısa uçuş ve ünlü ucuzluğuyla Tiflis, Türkiye’den en kolay yılbaşı kaçamaklarından. Eski şehir ışıklarla dolar, yerliler sıcak ve coşkulu kutlar.' } },
      { p: { en: 'What to do: watch the midnight fireworks from the bridge by Rike Park or up at Narikala fortress (take the cable car), then wander the wine bars of the old town. What to eat: khinkali (soup dumplings), khachapuri (cheese bread), grilled meats and local wine — a feast costs very little. Day cost: roughly $25–40 per person, one of the cheapest city breaks in the region.', tr: 'Ne yapılır: gece yarısı havai fişeklerini Rike Park yanındaki köprüden veya Narikala kalesinden (teleferikle çık) izle, sonra eski şehrin şarap evlerinde dolaş. Ne yenir: hinkali (çorbalı mantı), haçapuri (peynirli ekmek), ızgara etler ve yerel şarap — ziyafet çok az tutar. Günlük masraf: kişi başı kabaca 25–40$, bölgenin en ucuz şehir kaçamaklarından.' } },

      { h: { en: 'Belgrade, Serbia — Europe’s street party', tr: 'Belgrad, Sırbistan — Avrupa’nın sokak partisi' } },
      { p: { en: 'Belgrade is famous for its free open-air New Year concerts in the city squares and a riverside nightlife scene that is cheap by European standards. Visa-free and central, it is an easy short-haul.', tr: 'Belgrad, meydanlardaki ücretsiz açık hava yılbaşı konserleri ve Avrupa standartlarına göre ucuz nehir kenarı gece hayatıyla ünlü. Vizesiz ve merkezi, kolay bir kısa uçuş.' } },
      { p: { en: 'What to do: join the main-square concert at midnight, then hop between the riverboat clubs (splavovi) on the Sava. By day, walk Kalemegdan fortress and the Skadarlija bohemian quarter. What to eat: ćevapi (grilled minced meat) with somun bread, burek for breakfast, and strong coffee. Day cost: around $30–45 per person.', tr: 'Ne yapılır: gece yarısı ana meydandaki konsere katıl, sonra Sava üzerindeki nehir-tekne kulüpleri (splavovi) arasında gez. Gündüz Kalemegdan kalesini ve Skadarlija bohem mahallesini yürü. Ne yenir: somun ekmeğiyle ćevapi (ızgara kıyma), kahvaltıda burek ve sert kahve. Günlük masraf: kişi başı 30–45$ civarı.' } },

      { h: { en: 'Prague, Czechia — fairytale old town', tr: 'Prag, Çekya — masal gibi eski şehir' } },
      { p: { en: 'Prague looks its most magical in winter, with the old town square lit up and fireworks over the Vltava. It is pricier than the Balkans but still well under Western-Europe cost, especially if you avoid the 31st itself for arrival.', tr: 'Prag kışın en büyülü halini alır; eski şehir meydanı ışıl ışıl ve Vltava üzerinde havai fişekler. Balkanlardan pahalı ama yine de Batı Avrupa’nın epey altında, özellikle varış için 31’in kendisinden kaçınırsan.' } },
      { p: { en: 'What to do: cross Charles Bridge at dawn before the crowds, see the Astronomical Clock, and catch the fireworks on 1 January (Prague’s official display is on New Year’s Day, not the night). What to eat: svíčková (beef in cream sauce), goulash in a bread bowl, trdelník from a street stall and a famously cheap Czech beer. Day cost: roughly $45–65 per person.', tr: 'Ne yapılır: kalabalıktan önce şafakta Karlov Köprüsü’nü geç, Astronomik Saat’i gör ve havai fişekleri 1 Ocak’ta yakala (Prag’ın resmi gösterisi gece değil yılın ilk günü). Ne yenir: svíčková (kremalı soslu dana), ekmek kâsesinde gulaş, sokak tezgâhından trdelník ve ünlü ucuz Çek birası. Günlük masraf: kişi başı kabaca 45–65$.' } },

      { h: { en: 'How to dodge the holiday spike', tr: 'Tatil zammından nasıl kaçılır' } },
      { p: { en: 'Fly out a day or two before the crowd and come back after the 2nd — mid-holiday dates cost far less than the 31st and 1st. Book flights and the New Year’s Eve dinner early, since both sell out and surge. Keep 10–15% of your budget as a buffer for pricey holiday menus and surge-priced taxis on the night.', tr: 'Kalabalıktan bir iki gün önce çık, 2’sinden sonra dön — tatil ortası tarihleri 31 ve 1’den çok daha ucuz. Uçağı ve yılbaşı akşam yemeğini erken ayırt, çünkü ikisi de dolar ve zamlanır. O gece pahalı tatil menüleri ve zamlı taksiler için bütçenin %10–15’ini tampon tut.' } },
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
