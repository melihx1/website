// Guide/blog articles. Shared by the in-app BlogView and the build-time static
// pre-render (/blog/ and /blog/<slug>/), so there is one bilingual source.
// Each block is { h } (heading), { p } (paragraph) or { list: [..] } (bullets).

export const GUIDES = [
  {
    slug: 'budget-trip-planning-2026',
    slugTr: 'butce-dostu-tatil-nasil-planlanir-2026',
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
    slugTr: 'turkiyeden-en-ucuz-gidilecek-ulkeler',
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
    slugTr: 'turk-pasaportuyla-vizesiz-ulkeler',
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
    slugTr: 'en-iyi-seyahat-zamani-sezon-rehberi',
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
    slugTr: 'kisin-turkiyeden-gidilecek-sicak-ulkeler',
    date: '2026-12-09',
    title: { en: 'Winter Sun Destinations from Türkiye on a Budget', tr: 'Kışın Türkiye’den Gidilecek Sıcak Ülkeler (Bütçe Dostu)' },
    desc: {
      en: 'The best budget winter sun destinations from Türkiye: Dubai, Egypt and Thailand compared — what to see, what to eat, daily costs and how many days your budget lasts.',
      tr: 'Kışın Türkiye’den gidilecek en iyi bütçe dostu sıcak ülkeler: Dubai, Mısır ve Tayland karşılaştırması — ne gezilir, ne yenir, günlük masraf ve bütçen kaç gün yeter.',
    },
    blocks: [
      { p: { en: 'The best budget winter sun destinations from Türkiye are Dubai, Egypt’s Red Sea coast and Thailand. All three are warm and sunny from December to February, all are easy to enter without a Schengen visa, and daily costs stay reasonable in each. Below we compare what to see, what to eat and what a day actually costs, so you can match a destination to your exact budget.', tr: 'Kışın Türkiye’den gidilecek en iyi bütçe dostu sıcak ülkeler Dubai, Mısır’ın Kızıldeniz kıyısı ve Tayland’dır. Üçü de Aralık–Şubat arası sıcak ve güneşli, üçüne de Schengen vizesi olmadan kolay giriliyor ve günlük masraf her birinde makul kalıyor. Aşağıda ne gezilir, ne yenir ve bir gün gerçekte ne kadar tutar karşılaştırdık; böylece rotayı kendi bütçene göre seçebilirsin.' } },

      { h: { en: 'Which warm countries can you reach from Türkiye in winter?', tr: 'Kışın Türkiye’den hangi sıcak ülkelere gidilir?' } },
      { p: { en: 'For a short flight and reliable sun, Dubai and Egypt win: both are a few hours away and stay in the low-to-mid 20s°C. For the cheapest daily life — and if you can take a longer flight — Thailand is unbeatable. The deciding factor is almost always the flight price, not the destination itself.', tr: 'Kısa uçuş ve garantili güneş için Dubai ve Mısır öne çıkar: ikisi de birkaç saat uzaklıkta ve 20–25°C bandında kalır. En ucuz günlük yaşam için — ve uzun uçuşu göze alabiliyorsan — Tayland rakipsizdir. Belirleyici olan neredeyse her zaman uçak fiyatıdır, ülkenin kendisi değil.' } },

      { h: { en: 'Is Dubai affordable in winter?', tr: 'Dubai kışın bütçe dostu mu?' } },
      { p: { en: 'Yes — Dubai only gets expensive if you let it. December is its most comfortable month (24–27°C, warm sea, no rain), the metro is cheap, the beaches are free and much of the best food is street-priced.', tr: 'Evet — Dubai ancak izin verirsen pahalılaşır. Aralık en konforlu ayıdır (24–27°C, ılık deniz, yağmursuz); metro ucuz, plajlar ücretsiz ve en iyi yemeklerin çoğu sokak fiyatına.' } },
      { p: { en: 'What to see: walk the old Al Fahidi district and cross the creek by 1 AED abra (water taxi) to the gold and spice souks; watch the Dubai Fountain for free in the evening; spend a beach day at JBR or Kite Beach. What to eat: shawarma and fresh juice for a few dollars, a thali in Karama, or Emirati machboos (spiced rice with meat). A comfortable day runs about $45–70 per person excluding the hotel.', tr: 'Ne gezilir: eski Al Fahidi mahallesinde yürü ve 1 AED’lik abra (su taksisi) ile dereyi geçip altın ve baharat çarşılarına git; akşam Dubai Fıskiyesi’ni ücretsiz izle; bir gününü JBR veya Kite Beach’te geçir. Ne yenir: birkaç dolara şavarma ve taze meyve suyu, Karama’da thali ya da Emirati machboos (etli baharatlı pilav). Konforlu bir gün otel hariç kişi başı yaklaşık 45–70$.' } },

      { h: { en: 'How much does an Egypt Red Sea trip cost?', tr: 'Mısır Kızıldeniz tatili ne kadar tutar?' } },
      { p: { en: 'Egypt is the cheapest of the three on the ground: a simple day on the Red Sea coast can be just $20–35 per person. The coast (Hurghada, Marsa Alam) stays warm and sunny all winter, and the snorkelling and diving are world-class for a fraction of European prices.', tr: 'Mısır sahada üçünün en ucuzu: Kızıldeniz kıyısında sade bir gün kişi başı sadece 20–35$ olabilir. Kıyı (Hurghada, Marsa Alam) kış boyunca sıcak ve güneşli kalır; şnorkel ve dalış Avrupa fiyatlarının çok altında, dünya çapında.' } },
      { p: { en: 'What to see: a snorkelling boat day over the reefs, a desert quad or stargazing night, and — with 2–3 spare days — an overnight trip to Luxor for the temples and the Valley of the Kings. What to eat: koshari (rice, pasta, lentils and crispy onion) for about a dollar, ful and taameya (Egyptian falafel) for breakfast, and fresh grilled fish. Because the on-ground cost is so low, the flight is almost your whole budget — the longer you stay, the cheaper each day feels.', tr: 'Ne gezilir: resifler üzerinde şnorkel tekne turu, çölde ATV veya yıldız gözlem gecesi ve — 2–3 boş günün varsa — tapınaklar ve Krallar Vadisi için Luksor’a gecelik kaçamak. Ne yenir: yaklaşık bir dolara koshari (pirinç, makarna, mercimek ve kızarmış soğan), kahvaltıda ful ve taameya (Mısır falafeli) ve taze ızgara balık. Sahadaki masraf çok düşük olduğundan uçak neredeyse tüm bütçen — ne kadar uzun kalırsan günlük o kadar ucuzlar.' } },

      { h: { en: 'Is Thailand worth it in winter?', tr: 'Tayland kışın gitmeye değer mi?' } },
      { p: { en: 'If you can stay two weeks or more, yes. December–February is Thailand’s dry season: sunny, less humid and perfect for the islands. The long flight is your biggest cost, so Thailand pays off over a longer trip where ultra-low daily costs ($25–40 per person including a guesthouse) outweigh the ticket.', tr: 'İki hafta veya daha uzun kalabiliyorsan, evet. Aralık–Şubat Tayland’ın kuru sezonu: güneşli, daha az nemli ve adalar için mükemmel. Uzun uçuş en büyük masrafın, bu yüzden Tayland uzun gezilerde kârlı — çok düşük günlük masraf (misafirhane dâhil kişi başı 25–40$) bilet parasını çıkarır.' } },
      { p: { en: 'What to see: temples and street-food markets in Bangkok, the old city and night bazaars of Chiang Mai, and island time on Krabi or Koh Lanta. What to eat: pad thai and mango sticky rice from a street cart, boat noodles, green curry and fresh fruit shakes — most street meals are $1.5–3.', tr: 'Ne gezilir: Bangkok’ta tapınaklar ve sokak-yemeği pazarları, Chiang Mai’nin eski şehri ve gece bazarları, Krabi veya Koh Lanta’da ada keyfi. Ne yenir: sokak tezgâhından pad thai ve mango sticky rice, tekne eriştesi, yeşil köri ve taze meyve shake’leri — çoğu sokak yemeği 1,5–3$.' } },

      { h: { en: 'Dubai vs Egypt vs Thailand: a quick comparison', tr: 'Dubai, Mısır ve Tayland: hızlı karşılaştırma' } },
      { table: {
        en: {
          head: ['Destination', 'Daily cost / person', 'Flight from Türkiye', 'Best for'],
          rows: [
            ['Dubai (UAE)', '$45–70', '~4–5 h', 'Short trip, guaranteed sun, city + beach'],
            ['Egypt (Red Sea)', '$20–35', '~2–3 h', 'Cheapest on-ground, diving, short flight'],
            ['Thailand', '$25–40', '~9–10 h', 'Long stay, islands, lowest daily cost'],
          ],
        },
        tr: {
          head: ['Rota', 'Günlük masraf / kişi', 'Türkiye’den uçuş', 'En uygun'],
          rows: [
            ['Dubai (BAE)', '45–70$', '~4–5 saat', 'Kısa tatil, garantili güneş, şehir + plaj'],
            ['Mısır (Kızıldeniz)', '20–35$', '~2–3 saat', 'Sahada en ucuz, dalış, kısa uçuş'],
            ['Tayland', '25–40$', '~9–10 saat', 'Uzun kalış, adalar, en düşük günlük masraf'],
          ],
        },
      } },

      { h: { en: 'How many days will your budget last?', tr: 'Bütçen kaç gün yeter, nasıl hesaplarsın?' } },
      { p: { en: 'Here is the simple method: subtract the fixed costs (flights, visa, Türkiye exit fee, insurance) from your budget first, then divide what is left by the daily cost above. Our free calculator does this for you in seconds — pick a destination and enter your budget to see exactly how many days you can stay in backpacker, comfort or VIP style.', tr: 'Basit yöntem şu: önce sabit masrafları (uçak, vize, yurt dışı çıkış harcı, sigorta) bütçenden düş, sonra kalanı yukarıdaki günlük masrafa böl. Ücretsiz hesaplayıcımız bunu saniyeler içinde yapar — bir ülke seç ve bütçeni gir, ekonomik, konfor veya VIP tarzda tam olarak kaç gün kalabileceğini gör.' } },
      { links: {
        en: [
          { href: '/go/united-arab-emirates/', text: 'Calculate your Dubai trip budget and length' },
          { href: '/go/egypt/', text: 'Calculate your Egypt trip budget and length' },
          { href: '/go/thailand/', text: 'Calculate your Thailand trip budget and length' },
          { href: '/blog/best-time-to-travel/', text: 'Best time to travel: month-by-month season guide' },
        ],
        tr: [
          { href: '/go/united-arab-emirates/', text: 'Dubai tatil bütçeni ve süreni hesapla' },
          { href: '/go/egypt/', text: 'Mısır tatil bütçeni ve süreni hesapla' },
          { href: '/go/thailand/', text: 'Tayland tatil bütçeni ve süreni hesapla' },
          { href: '/blog/best-time-to-travel/', text: 'En iyi seyahat zamanı: ay ay sezon rehberi' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'What is the cheapest winter sun destination from Türkiye?', a: 'On the ground, Egypt’s Red Sea coast is cheapest at roughly $20–35 per person a day. Thailand is similarly cheap per day but has a long, pricier flight, so Egypt usually wins for a short winter break.' },
          { q: 'Do Turkish citizens need a visa for Dubai, Egypt or Thailand?', a: 'Dubai (UAE) is visa-free for Turkish passport holders, Egypt offers a visa on arrival or e-visa, and Thailand is visa-free for short tourist stays. Always confirm the current rule on the official source before booking.' },
          { q: 'How much money do I need for a week of winter sun?', a: 'Roughly: flight + (daily cost × 7). For Egypt that might be your flight plus about $140–245 on the ground; for Dubai, your flight plus about $315–490. Use the calculator to get an exact figure for your budget.' },
          { q: 'Is December a good time to visit these places?', a: 'Yes. December is peak comfortable season for Dubai and Egypt’s Red Sea, and it falls in Thailand’s dry season — warm, sunny and low-humidity across all three.' },
        ],
        tr: [
          { q: 'Türkiye’den en ucuz kış güneşi rotası hangisi?', a: 'Sahada en ucuzu, günlük kişi başı yaklaşık 20–35$ ile Mısır’ın Kızıldeniz kıyısıdır. Tayland günlük olarak benzer ucuzlukta ama uçuşu uzun ve pahalı, bu yüzden kısa bir kış kaçamağında genelde Mısır kazanır.' },
          { q: 'Dubai, Mısır ve Tayland için Türk vatandaşına vize gerekli mi?', a: 'Dubai (BAE) Türk pasaportuna vizesiz, Mısır kapıda vize veya e-vize veriyor, Tayland ise kısa turistik kalışlarda vizesiz. Rezervasyondan önce güncel kuralı resmi kaynaktan mutlaka teyit et.' },
          { q: 'Bir haftalık kış güneşi için ne kadar para gerekir?', a: 'Kabaca: uçak + (günlük masraf × 7). Mısır için bu, uçağına ek olarak sahada yaklaşık 140–245$; Dubai için uçağına ek yaklaşık 315–490$ olabilir. Kendi bütçen için net rakamı hesaplayıcıdan al.' },
          { q: 'Aralık bu yerler için iyi bir zaman mı?', a: 'Evet. Aralık, Dubai ve Mısır Kızıldeniz için en konforlu sezonun zirvesi ve Tayland’ın kuru sezonuna denk geliyor — üçünde de sıcak, güneşli ve düşük nemli.' },
        ],
      } },
    ],
  },
  {
    slug: 'new-year-trip-on-a-budget-2027',
    slugTr: 'ucuz-yilbasi-tatili-2027-nereye-gidilir',
    date: '2026-12-09',
    title: { en: 'Cheap New Year Trip 2027 from Türkiye: Where to Go', tr: 'Ucuz Yılbaşı Tatili 2027: Türkiye’den Nereye Gidilir' },
    desc: {
      en: 'The best cheap New Year trip ideas from Türkiye for 2027: Tbilisi, Belgrade and Prague compared — what to do on the night, what to eat, daily costs and how to dodge the holiday price spike.',
      tr: 'Türkiye’den 2027 için en iyi ucuz yılbaşı tatili fikirleri: Tiflis, Belgrad ve Prag karşılaştırması — o gece ne yapılır, ne yenir, günlük masraf ve tatil zammından nasıl kaçılır.',
    },
    blocks: [
      { p: { en: 'The best cheap New Year trip from Türkiye for 2027 is Tbilisi, Belgrade or Prague — three cities that give you fireworks and real festive atmosphere without a punishing bill. Tbilisi is the cheapest and visa-free, Belgrade has Europe’s best free street party, and Prague is the fairytale splurge. Below we compare the night, the food, the daily cost and how to dodge the holiday price spike.', tr: 'Türkiye’den 2027 için en iyi ucuz yılbaşı tatili Tiflis, Belgrad veya Prag’dır — üçü de sana havai fişek ve gerçek şenlik atmosferini can yakmayan bir hesapla verir. Tiflis en ucuz ve vizesiz, Belgrad Avrupa’nın en iyi ücretsiz sokak partisine sahip, Prag ise masal gibi bir küçük lüks. Aşağıda o geceyi, yemeği, günlük masrafı ve tatil zammından nasıl kaçılacağını karşılaştırdık.' } },

      { h: { en: 'Where is the cheapest place to spend New Year from Türkiye?', tr: 'Türkiye’den yılbaşını geçirmek için en ucuz yer neresi?' } },
      { p: { en: 'Tbilisi, Georgia is the cheapest, at roughly $25–40 per person a day, and it is visa-free with a short flight. Belgrade is next and famous for free concerts; Prague costs more but is still far below Western Europe. The single biggest cost for all three is the New Year flight, so book it early.', tr: 'En ucuzu, günlük kişi başı yaklaşık 25–40$ ile Gürcistan’ın başkenti Tiflis’tir; üstelik vizesiz ve uçuşu kısa. Onu Belgrad izler (ücretsiz konserleriyle ünlü); Prag daha pahalıdır ama yine de Batı Avrupa’nın çok altında. Üçü için de en büyük masraf yılbaşı uçağıdır, bu yüzden erken al.' } },

      { h: { en: 'Is Tbilisi good for New Year?', tr: 'Tiflis yılbaşı için iyi mi?' } },
      { p: { en: 'Yes — visa-free, short-haul and famously cheap, Tbilisi is one of the easiest New Year trips from Türkiye. The old town fills with lights and locals celebrate loud and warm.', tr: 'Evet — vizesiz, kısa uçuş ve ünlü ucuzluğuyla Tiflis, Türkiye’den en kolay yılbaşı kaçamaklarından. Eski şehir ışıklarla dolar, yerliler sıcak ve coşkulu kutlar.' } },
      { p: { en: 'What to do: watch the midnight fireworks from the bridge by Rike Park or up at Narikala fortress (take the cable car), then wander the old-town wine bars. What to eat: khinkali (soup dumplings), khachapuri (cheese bread), grilled meats and local wine — a feast costs very little. Day cost: about $25–40 per person.', tr: 'Ne yapılır: gece yarısı havai fişeklerini Rike Park yanındaki köprüden veya Narikala kalesinden (teleferikle çık) izle, sonra eski şehrin şarap evlerinde dolaş. Ne yenir: hinkali (çorbalı mantı), haçapuri (peynirli ekmek), ızgara etler ve yerel şarap — ziyafet çok az tutar. Günlük masraf: kişi başı yaklaşık 25–40$.' } },

      { h: { en: 'What makes Belgrade a cheap New Year pick?', tr: 'Belgrad’ı ucuz yılbaşı seçeneği yapan ne?' } },
      { p: { en: 'Belgrade throws free open-air concerts in its main squares on New Year’s Eve, so the headline event costs nothing. It is visa-free, central, and its nightlife is cheap by European standards.', tr: 'Belgrad, yılbaşı gecesi ana meydanlarında ücretsiz açık hava konserleri düzenler, yani asıl etkinlik bedava. Vizesiz, merkezi ve gece hayatı Avrupa standartlarına göre ucuz.' } },
      { p: { en: 'What to do: join the main-square concert at midnight, then hop between the riverboat clubs (splavovi) on the Sava. By day, walk Kalemegdan fortress and the Skadarlija bohemian quarter. What to eat: ćevapi (grilled minced meat) with somun bread, burek for breakfast and strong coffee. Day cost: around $30–45 per person.', tr: 'Ne yapılır: gece yarısı ana meydandaki konsere katıl, sonra Sava üzerindeki nehir-tekne kulüpleri (splavovi) arasında gez. Gündüz Kalemegdan kalesini ve Skadarlija bohem mahallesini yürü. Ne yenir: somun ekmeğiyle ćevapi (ızgara kıyma), kahvaltıda burek ve sert kahve. Günlük masraf: kişi başı 30–45$ civarı.' } },

      { h: { en: 'Is Prague worth it for New Year?', tr: 'Prag yılbaşı için değer mi?' } },
      { p: { en: 'If you want the postcard version of New Year, yes. Prague is at its most magical in winter — the old town square lit up and fireworks over the Vltava. It is pricier than the Balkans but still well under Western-Europe cost, especially if you arrive before the 31st.', tr: 'Yılbaşının kartpostal halini istiyorsan, evet. Prag kışın en büyülü halindedir — ışıl ışıl eski şehir meydanı ve Vltava üzerinde havai fişekler. Balkanlardan pahalı ama yine de Batı Avrupa’nın epey altında, özellikle 31’den önce varırsan.' } },
      { p: { en: 'What to do: cross Charles Bridge at dawn before the crowds, see the Astronomical Clock, and catch the fireworks on 1 January (Prague’s official display is on New Year’s Day, not the night). What to eat: svíčková (beef in cream sauce), goulash in a bread bowl, trdelník from a street stall and famously cheap Czech beer. Day cost: roughly $45–65 per person.', tr: 'Ne yapılır: kalabalıktan önce şafakta Karlov Köprüsü’nü geç, Astronomik Saat’i gör ve havai fişekleri 1 Ocak’ta yakala (Prag’ın resmi gösterisi gece değil yılın ilk günü). Ne yenir: svíčková (kremalı soslu dana), ekmek kâsesinde gulaş, sokak tezgâhından trdelník ve ünlü ucuz Çek birası. Günlük masraf: kişi başı kabaca 45–65$.' } },

      { h: { en: 'Tbilisi vs Belgrade vs Prague: a quick comparison', tr: 'Tiflis, Belgrad ve Prag: hızlı karşılaştırma' } },
      { table: {
        en: {
          head: ['City', 'Daily cost / person', 'Entry', 'New Year highlight'],
          rows: [
            ['Tbilisi (Georgia)', '$25–40', 'Visa-free', 'Fireworks over the old town, cheap feasts'],
            ['Belgrade (Serbia)', '$30–45', 'Visa-free', 'Free open-air square concerts'],
            ['Prague (Czechia)', '$45–65', 'Schengen visa', 'Fairytale old town, 1 Jan fireworks'],
          ],
        },
        tr: {
          head: ['Şehir', 'Günlük masraf / kişi', 'Giriş', 'Yılbaşı öne çıkanı'],
          rows: [
            ['Tiflis (Gürcistan)', '25–40$', 'Vizesiz', 'Eski şehir üzerinde havai fişek, ucuz ziyafet'],
            ['Belgrad (Sırbistan)', '30–45$', 'Vizesiz', 'Ücretsiz açık hava meydan konserleri'],
            ['Prag (Çekya)', '45–65$', 'Schengen vizesi', 'Masal gibi eski şehir, 1 Ocak havai fişek'],
          ],
        },
      } },

      { h: { en: 'How do you dodge the New Year price spike?', tr: 'Yılbaşı zammından nasıl kaçılır?' } },
      { p: { en: 'Fly out a day or two before the crowd and come back after the 2nd — mid-holiday dates cost far less than the 31st and 1st. Book flights and the New Year’s Eve dinner early, since both sell out and surge. Then run your plan through the calculator: enter your budget to see how many nights it buys in each city before you commit.', tr: 'Kalabalıktan bir iki gün önce çık, 2’sinden sonra dön — tatil ortası tarihleri 31 ve 1’den çok daha ucuz. Uçağı ve yılbaşı akşam yemeğini erken ayırt, çünkü ikisi de dolar ve zamlanır. Sonra planını hesaplayıcıdan geçir: bütçeni gir, karar vermeden önce her şehirde kaç gece aldığını gör.' } },
      { links: {
        en: [
          { href: '/go/georgia/', text: 'Calculate your Tbilisi (Georgia) trip budget' },
          { href: '/go/serbia/', text: 'Calculate your Belgrade (Serbia) trip budget' },
          { href: '/go/czechia/', text: 'Calculate your Prague (Czechia) trip budget' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Cheapest countries to travel from Türkiye' },
        ],
        tr: [
          { href: '/go/georgia/', text: 'Tiflis (Gürcistan) tatil bütçeni hesapla' },
          { href: '/go/serbia/', text: 'Belgrad (Sırbistan) tatil bütçeni hesapla' },
          { href: '/go/czechia/', text: 'Prag (Çekya) tatil bütçeni hesapla' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Türkiye’den en ucuz gidilecek ülkeler' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'Where can I spend New Year cheaply from Türkiye?', a: 'Tbilisi (Georgia) is the cheapest, visa-free and short-haul, at about $25–40 per person a day. Belgrade (Serbia) is a close second with free street concerts. Both beat Western-European cities on price.' },
          { q: 'Do Turkish citizens need a visa for these cities at New Year?', a: 'Tbilisi and Belgrade are visa-free for Turkish passport holders. Prague is in the Schengen area, so it needs a visa arranged in advance — budget the fee and the processing time into your plan.' },
          { q: 'When should I book flights for a New Year trip?', a: 'As early as possible. New Year is the single priciest week to fly, and prices for the 31st and 1st surge fastest. Arriving a day or two early and leaving after the 2nd is noticeably cheaper.' },
          { q: 'How much should I budget for New Year’s Eve itself?', a: 'Keep 10–15% of your total budget as a buffer for a pricey holiday dinner and surge-priced taxis on the night. In Tbilisi and Belgrade the headline celebrations are free or cheap, which helps a lot.' },
        ],
        tr: [
          { q: 'Türkiye’den yılbaşını ucuza nerede geçirebilirim?', a: 'En ucuzu, günlük kişi başı yaklaşık 25–40$ ile vizesiz ve kısa uçuşlu Tiflis (Gürcistan). Ücretsiz sokak konserleriyle Belgrad (Sırbistan) hemen arkasından gelir. İkisi de fiyatta Batı Avrupa şehirlerini geçer.' },
          { q: 'Bu şehirler için yılbaşında Türk vatandaşına vize gerekli mi?', a: 'Tiflis ve Belgrad Türk pasaportuna vizesiz. Prag Schengen bölgesinde, bu yüzden önceden alınmış vize gerekir — ücreti ve işlem süresini planına kat.' },
          { q: 'Yılbaşı tatili için uçağı ne zaman almalıyım?', a: 'Mümkün olan en erken. Yılbaşı uçmak için en pahalı haftadır ve 31 ile 1 fiyatları en hızlı zamlanır. Bir iki gün erken varıp 2’sinden sonra dönmek belirgin şekilde ucuzdur.' },
          { q: 'Yılbaşı gecesinin kendisine ne kadar bütçe ayırmalıyım?', a: 'Pahalı tatil yemeği ve o gece zamlı taksiler için toplam bütçenin %10–15’ini tampon tut. Tiflis ve Belgrad’da asıl kutlamalar ücretsiz ya da ucuz olduğundan bu çok işine yarar.' },
        ],
      } },
    ],
  },
  {
    slug: 'budget-ski-holiday-from-turkiye-2026-12-09',
    slugTr: 'butce-dostu-kayak-tatili-turkiyeden',
    date: '2026-12-09',
    title: { en: 'Budget Ski Holiday from Türkiye: Best Cheap Resorts', tr: 'Bütçe Dostu Kayak Tatili: Türkiye’den En Ucuz Pistler' },
    desc: {
      en: 'The best budget ski holiday options from Türkiye: Bansko, Gudauri and Erzurum compared — lift passes, what to eat, daily costs and how many days your budget lasts.',
      tr: 'Türkiye’den en iyi bütçe dostu kayak tatili seçenekleri: Bansko, Gudauri ve Erzurum karşılaştırması — lift kartı, ne yenir, günlük masraf ve bütçen kaç gün yeter.',
    },
    blocks: [
      { p: { en: 'The best budget ski holiday from Türkiye is Bansko (Bulgaria), Gudauri (Georgia) or Erzurum at home — all three give you real snow and cheap lift passes without Alpine prices. Bansko and Gudauri cost roughly $40–70 a day with the lift pass, and Erzurum skips the flight entirely. Below we compare the slopes, the food and the daily cost.', tr: 'Türkiye’den en iyi bütçe dostu kayak tatili Bansko (Bulgaristan), Gudauri (Gürcistan) veya yurt içinde Erzurum’dur — üçü de Alp fiyatları olmadan gerçek kar ve ucuz lift kartı sunar. Bansko ve Gudauri lift kartıyla günlük kabaca 40–70$, Erzurum ise uçağı tamamen atlatır. Aşağıda pistleri, yemeği ve günlük masrafı karşılaştırdık.' } },

      { h: { en: 'Where is the cheapest place to ski from Türkiye?', tr: 'Türkiye’den en ucuz kayak nerede yapılır?' } },
      { p: { en: 'For value, Bansko and Gudauri lead: lift passes are a fraction of Alpine prices and daily costs stay low. Erzurum (Palandöken) is the cheapest to reach because there is no international flight, though hotel prices rise in peak weeks. The flight (or lack of one) is the biggest swing in your budget.', tr: 'Değer açısından Bansko ve Gudauri önde: lift kartları Alp fiyatlarının çok altında ve günlük masraf düşük. Erzurum (Palandöken) ulaşımda en ucuzu çünkü uluslararası uçuş yok, ama yoğun haftalarda otel fiyatı yükselir. Uçak (ya da uçağın olmaması) bütçendeki en büyük değişkendir.' } },

      { h: { en: 'Bansko, Bulgaria: cheap lift passes, lively town', tr: 'Bansko, Bulgaristan: ucuz lift kartı, canlı kasaba' } },
      { p: { en: 'Bansko is the budget skier’s favourite: a modern gondola, long runs and après-ski that costs little. Turkish citizens can enter Bulgaria with an ID card. What to see/do: the Pirin mountain runs, the cobbled old town, cheap spa hotels. What to eat: banitsa, grilled kebapche and shopska salad with a cheap local rakia. Daily cost: about $45–70 per person with the lift pass.', tr: 'Bansko bütçeci kayakçının favorisi: modern gondol, uzun pistler ve az tutan après-ski. Türk vatandaşları Bulgaristan’a kimlikle girebilir. Ne yapılır: Pirin dağı pistleri, arnavut kaldırımlı eski kasaba, ucuz spa otelleri. Ne yenir: banitsa, ızgara kebapçe ve ucuz yerel rakıyla şopska salata. Günlük masraf: lift kartı dâhil kişi başı yaklaşık 45–70$.' } },

      { h: { en: 'Gudauri, Georgia: big mountains, visa-free', tr: 'Gudauri, Gürcistan: büyük dağlar, vizesiz' } },
      { p: { en: 'Visa-free and a short flight to Tbilisi (then a scenic drive up), Gudauri has wide, high slopes and famously cheap lift tickets. What to see/do: open bowls for intermediates, paragliding over the snow, the Russia–Georgia Friendship panorama nearby. What to eat: khinkali and khachapuri after the slopes, with Georgian wine. Daily cost: about $40–65 per person with the pass.', tr: 'Vizesiz ve Tiflis’e kısa uçuş (sonra manzaralı bir tırmanış) ile Gudauri geniş, yüksek pistlere ve ünlü ucuz lift biletlerine sahip. Ne yapılır: orta seviye için açık yamaçlar, kar üzerinde yamaç paraşütü, yakındaki Rusya–Gürcistan Dostluk panoraması. Ne yenir: pistten sonra hinkali ve haçapuri, yanında Gürcü şarabı. Günlük masraf: kart dâhil kişi başı yaklaşık 40–65$.' } },

      { h: { en: 'Erzurum (Palandöken): no flight needed', tr: 'Erzurum (Palandöken): uçak gerekmez' } },
      { p: { en: 'If you want to skip flights and visas entirely, Palandöken above Erzurum has long, snow-sure runs right by the city. What to see/do: ski-in/ski-out hotels, night skiing, a city trip to the historic medreses. What to eat: Erzurum cağ kebabı and kadayıf dolması. Daily cost: varies with the hotel, but with no international flight the total trip is often the cheapest of the three.', tr: 'Uçak ve vizeyi tamamen atlamak istiyorsan, Erzurum’un üzerindeki Palandöken şehrin hemen yanında uzun, karı garanti pistlere sahip. Ne yapılır: pistin dibinde oteller, gece kayağı, tarihi medreselere şehir turu. Ne yenir: Erzurum cağ kebabı ve kadayıf dolması. Günlük masraf: otele göre değişir ama uluslararası uçuş olmadığından toplam gezi çoğu zaman üçünün en ucuzu olur.' } },

      { h: { en: 'Ski resorts compared', tr: 'Kayak merkezleri karşılaştırması' } },
      { table: {
        en: {
          head: ['Resort', 'Daily cost / person', 'Flight', 'Best for'],
          rows: [
            ['Bansko (Bulgaria)', '$45–70', 'Short / ID card', 'Lively town, cheap après-ski'],
            ['Gudauri (Georgia)', '$40–65', 'Short, visa-free', 'Big open slopes, lowest passes'],
            ['Erzurum (Türkiye)', 'Hotel-based', 'None', 'No flight/visa, ski-in hotels'],
          ],
        },
        tr: {
          head: ['Merkez', 'Günlük / kişi', 'Uçuş', 'En uygun'],
          rows: [
            ['Bansko (Bulgaristan)', '45–70$', 'Kısa / kimlik', 'Canlı kasaba, ucuz après-ski'],
            ['Gudauri (Gürcistan)', '40–65$', 'Kısa, vizesiz', 'Geniş açık pistler, en ucuz kart'],
            ['Erzurum (Türkiye)', 'Otele göre', 'Yok', 'Uçak/vize yok, pist dibi otel'],
          ],
        },
      } },

      { h: { en: 'How much is a week of skiing on a budget?', tr: 'Bütçeyle bir haftalık kayak ne kadar?' } },
      { p: { en: 'Roughly: flight + hotel + (daily cost × days), where the daily cost already includes the lift pass and food above. Booking the lift pass as a multi-day bundle and travelling outside the school holidays saves the most. Enter your budget into our calculator to see how many ski days each resort gives you.', tr: 'Kabaca: uçak + otel + (günlük masraf × gün), ki günlük masrafa yukarıdaki lift kartı ve yemek zaten dâhil. Lift kartını çok günlük paket almak ve okul tatili dışında gitmek en çok tasarruf ettirir. Bütçeni hesaplayıcımıza gir, her merkezin sana kaç kayak günü verdiğini gör.' } },
      { links: {
        en: [
          { href: '/go/bulgaria/', text: 'Calculate your Bansko (Bulgaria) ski budget' },
          { href: '/go/georgia/', text: 'Calculate your Gudauri (Georgia) ski budget' },
          { href: '/go/turkiye/', text: 'Plan an Erzurum ski trip budget' },
          { href: '/blog/best-time-to-travel/', text: 'Best time to travel: a season guide' },
        ],
        tr: [
          { href: '/go/bulgaria/', text: 'Bansko (Bulgaristan) kayak bütçeni hesapla' },
          { href: '/go/georgia/', text: 'Gudauri (Gürcistan) kayak bütçeni hesapla' },
          { href: '/go/turkiye/', text: 'Erzurum kayak tatili bütçesini planla' },
          { href: '/blog/best-time-to-travel/', text: 'En iyi seyahat zamanı: sezon rehberi' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'What is the cheapest ski holiday from Türkiye?', a: 'For an overseas trip, Gudauri (Georgia) and Bansko (Bulgaria) are cheapest, at roughly $40–70 a day including the lift pass. If you skip the flight, Erzurum (Palandöken) is often the cheapest total.' },
          { q: 'Do I need a visa to ski in Bulgaria or Georgia?', a: 'Georgia is visa-free for Turkish passport holders, and Turkish citizens can enter Bulgaria with a national ID card. Always confirm the current rule before booking.' },
          { q: 'When is the ski season at these resorts?', a: 'Roughly December to March, with the most reliable snow in January and February. Avoid the school-holiday peak weeks for cheaper hotels and lift passes.' },
        ],
        tr: [
          { q: 'Türkiye’den en ucuz kayak tatili hangisi?', a: 'Yurt dışı gezi için en ucuzu, lift kartı dâhil günlük kabaca 40–70$ ile Gudauri (Gürcistan) ve Bansko (Bulgaristan). Uçağı atlarsan toplamda çoğu zaman Erzurum (Palandöken) en ucuzudur.' },
          { q: 'Bulgaristan veya Gürcistan’da kayak için vize gerekli mi?', a: 'Gürcistan Türk pasaportuna vizesiz, Bulgaristan’a ise Türk vatandaşları kimlik kartıyla girebilir. Rezervasyondan önce güncel kuralı mutlaka teyit et.' },
          { q: 'Bu merkezlerde kayak sezonu ne zaman?', a: 'Kabaca Aralık–Mart, en garantili kar Ocak ve Şubat’ta. Daha ucuz otel ve lift kartı için okul tatili yoğun haftalarından kaçın.' },
        ],
      } },
    ],
  },
  {
    slug: 'cheapest-city-breaks-in-europe-from-turkiye-2026-12-09',
    slugTr: 'avrupanin-en-ucuz-sehir-kacamaklari',
    date: '2026-12-09',
    title: { en: 'Cheapest City Breaks in Europe from Türkiye', tr: 'Türkiye’den Avrupa’nın En Ucuz Şehir Kaçamakları' },
    desc: {
      en: 'The cheapest city breaks in Europe from Türkiye: Lisbon, Prague and Tirana compared — what to see, what to eat, daily costs and how to keep a weekend cheap.',
      tr: 'Türkiye’den Avrupa’nın en ucuz şehir kaçamakları: Lizbon, Prag ve Tiran karşılaştırması — ne gezilir, ne yenir, günlük masraf ve hafta sonunu nasıl ucuza getirirsin.',
    },
    blocks: [
      { p: { en: 'The cheapest city breaks in Europe from Türkiye are Tirana, Prague and Lisbon — each gives you a walkable old town, great food and a weekend that does not drain your account. Tirana is the bargain (visa-free, $35–55 a day), Prague the fairytale, and Lisbon the best value in Western Europe. Below we compare what to see, what to eat and the daily cost.', tr: 'Türkiye’den Avrupa’nın en ucuz şehir kaçamakları Tiran, Prag ve Lizbon’dur — her biri sana yürünebilir bir eski şehir, güzel yemek ve hesabını boşaltmayan bir hafta sonu verir. Tiran kelepir (vizesiz, günlük 35–55$), Prag masal gibi, Lizbon ise Batı Avrupa’nın en iyi değeri. Aşağıda ne gezilir, ne yenir ve günlük masrafı karşılaştırdık.' } },

      { h: { en: 'Which European city is cheapest from Türkiye?', tr: 'Türkiye’den en ucuz Avrupa şehri hangisi?' } },
      { p: { en: 'Tirana is the cheapest and visa-free, so it is the easiest low-cost weekend. Prague sits in the middle — still well under Western-Europe prices. Lisbon costs a bit more per day but is the cheapest of the big Western capitals. The flight is usually the biggest cost for a short city break, so a cheap ticket matters most.', tr: 'Tiran en ucuzu ve vizesiz, yani en kolay düşük bütçeli hafta sonu. Prag ortada — yine de Batı Avrupa fiyatlarının epey altında. Lizbon günlük biraz daha pahalı ama büyük Batı başkentlerinin en ucuzu. Kısa şehir kaçamağında en büyük masraf genelde uçaktır, yani ucuz bilet en çok önemlidir.' } },

      { h: { en: 'Tirana, Albania: Europe’s bargain capital', tr: 'Tiran, Arnavutluk: Avrupa’nın kelepir başkenti' } },
      { p: { en: 'Visa-free and still under the radar, Tirana is one of the cheapest capitals in Europe. What to see: the colourful buildings of the Blloku district, Skanderbeg Square, the Dajti Express cable car for mountain views. What to eat: byrek, grilled seafood and strong cheap espresso. Daily cost: about $35–55 per person.', tr: 'Vizesiz ve hâlâ radar altında olan Tiran, Avrupa’nın en ucuz başkentlerinden. Ne gezilir: Blloku semtinin rengârenk binaları, Skanderbeg Meydanı, dağ manzarası için Dajti Express teleferiği. Ne yenir: byrek, ızgara deniz ürünleri ve ucuz sert espresso. Günlük masraf: kişi başı yaklaşık 35–55$.' } },

      { h: { en: 'Prague, Czechia: fairytale for less', tr: 'Prag, Çekya: daha ucuza masal' } },
      { p: { en: 'Prague delivers a storybook old town at prices far below Paris or Vienna. What to see: Charles Bridge at dawn, the Astronomical Clock, Prague Castle and the riverside. What to eat: goulash in a bread bowl, svíčková and famously cheap Czech beer. Daily cost: about $45–65 per person; skip the tourist-trap main square for meals.', tr: 'Prag, Paris veya Viyana’nın çok altında fiyatlarla masal kitabı gibi bir eski şehir sunar. Ne gezilir: şafakta Karlov Köprüsü, Astronomik Saat, Prag Kalesi ve nehir kıyısı. Ne yenir: ekmek kâsesinde gulaş, svíčková ve ünlü ucuz Çek birası. Günlük masraf: kişi başı yaklaşık 45–65$; yemek için turist tuzağı ana meydanı atla.' } },

      { h: { en: 'Lisbon, Portugal: best value in the west', tr: 'Lizbon, Portekiz: batının en iyi değeri' } },
      { p: { en: 'Lisbon is the cheapest of the big Western-European capitals, with hills, trams and ocean light. What to see: the Alfama lanes, Tram 28, Belém’s tower and monastery, a day trip to Sintra. What to eat: pastéis de nata, grilled sardines and bacalhau. Daily cost: about $60–90 per person. Note: Portugal is in the Schengen area, so Turkish citizens need a visa in advance.', tr: 'Lizbon, tepeleri, tramvayları ve okyanus ışığıyla büyük Batı Avrupa başkentlerinin en ucuzu. Ne gezilir: Alfama sokakları, 28 numaralı tramvay, Belém kulesi ve manastırı, Sintra’ya günübirlik tur. Ne yenir: pastéis de nata, ızgara sardalya ve bacalhau. Günlük masraf: kişi başı yaklaşık 60–90$. Not: Portekiz Schengen bölgesinde, bu yüzden Türk vatandaşları önceden vize almalı.' } },

      { h: { en: 'City breaks compared', tr: 'Şehir kaçamakları karşılaştırması' } },
      { table: {
        en: {
          head: ['City', 'Daily cost / person', 'Entry', 'Best for'],
          rows: [
            ['Tirana (Albania)', '$35–55', 'Visa-free', 'Cheapest, under the radar'],
            ['Prague (Czechia)', '$45–65', 'Schengen visa', 'Fairytale old town'],
            ['Lisbon (Portugal)', '$60–90', 'Schengen visa', 'Best value in the west'],
          ],
        },
        tr: {
          head: ['Şehir', 'Günlük / kişi', 'Giriş', 'En uygun'],
          rows: [
            ['Tiran (Arnavutluk)', '35–55$', 'Vizesiz', 'En ucuz, radar altında'],
            ['Prag (Çekya)', '45–65$', 'Schengen vizesi', 'Masal gibi eski şehir'],
            ['Lizbon (Portekiz)', '60–90$', 'Schengen vizesi', 'Batının en iyi değeri'],
          ],
        },
      } },

      { h: { en: 'How do you keep a city weekend cheap?', tr: 'Şehir hafta sonunu nasıl ucuza getirirsin?' } },
      { p: { en: 'Book the flight early, stay a short walk from the centre rather than on the main square, eat where locals eat, and use day transit passes. A visa-free city (like Tirana) also saves the Schengen fee and wait. Enter your budget into our calculator to see how many nights each city gives you.', tr: 'Uçağı erken al, ana meydan yerine merkeze yürüme mesafesinde kal, yerlilerin yediği yerde ye ve günlük ulaşım kartı kullan. Vizesiz bir şehir (Tiran gibi) ayrıca Schengen ücreti ve beklemesini de kurtarır. Bütçeni hesaplayıcımıza gir, her şehrin sana kaç gece verdiğini gör.' } },
      { links: {
        en: [
          { href: '/go/albania/', text: 'Calculate your Tirana (Albania) city break' },
          { href: '/go/czechia/', text: 'Calculate your Prague (Czechia) city break' },
          { href: '/go/portugal/', text: 'Calculate your Lisbon (Portugal) city break' },
          { href: '/blog/visa-free-turkish-passport/', text: 'Easy-entry countries for Turkish passport holders' },
        ],
        tr: [
          { href: '/go/albania/', text: 'Tiran (Arnavutluk) şehir kaçamağını hesapla' },
          { href: '/go/czechia/', text: 'Prag (Çekya) şehir kaçamağını hesapla' },
          { href: '/go/portugal/', text: 'Lizbon (Portekiz) şehir kaçamağını hesapla' },
          { href: '/blog/visa-free-turkish-passport/', text: 'Türk pasaportuyla kolay girilen ülkeler' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'What is the cheapest city break in Europe from Türkiye?', a: 'Tirana (Albania) is the cheapest and visa-free, at roughly $35–55 per person a day, making it the easiest low-cost European weekend.' },
          { q: 'Which cheap European cities are visa-free for Turkish citizens?', a: 'Tirana (Albania) and the wider Balkans are visa-free. Prague and Lisbon are in the Schengen area, so they need a visa arranged in advance.' },
          { q: 'How many days do I need for a European city break?', a: 'Two to four nights is ideal for one city. Fly out early and keep daily costs in check; the calculator shows exactly how many nights your budget covers in each city.' },
        ],
        tr: [
          { q: 'Türkiye’den Avrupa’nın en ucuz şehir kaçamağı hangisi?', a: 'Tiran (Arnavutluk) en ucuzu ve vizesiz, günlük kişi başı kabaca 35–55$ — en kolay düşük bütçeli Avrupa hafta sonu.' },
          { q: 'Hangi ucuz Avrupa şehirleri Türk vatandaşına vizesiz?', a: 'Tiran (Arnavutluk) ve genel olarak Balkanlar vizesiz. Prag ve Lizbon Schengen bölgesinde, bu yüzden önceden vize gerekir.' },
          { q: 'Avrupa şehir kaçamağı için kaç gün gerekir?', a: 'Bir şehir için 2–4 gece idealdir. Erken uç ve günlük masrafı kontrol et; hesaplayıcı bütçenin her şehirde tam kaç gece karşıladığını gösterir.' },
        ],
      } },
    ],
  },
  {
    slug: 'where-to-go-school-break-from-turkiye-2026-12-10',
    slugTr: 'somestr-tatilinde-cocuklarla-nereye-gidilir',
    date: '2026-12-10',
    title: { en: 'Where to Go on the School Break from Türkiye with Kids', tr: 'Sömestr Tatilinde Çocuklarla Nereye Gidilir' },
    desc: {
      en: 'Where to go on the school break from Türkiye with kids: Dubai, Spain and Italy compared — family sights, what to eat, daily costs and how to budget a family trip.',
      tr: 'Sömestr tatilinde çocuklarla nereye gidilir: Dubai, İspanya ve İtalya karşılaştırması — çocuk dostu yerler, ne yenir, günlük masraf ve aile bütçesi nasıl planlanır.',
    },
    blocks: [
      { p: { en: 'The best places to go on the school break from Türkiye with kids are Dubai, Spain and Italy — each mixes easy logistics, family-friendly sights and food children actually eat. Dubai is the sunny theme-park pick, Spain balances city and beach, and Italy turns history into an adventure. Below we compare family sights, food and the daily cost per person.', tr: 'Sömestr tatilinde çocuklarla gidilecek en iyi yerler Dubai, İspanya ve İtalya’dır — her biri kolay ulaşımı, çocuk dostu yerleri ve çocukların gerçekten yediği yemekleri birleştirir. Dubai güneşli tema-park seçeneği, İspanya şehir ve plajı dengeler, İtalya ise tarihi bir maceraya çevirir. Aşağıda çocuk dostu yerleri, yemeği ve kişi başı günlük masrafı karşılaştırdık.' } },

      { h: { en: 'Where should families go on the winter school break?', tr: 'Aileler sömestr tatilinde nereye gitmeli?' } },
      { p: { en: 'For guaranteed sun and theme parks, Dubai wins; for a mix of culture, parks and mild weather, Spain; for an older child who likes history, Italy. The flight plus a family of four is the budget driver, so a short flight and an apartment (not two hotel rooms) make the biggest difference.', tr: 'Garantili güneş ve tema parkları için Dubai kazanır; kültür, park ve ılıman hava karışımı için İspanya; tarihi seven büyük çocuk için İtalya. Dört kişilik aile + uçak bütçeyi belirler, bu yüzden kısa uçuş ve (iki otel odası yerine) bir daire en büyük farkı yaratır.' } },

      { h: { en: 'Dubai with kids: theme parks and beaches', tr: 'Çocuklarla Dubai: tema parkları ve plajlar' } },
      { p: { en: 'Visa-free and warm in winter, Dubai is built for families. What to see/do: the aquarium at Dubai Mall, a dune-safari afternoon, the free Dubai Fountain show, and a beach day at Kite Beach with a cheap metro ride there. What to eat: shawarma wraps, mild biryani and plenty of familiar fast food for picky eaters. Daily cost: about $55–85 per person; apartments and the metro keep a family trip down.', tr: 'Vizesiz ve kışın sıcak olan Dubai aileler için kurulmuş gibidir. Ne yapılır: Dubai Mall’daki akvaryum, öğleden sonra çöl safarisi, ücretsiz Dubai Fıskiyesi gösterisi ve ucuz metroyla Kite Beach’te plaj günü. Ne yenir: şavarma dürüm, acısız biryani ve seçici çocuklar için bol tanıdık fast food. Günlük masraf: kişi başı yaklaşık 55–85$; daireler ve metro aile masrafını düşürür.' } },

      { h: { en: 'Spain with kids: city meets beach', tr: 'Çocuklarla İspanya: şehir ve plaj bir arada' } },
      { p: { en: 'Spain is mild in winter and endlessly family-friendly. What to see/do: Barcelona’s aquarium and Park Güell, a FC Barcelona or football stadium tour, playgrounds and plazas everywhere, and the science museums in Valencia. What to eat: tortilla, churros con chocolate, and simple grilled chicken or paella kids love. Daily cost: about $60–95 per person. Note: Spain is Schengen, so Turkish citizens need a visa in advance.', tr: 'İspanya kışın ılıman ve sonsuz derecede aile dostudur. Ne yapılır: Barselona’da akvaryum ve Park Güell, bir FC Barcelona/stadyum turu, her yerde oyun alanları ve meydanlar, Valencia’da bilim müzeleri. Ne yenir: tortilla, churros con chocolate ve çocukların sevdiği sade ızgara tavuk ya da paella. Günlük masraf: kişi başı yaklaşık 60–95$. Not: İspanya Schengen, bu yüzden Türk vatandaşları önceden vize almalı.' } },

      { h: { en: 'Italy with kids: history as an adventure', tr: 'Çocuklarla İtalya: macera gibi tarih' } },
      { p: { en: 'For a slightly older child, Italy makes history exciting. What to see/do: the Colosseum and a gelato walk in Rome, the canals and a boat ride in Venice, pizza-making near Naples. What to eat: pizza margherita, pasta and endless gelato — the easiest kids’ menu in Europe. Daily cost: about $65–100 per person. Italy is Schengen, so plan the visa ahead.', tr: 'Biraz daha büyük bir çocuk için İtalya tarihi heyecanlı kılar. Ne yapılır: Roma’da Kolezyum ve dondurma yürüyüşü, Venedik’te kanallar ve tekne turu, Napoli yakınında pizza yapımı. Ne yenir: pizza margherita, makarna ve bitmeyen dondurma — Avrupa’nın en kolay çocuk menüsü. Günlük masraf: kişi başı yaklaşık 65–100$. İtalya Schengen, vizeyi önceden planla.' } },

      { h: { en: 'Family destinations compared', tr: 'Aile rotaları karşılaştırması' } },
      { table: {
        en: {
          head: ['Destination', 'Daily cost / person', 'Entry', 'Best for'],
          rows: [
            ['Dubai (UAE)', '$55–85', 'Visa-free', 'Theme parks, winter sun'],
            ['Spain', '$60–95', 'Schengen visa', 'City + beach, mild weather'],
            ['Italy', '$65–100', 'Schengen visa', 'History, easy kids’ food'],
          ],
        },
        tr: {
          head: ['Rota', 'Günlük / kişi', 'Giriş', 'En uygun'],
          rows: [
            ['Dubai (BAE)', '55–85$', 'Vizesiz', 'Tema parkları, kış güneşi'],
            ['İspanya', '60–95$', 'Schengen vizesi', 'Şehir + plaj, ılıman hava'],
            ['İtalya', '65–100$', 'Schengen vizesi', 'Tarih, kolay çocuk yemeği'],
          ],
        },
      } },

      { h: { en: 'How do you budget a family school-break trip?', tr: 'Aile sömestr tatili bütçesi nasıl yapılır?' } },
      { p: { en: 'Count per person, not per couple: multiply the daily cost by everyone, then add the four flights and visas up front. Choosing an apartment over two hotel rooms, cooking breakfast, and using city transit cards saves the most. Enter your family budget into our calculator to see how many days it covers at each destination.', tr: 'Çift başına değil kişi başına hesapla: günlük masrafı herkesle çarp, sonra dört uçak ve vizeyi baştan ekle. İki otel odası yerine daire seçmek, kahvaltıyı evde yapmak ve şehir ulaşım kartı kullanmak en çok tasarruf ettirir. Aile bütçeni hesaplayıcımıza gir, her rotada kaç gün yettiğini gör.' } },
      { links: {
        en: [
          { href: '/go/united-arab-emirates/', text: 'Calculate your Dubai family trip budget' },
          { href: '/go/spain/', text: 'Calculate your Spain family trip budget' },
          { href: '/go/italy/', text: 'Calculate your Italy family trip budget' },
          { href: '/blog/best-time-to-travel/', text: 'Best time to travel: a season guide' },
        ],
        tr: [
          { href: '/go/united-arab-emirates/', text: 'Dubai aile tatili bütçeni hesapla' },
          { href: '/go/spain/', text: 'İspanya aile tatili bütçeni hesapla' },
          { href: '/go/italy/', text: 'İtalya aile tatili bütçeni hesapla' },
          { href: '/blog/best-time-to-travel/', text: 'En iyi seyahat zamanı: sezon rehberi' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'Where is the cheapest family trip from Türkiye on the school break?', a: 'Dubai is often the best value for a family because it is visa-free, warm in winter, and easy to do cheaply with the metro, free attractions and an apartment — roughly $55–85 per person a day.' },
          { q: 'Do kids need their own visa for Spain or Italy?', a: 'Yes. Spain and Italy are in the Schengen area, so every traveller including children needs a visa arranged in advance. Dubai is visa-free for Turkish passport holders.' },
          { q: 'How do I keep a family trip affordable?', a: 'Book an apartment instead of two hotel rooms, travel in the week rather than the holiday peak, cook breakfast, and use city transit passes. The calculator shows how many days your total family budget buys.' },
        ],
        tr: [
          { q: 'Sömestr tatilinde Türkiye’den en ucuz aile tatili nerede?', a: 'Dubai aile için genelde en iyi değerdir: vizesiz, kışın sıcak ve metro, ücretsiz etkinlikler ve daireyle ucuza yapılabilir — günlük kişi başı kabaca 55–85$.' },
          { q: 'İspanya veya İtalya için çocukların da vizesi gerekir mi?', a: 'Evet. İspanya ve İtalya Schengen bölgesinde, bu yüzden çocuklar dâhil her yolcunun önceden alınmış vizesi olmalı. Dubai Türk pasaportuna vizesizdir.' },
          { q: 'Aile tatilini nasıl uygun tutarım?', a: 'İki otel odası yerine daire al, tatil zirvesi yerine hafta içi git, kahvaltıyı evde yap ve şehir ulaşım kartı kullan. Hesaplayıcı toplam aile bütçenin kaç gün aldığını gösterir.' },
        ],
      } },
    ],
  },
  {
    slug: 'japan-on-a-budget-from-turkiye-2026-12-10',
    slugTr: 'butceyle-japonya-turkiyeden',
    date: '2026-12-10',
    title: { en: 'Japan on a Budget from Türkiye: Tokyo, Kyoto, Osaka', tr: 'Bütçeyle Japonya: Türkiye’den Tokyo, Kyoto, Osaka' },
    desc: {
      en: 'Japan on a budget from Türkiye is doable: Tokyo, Kyoto and Osaka compared — what to see, what to eat, daily costs and how to save on trains and food.',
      tr: 'Bütçeyle Japonya Türkiye’den mümkün: Tokyo, Kyoto ve Osaka karşılaştırması — ne gezilir, ne yenir, günlük masraf ve tren ile yemekte nasıl tasarruf edilir.',
    },
    blocks: [
      { p: { en: 'Japan on a budget from Türkiye is absolutely doable: plan on roughly $70–100 a day per person across Tokyo, Kyoto and Osaka, plus the flight. The secret is cheap, incredible food (a bowl of ramen costs a few dollars), free temples and parks, and smart train passes. Below we compare the three cities — what to see, what to eat and the daily cost.', tr: 'Bütçeyle Japonya Türkiye’den kesinlikle mümkün: Tokyo, Kyoto ve Osaka genelinde kişi başı günlük kabaca 70–100$ artı uçak hesapla. Sır şu: ucuz ve inanılmaz yemek (bir kâse ramen birkaç dolar), ücretsiz tapınaklar ve parklar ve akıllı tren kartları. Aşağıda üç şehri karşılaştırdık — ne gezilir, ne yenir ve günlük masraf.' } },

      { h: { en: 'Is Japan expensive for Turkish travellers?', tr: 'Japonya Türk gezginler için pahalı mı?' } },
      { p: { en: 'Less than people think. The flight and trains are the big costs; food and sightseeing are cheap. A filling meal is often $5–9, many temples and gardens are free or a dollar or two, and a 7-day stay spread over Tokyo, Kyoto and Osaka keeps the long flight worthwhile. Turkish passport holders can visit Japan visa-free for short tourism.', tr: 'Sanıldığından az. Uçak ve trenler büyük masraf; yemek ve gezme ucuz. Doyurucu bir öğün çoğu zaman 5–9$, birçok tapınak ve bahçe ücretsiz ya da bir-iki dolar ve Tokyo, Kyoto, Osaka’ya yayılan 7 günlük kalış uzun uçuşu değerli kılar. Türk pasaportu sahipleri kısa turizm için Japonya’ya vizesiz gidebilir.' } },

      { h: { en: 'Tokyo: neon city on the cheap', tr: 'Tokyo: ucuza neon şehri' } },
      { p: { en: 'What to see/do: the Shibuya crossing and Shinjuku nightlife, the Senso-ji temple in Asakusa (free), the Meiji shrine and its park, and the views from the free Metropolitan Government observatory. What to eat: ramen, conveyor-belt sushi, and convenience-store onigiri that are genuinely good. Daily cost: about $75–105 per person. Save with a prepaid Suica card and capsule or business hotels.', tr: 'Ne yapılır: Shibuya geçidi ve Shinjuku gece hayatı, Asakusa’da Senso-ji tapınağı (ücretsiz), Meiji tapınağı ve parkı, ücretsiz Metropolitan Government seyir terasından manzara. Ne yenir: ramen, dönen bantlı suşi ve gerçekten güzel marketlerdeki onigiri. Günlük masraf: kişi başı yaklaşık 75–105$. Suica kartı ve kapsül/iş otelleriyle tasarruf et.' } },

      { h: { en: 'Kyoto: temples, mostly free', tr: 'Kyoto: tapınaklar, çoğu ücretsiz' } },
      { p: { en: 'What to see/do: the Fushimi Inari shrine with its thousands of red gates (free), the Arashiyama bamboo grove (free), Gion’s old streets, and a handful of paid temples worth the few dollars. What to eat: udon, yudofu (tofu hot pot) and matcha sweets. Daily cost: about $70–95 per person. Kyoto is a short, cheap train from Osaka, so pair them.', tr: 'Ne yapılır: binlerce kırmızı kapısıyla Fushimi Inari tapınağı (ücretsiz), Arashiyama bambu ormanı (ücretsiz), Gion’un eski sokakları ve birkaç dolara değen birkaç ücretli tapınak. Ne yenir: udon, yudofu (tofu güveç) ve matcha tatlıları. Günlük masraf: kişi başı yaklaşık 70–95$. Kyoto, Osaka’ya kısa ve ucuz bir tren mesafesinde, ikisini birleştir.' } },

      { h: { en: 'Osaka: Japan’s street-food capital', tr: 'Osaka: Japonya’nın sokak-yemeği başkenti' } },
      { p: { en: 'What to see/do: the neon of Dotonbori, Osaka Castle and its park, and a day trip to the deer park of nearby Nara. What to eat: takoyaki (octopus balls), okonomiyaki (savoury pancake) and kushikatsu — Osaka is where you eat cheap and brilliantly. Daily cost: about $65–90 per person, usually the cheapest of the three.', tr: 'Ne yapılır: Dotonbori’nin neonları, Osaka Kalesi ve parkı, yakındaki Nara’nın geyik parkına günübirlik tur. Ne yenir: takoyaki (ahtapot topları), okonomiyaki (tuzlu krep) ve kushikatsu — Osaka ucuz ve harika yediğin yer. Günlük masraf: kişi başı yaklaşık 65–90$, genelde üçünün en ucuzu.' } },

      { h: { en: 'Tokyo vs Kyoto vs Osaka: a quick comparison', tr: 'Tokyo, Kyoto ve Osaka: hızlı karşılaştırma' } },
      { table: {
        en: {
          head: ['City', 'Daily cost / person', 'Known for', 'Budget tip'],
          rows: [
            ['Tokyo', '$75–105', 'Neon city, nightlife', 'Suica card + capsule hotels'],
            ['Kyoto', '$70–95', 'Temples, old streets', 'Most shrines are free'],
            ['Osaka', '$65–90', 'Street food', 'Eat at stalls in Dotonbori'],
          ],
        },
        tr: {
          head: ['Şehir', 'Günlük / kişi', 'Ünlü olduğu', 'Bütçe ipucu'],
          rows: [
            ['Tokyo', '75–105$', 'Neon şehir, gece hayatı', 'Suica kartı + kapsül otel'],
            ['Kyoto', '70–95$', 'Tapınaklar, eski sokaklar', 'Tapınakların çoğu ücretsiz'],
            ['Osaka', '65–90$', 'Sokak yemeği', 'Dotonbori’de tezgâhta ye'],
          ],
        },
      } },

      { h: { en: 'How do you save money in Japan?', tr: 'Japonya’da nasıl tasarruf edilir?' } },
      { p: { en: 'Eat at ramen shops, conveyor sushi and convenience stores; sleep in business or capsule hotels; use IC cards (Suica/ICOCA) and compare a rail pass against point-to-point tickets for your route; and lean on the many free temples, shrines and parks. Enter your budget into our calculator to see how many days Japan gives you after the flight.', tr: 'Ramen dükkânları, bantlı suşi ve marketlerde ye; iş veya kapsül otellerde kal; IC kart (Suica/ICOCA) kullan ve rotana göre rail pass ile tekli bileti karşılaştır; ve bol sayıda ücretsiz tapınak, türbe ve parka yaslan. Bütçeni hesaplayıcımıza gir, uçaktan sonra Japonya’nın sana kaç gün verdiğini gör.' } },
      { links: {
        en: [
          { href: '/go/japan/', text: 'Calculate your Japan trip budget and length' },
          { href: '/blog/best-time-to-travel/', text: 'Best time to travel: a season guide' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Cheapest countries to travel from Türkiye' },
        ],
        tr: [
          { href: '/go/japan/', text: 'Japonya tatil bütçeni ve süreni hesapla' },
          { href: '/blog/best-time-to-travel/', text: 'En iyi seyahat zamanı: sezon rehberi' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Türkiye’den en ucuz gidilecek ülkeler' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'Can you visit Japan on a budget from Türkiye?', a: 'Yes. After the flight, Japan runs about $70–100 per person a day across Tokyo, Kyoto and Osaka, thanks to cheap food, free temples and smart train passes.' },
          { q: 'Do Turkish citizens need a visa for Japan?', a: 'Turkish passport holders can visit Japan visa-free for short tourist stays. Always confirm the current rule and allowed duration on the official source before booking.' },
          { q: 'What is the cheapest Japanese city to visit?', a: 'Osaka is usually the cheapest of the three, especially for food, at roughly $65–90 per person a day. Pair it with nearby Kyoto to save on trains.' },
        ],
        tr: [
          { q: 'Türkiye’den bütçeyle Japonya’ya gidilir mi?', a: 'Evet. Uçaktan sonra Japonya, ucuz yemek, ücretsiz tapınaklar ve akıllı tren kartları sayesinde Tokyo, Kyoto ve Osaka genelinde kişi başı günlük kabaca 70–100$ tutar.' },
          { q: 'Japonya için Türk vatandaşına vize gerekli mi?', a: 'Türk pasaportu sahipleri kısa turistik kalışlarda Japonya’ya vizesiz gidebilir. Rezervasyondan önce güncel kuralı ve izin verilen süreyi resmi kaynaktan mutlaka teyit et.' },
          { q: 'En ucuz Japon şehri hangisi?', a: 'Üçünün genelde en ucuzu, özellikle yemekte, günlük kişi başı kabaca 65–90$ ile Osaka’dır. Trenden tasarruf için yakındaki Kyoto ile birleştir.' },
        ],
      } },
    ],
  },
  {
    slug: 'schengen-cascade-visa-turkish-citizens-2026-12-11',
    slugTr: 'schengen-kademeli-vize-turk-vatandaslari',
    date: '2026-12-11',
    title: { en: 'Schengen Cascade Visa for Turkish Citizens: Longer Multi-Entry Visas Explained', tr: 'Türk Vatandaşlarına Schengen Kademeli Vize: Uzun Süreli Çok Girişli Vize' },
    desc: {
      en: 'The Schengen cascade visa for Turkish citizens lets frequent travellers earn 1-, 3- and 5-year multiple-entry visas. Who qualifies, how the ladder works and what to check before you apply.',
      tr: 'Türk vatandaşlarına Schengen kademeli vize, sık seyahat edenlere 1, 3 ve 5 yıllık çok girişli vize imkânı tanır. Kimler hak kazanır, kademe nasıl işler ve başvurmadan önce neye bakmalı?',
    },
    blocks: [
      { p: { en: 'The Schengen cascade visa for Turkish citizens is a set of more favourable rules that let travellers with a clean visa history receive longer multiple-entry visas — first one year, then three years, then five. The European Commission adopted the rules on 15 July 2025 (Commission Implementing Decision C(2025) 4694), published by the European Commission’s Migration and Home Affairs department and the EU Delegation to Türkiye. Rules change and every application is assessed case by case, so always confirm the current terms with the consulate you apply to before you book anything.', tr: 'Türk vatandaşlarına Schengen kademeli vize, temiz bir vize geçmişi olan gezginlerin daha uzun süreli çok girişli vize almasını sağlayan kolaylaştırıcı kurallar bütünüdür — önce bir yıl, sonra üç, sonra beş yıl. Avrupa Komisyonu kuralları 15 Temmuz 2025’te kabul etti (Komisyon Uygulama Kararı C(2025) 4694); kurallar Avrupa Komisyonu Göç ve İçişleri birimi ile AB’nin Türkiye Delegasyonu tarafından yayımlandı. Kurallar değişebilir ve her başvuru ayrı değerlendirilir; bu yüzden rezervasyon yapmadan önce başvuracağın konsolosluktan güncel şartları mutlaka teyit et.' } },

      { h: { en: 'What is the Schengen cascade visa for Turkish citizens?', tr: 'Schengen kademeli vize nedir?' } },
      { p: { en: 'It is a “ladder”: the more good visa history you build, the longer the next visa can be. In short, a Turkish national who has lawfully used two Schengen visas within the previous three years can be issued a one-year multiple-entry visa; using that correctly can lead to a three-year visa, and then a five-year one. It does not make the Schengen area visa-free — you still apply and are assessed — but it can save frequent travellers from starting from scratch every trip.', tr: 'Bu bir “merdiven”: iyi vize geçmişin arttıkça bir sonraki vizen daha uzun olabilir. Kısaca, son üç yıl içinde iki Schengen vizesini kurallara uygun kullanmış bir Türk vatandaşına bir yıllık çok girişli vize verilebilir; bunu düzgün kullanmak üç yıllık, ardından beş yıllık vizeye yol açabilir. Bu, Schengen’i vizesiz yapmaz — yine başvurur ve değerlendirilirsin — ama sık seyahat edenleri her seferinde sıfırdan başlamaktan kurtarabilir.' } },

      { h: { en: 'Who qualifies for the longer visas?', tr: 'Uzun vizeye kimler hak kazanır?' } },
      { list: {
        en: ['Turkish nationals residing in Türkiye who apply in Türkiye.', 'An established, positive travel history — previous visas used lawfully, with no overstays or breaches.', 'The rule is not automatic: consulates still assess each case and exceptions apply.', 'Some groups (for example truck drivers) are reported to be outside the scheme.'],
        tr: ['Türkiye’de ikamet eden ve Türkiye’de başvuran Türk vatandaşları.', 'Yerleşik, olumlu bir seyahat geçmişi — önceki vizelerin kurala uygun kullanılmış, kaçak kalma ya da ihlal olmaması.', 'Kural otomatik değildir: konsolosluklar yine her başvuruyu değerlendirir ve istisnalar vardır.', 'Bazı gruplar (örneğin tır şoförleri) kapsam dışında bildirilmektedir.'],
      } },

      { h: { en: 'How does the visa ladder work?', tr: 'Vize kademesi nasıl işler?' } },
      { table: {
        en: {
          head: ['Stage', 'Possible visa length', 'Typical condition'],
          rows: [
            ['Early visas', 'Short, for the trip', 'Little or no history yet'],
            ['After 2 visas used lawfully in 3 years', '1-year multiple-entry', 'Positive travel record'],
            ['Next step', '3-year multiple-entry', 'The 1-year visa used correctly'],
            ['Then', '5-year multiple-entry', 'The 3-year visa used correctly'],
          ],
        },
        tr: {
          head: ['Aşama', 'Olası vize süresi', 'Tipik koşul'],
          rows: [
            ['İlk vizeler', 'Kısa, geziye özel', 'Henüz az ya da hiç geçmiş yok'],
            ['3 yılda kurala uygun 2 vize sonrası', '1 yıl çok girişli', 'Olumlu seyahat geçmişi'],
            ['Sonraki adım', '3 yıl çok girişli', '1 yıllık vize düzgün kullanılmış'],
            ['Ardından', '5 yıl çok girişli', '3 yıllık vize düzgün kullanılmış'],
          ],
        },
      } },

      { h: { en: 'What does this change for your trips?', tr: 'Tatillerin için ne değişir?' } },
      { p: { en: 'A long multiple-entry visa means you can plan several European city breaks over a year or more without a fresh application each time — a weekend in Prague now, Italy in spring, Spain in summer. Remember the 90/180 rule still applies: a short-stay visa lets you spend at most 90 days in any 180-day period across the whole Schengen area, and travel insurance is still required. The visa saves paperwork and fees over time; it does not change how long you may stay.', tr: 'Uzun süreli çok girişli vize, bir yıl ya da daha uzun sürede her seferinde yeni başvuru yapmadan birkaç Avrupa şehir kaçamağı planlayabilmen demek — şimdi Prag’da hafta sonu, ilkbaharda İtalya, yazın İspanya. 90/180 kuralının hâlâ geçerli olduğunu unutma: kısa süreli vize, tüm Schengen alanında herhangi bir 180 günde en fazla 90 gün kalmanı sağlar ve seyahat sigortası yine zorunludur. Vize zamanla evrak ve ücretten tasarruf ettirir; kalış süreni değiştirmez.' } },

      { h: { en: 'Important: verify before you apply', tr: 'Önemli: başvurmadan önce teyit et' } },
      { p: { en: 'This article summarises the European Commission’s announcement of 29 July 2025 and the decision of 15 July 2025, as published by the European Commission (Migration and Home Affairs) and the EU Delegation to Türkiye. Visa practice can differ by consulate and change over time, so before you apply or book, confirm the current rules on the official website of the consulate or embassy you will apply to.', tr: 'Bu yazı, Avrupa Komisyonu’nun 29 Temmuz 2025 duyurusunu ve 15 Temmuz 2025 tarihli kararını, Avrupa Komisyonu (Göç ve İçişleri) ile AB’nin Türkiye Delegasyonu’nun yayımladığı şekliyle özetler. Vize uygulaması konsolosluğa göre değişebilir ve zamanla güncellenebilir; bu yüzden başvurmadan ya da rezervasyon yapmadan önce güncel kuralları başvuracağın konsolosluğun veya büyükelçiliğin resmi sitesinden teyit et.' } },

      { links: {
        en: [
          { href: '/go/germany/', text: 'Plan a Germany trip budget and length' },
          { href: '/go/italy/', text: 'Calculate an Italy trip on your budget' },
          { href: '/blog/cheapest-city-breaks-in-europe-from-turkiye-2026-12-09/', text: 'Cheapest city breaks in Europe from Türkiye' },
        ],
        tr: [
          { href: '/go/germany/', text: 'Almanya tatil bütçeni ve süreni hesapla' },
          { href: '/go/italy/', text: 'İtalya tatilini bütçene göre hesapla' },
          { href: '/blog/cheapest-city-breaks-in-europe-from-turkiye-2026-12-09/', text: 'Türkiye’den Avrupa’nın en ucuz şehir kaçamakları' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'Does the Schengen cascade visa make travel visa-free for Turkish citizens?', a: 'No. You still apply for and are granted a Schengen visa; the cascade rule only lets travellers with a positive history receive longer multiple-entry visas (1, 3 or 5 years). Entry is never guaranteed and each case is assessed.' },
          { q: 'How many Schengen visas do I need before I can get a one-year visa?', a: 'According to the EU Delegation to Türkiye, a traveller who has lawfully used two Schengen visas within the previous three years can be issued a one-year multiple-entry visa, provided the usual conditions are met.' },
          { q: 'When did the new rules start?', a: 'The European Commission adopted the decision on 15 July 2025 and announced the new rules on 29 July 2025. Confirm the current terms with your consulate, as practice can change.' },
          { q: 'Can I stay in Europe as long as I want with a 5-year visa?', a: 'No. A long multiple-entry short-stay visa still follows the 90/180 rule — at most 90 days in any 180-day period across the Schengen area.' },
        ],
        tr: [
          { q: 'Schengen kademeli vize, Türk vatandaşları için seyahati vizesiz mi yapar?', a: 'Hayır. Yine Schengen vizesine başvurur ve vize sana verilir; kademe kuralı sadece olumlu geçmişi olan gezginlere daha uzun süreli çok girişli vize (1, 3 ya da 5 yıl) imkânı tanır. Giriş hiçbir zaman garanti değildir ve her başvuru ayrı değerlendirilir.' },
          { q: 'Bir yıllık vize için kaç Schengen vizesi gerekir?', a: 'AB’nin Türkiye Delegasyonu’na göre, son üç yılda iki Schengen vizesini kurala uygun kullanmış bir gezgine, olağan şartları sağladığı takdirde bir yıllık çok girişli vize verilebilir.' },
          { q: 'Yeni kurallar ne zaman başladı?', a: 'Avrupa Komisyonu kararı 15 Temmuz 2025’te kabul etti ve yeni kuralları 29 Temmuz 2025’te duyurdu. Uygulama değişebileceği için güncel şartları konsolosluğundan teyit et.' },
          { q: '5 yıllık vizeyle Avrupa’da istediğim kadar kalabilir miyim?', a: 'Hayır. Uzun süreli çok girişli kısa-kalış vizesi yine 90/180 kuralına tabidir — Schengen alanında herhangi bir 180 günde en fazla 90 gün.' },
        ],
      } },
    ],
  },
  {
    slug: 'dubai-on-a-budget-from-turkiye-2026-12-11',
    slugTr: 'butceyle-dubai-turkiyeden',
    date: '2026-12-11',
    title: { en: 'Dubai on a Budget from Türkiye: What to See, Eat and Spend', tr: 'Bütçeyle Dubai: Türkiye’den Ne Gezilir, Ne Yenir, Ne Harcanır' },
    desc: {
      en: 'Dubai on a budget from Türkiye is possible: free beaches and Old Dubai, cheap shawarma, and a clear daily cost. What to see, what to eat and how many days your budget lasts.',
      tr: 'Bütçeyle Dubai Türkiye’den mümkün: ücretsiz plajlar ve Eski Dubai, ucuz şavarma ve net bir günlük masraf. Ne gezilir, ne yenir ve bütçen kaç gün yeter?',
    },
    blocks: [
      { p: { en: 'Dubai on a budget from Türkiye is easier than its glossy reputation suggests: plan on roughly $55–90 a day per person if you stay in Old Dubai, ride the cheap metro, eat shawarma and enjoy the free beaches, plus the flight. The big-ticket towers and brunches are optional. Below is what to see, what to eat and a realistic daily cost — then use the calculator for your own dates and budget.', tr: 'Bütçeyle Dubai Türkiye’den, parlak ününün düşündürdüğünden kolaydır: Eski Dubai’de kalır, ucuz metroyu kullanır, şavarma yer ve ücretsiz plajların tadını çıkarırsan kişi başı günlük kabaca 55–90$ artı uçak hesapla. Pahalı kuleler ve brunch’lar isteğe bağlı. Aşağıda ne gezilir, ne yenir ve gerçekçi bir günlük masraf var — sonra kendi tarihlerin ve bütçen için hesaplayıcıyı kullan.' } },

      { h: { en: 'Can you visit Dubai on a budget from Türkiye?', tr: 'Türkiye’den bütçeyle Dubai’ye gidilir mi?' } },
      { p: { en: 'Yes. The flight from Istanbul is short (about 4–5 hours) and food, transport and many sights are affordable if you skip the five-star extras. Turkish passport holders can generally enter the UAE for short tourist stays without a visa in advance, but entry rules change — always confirm the current rule and allowed duration on the official UAE source before you book.', tr: 'Evet. İstanbul’dan uçuş kısa (yaklaşık 4–5 saat); beş yıldızlı ekstraları atlarsan yemek, ulaşım ve birçok gezi uygun. Türk pasaportu sahipleri genelde BAE’ye kısa turistik kalışlar için önceden vizesiz girebilir, ama giriş kuralları değişir — rezervasyondan önce güncel kuralı ve izin verilen süreyi resmi BAE kaynağından mutlaka teyit et.' } },

      { h: { en: 'What to see in Dubai without overspending', tr: 'Para saçmadan Dubai’de ne gezilir' } },
      { p: { en: 'Start in Old Dubai: wander the Al Fahidi historic district, cross Dubai Creek on an abra (traditional boat) for about a lira-cheap fare, and haggle in the Gold and Spice souks. The Dubai Mall is free to walk, and the Dubai Fountain show outside it is free every evening. Public beaches like JBR and Kite Beach cost nothing. Paid highlights — the top of the Burj Khalifa and a desert safari — are worth budgeting for once if you can.', tr: 'Eski Dubai ile başla: Al Fahidi tarihi mahallesinde dolaş, Dubai Deresi’ni abra (geleneksel tekne) ile birkaç kuruşa geç ve Altın ile Baharat çarşısında pazarlık yap. Dubai Mall’da gezmek ücretsiz, dışındaki Dubai Fıskiyesi gösterisi her akşam bedava. JBR ve Kite Beach gibi halk plajları bedava. Ücretli öne çıkanlar — Burj Khalifa’nın tepesi ve çöl safarisi — imkânın varsa bir kez bütçene koymaya değer.' } },

      { h: { en: 'What to eat in Dubai on the cheap', tr: 'Dubai’de ucuza ne yenir' } },
      { p: { en: 'Dubai’s cheap food is some of its best. A shawarma wrap is a dollar or two; a plate of biryani or Emirati machboos (spiced rice with meat) is filling and cheap in Deira. Try karak chai (strong milky tea) from a roadside cafeteria, and the legendary low-cost curries at long-running Pakistani and Indian eateries. Food courts in the malls are reasonable too. A day of eating well can stay under $15–20 per person.', tr: 'Dubai’nin ucuz yemeği en iyilerinden. Şavarma dürüm bir-iki dolar; bir tabak biryani ya da Emirati machboos (etli baharatlı pilav) Deira’da doyurucu ve ucuz. Yol kenarı kafeteryadan karak çay (koyu sütlü çay) ve köklü Pakistan–Hindistan lokantalarının efsane ucuz köri’lerini dene. AVM’lerin yemek katları da makul. İyi yenen bir gün kişi başı 15–20$ altında kalabilir.' } },

      { h: { en: 'How much does Dubai cost per day?', tr: 'Dubai günlük ne kadar tutar?' } },
      { table: {
        en: {
          head: ['Style', 'Daily cost / person', 'Where you sleep', 'A typical day'],
          rows: [
            ['Backpacker', '$55–80', 'Hostel / budget hotel in Deira', 'Old Dubai, metro, shawarma, free beach'],
            ['Comfort', '$110–160', '3–4★ near a metro stop', 'Mall + fountain show + one paid sight'],
            ['VIP', '$250+', 'Downtown or Marina hotel', 'Burj Khalifa top, desert safari, dining out'],
          ],
        },
        tr: {
          head: ['Tarz', 'Günlük / kişi', 'Nerede kalınır', 'Tipik bir gün'],
          rows: [
            ['Sırt çantalı', '55–80$', 'Deira’da hostel / ucuz otel', 'Eski Dubai, metro, şavarma, bedava plaj'],
            ['Konfor', '110–160$', 'Metroya yakın 3–4★', 'AVM + fıskiye gösterisi + bir ücretli gezi'],
            ['VIP', '250$+', 'Downtown ya da Marina oteli', 'Burj Khalifa tepe, çöl safari, dışarıda yemek'],
          ],
        },
      } },

      { h: { en: 'How do you save money in Dubai?', tr: 'Dubai’de nasıl tasarruf edilir?' } },
      { list: {
        en: ['Use the Metro and a prepaid Nol card instead of taxis.', 'Sleep in Deira or Bur Dubai, not Downtown or the Marina.', 'Build your days around free sights: beaches, the souks, the fountain show.', 'Eat where workers eat — shawarma stands, curry houses and karak cafeterias.', 'Go in the shoulder season (spring or autumn); midsummer is very hot and some outdoor fun stops.'],
        tr: ['Taksi yerine Metro ve ön ödemeli Nol kart kullan.', 'Downtown ya da Marina değil, Deira veya Bur Dubai’de kal.', 'Günlerini ücretsiz gezilere kur: plajlar, çarşılar, fıskiye gösterisi.', 'İşçilerin yediği yerde ye — şavarma tezgâhı, köri lokantası ve karak kafeterya.', 'Ara sezonda git (ilkbahar ya da sonbahar); yaz ortası çok sıcak ve bazı açık hava etkinlikleri durur.'],
      } },

      { links: {
        en: [
          { href: '/go/united-arab-emirates/', text: 'Calculate your Dubai (UAE) trip budget and length' },
          { href: '/go/qatar/', text: 'Compare a Doha (Qatar) stopover trip' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Cheapest countries to travel from Türkiye' },
        ],
        tr: [
          { href: '/go/united-arab-emirates/', text: 'Dubai (BAE) tatil bütçeni ve süreni hesapla' },
          { href: '/go/qatar/', text: 'Doha (Katar) aktarma tatilini karşılaştır' },
          { href: '/blog/cheapest-countries-from-turkiye/', text: 'Türkiye’den en ucuz gidilecek ülkeler' },
        ],
      } },

      { h: { en: 'Frequently asked questions', tr: 'Sık sorulan sorular' } },
      { faq: {
        en: [
          { q: 'Can you do Dubai on a budget from Türkiye?', a: 'Yes. Staying in Old Dubai, using the metro, eating shawarma and enjoying free beaches keeps you around $55–90 per person a day, plus the short flight from Istanbul.' },
          { q: 'Do Turkish citizens need a visa for the UAE?', a: 'Turkish passport holders can generally enter the UAE for short tourist stays without a visa in advance, but rules change. Confirm the current rule and allowed duration on the official UAE source before booking.' },
          { q: 'What is the cheapest area to stay in Dubai?', a: 'Deira and Bur Dubai (Old Dubai) are the most affordable and well connected by metro, far cheaper than Downtown or the Marina.' },
          { q: 'When is the cheapest time to visit Dubai?', a: 'The shoulder seasons (spring and autumn) balance price and comfort. Midsummer is cheapest for hotels but extremely hot; peak winter is pleasant but pricier.' },
        ],
        tr: [
          { q: 'Türkiye’den bütçeyle Dubai yapılır mı?', a: 'Evet. Eski Dubai’de kalmak, metroyu kullanmak, şavarma yemek ve ücretsiz plajların tadını çıkarmak seni kişi başı günlük 55–90$ bandında tutar, artı İstanbul’dan kısa uçuş.' },
          { q: 'BAE için Türk vatandaşına vize gerekli mi?', a: 'Türk pasaportu sahipleri genelde BAE’ye kısa turistik kalışlar için önceden vizesiz girebilir, ama kurallar değişir. Rezervasyondan önce güncel kuralı ve izin verilen süreyi resmi BAE kaynağından teyit et.' },
          { q: 'Dubai’de en ucuz kalınacak bölge neresi?', a: 'Deira ve Bur Dubai (Eski Dubai) en uygun ve metroyla iyi bağlı; Downtown ya da Marina’dan çok daha ucuz.' },
          { q: 'Dubai’ye en ucuz ne zaman gidilir?', a: 'Ara sezonlar (ilkbahar ve sonbahar) fiyat ve konforu dengeler. Yaz ortası oteller en ucuz ama aşırı sıcak; kış zirvesi keyifli ama daha pahalı.' },
        ],
      } },
    ],
  },
];

// Turkish-friendly slug fallback: map Turkish letters to ASCII, then slugify.
// Used only if a guide is missing an explicit slugTr (e.g. a future post), so
// every article always has a stable /tr/blog/ URL and no link can 404.
const slugifyTr = (s) =>
  String(s)
    .replace(/İ/g, 'i').replace(/ı/g, 'i').replace(/Ş/g, 's').replace(/ş/g, 's')
    .replace(/Ğ/g, 'g').replace(/ğ/g, 'g').replace(/Ü/g, 'u').replace(/ü/g, 'u')
    .replace(/Ö/g, 'o').replace(/ö/g, 'o').replace(/Ç/g, 'c').replace(/ç/g, 'c')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** The Turkish slug for a guide (explicit slugTr, or a stable fallback). */
export const trSlug = (g) => g.slugTr || slugifyTr(g.title.tr);

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug);
export const GUIDE_SLUGS_TR = GUIDES.map((g) => trSlug(g));
export const findGuide = (slug) => GUIDES.find((g) => g.slug === slug);
export const findGuideByTr = (slugTr) => GUIDES.find((g) => trSlug(g) === slugTr);

/** Rewrite an internal blog href to the Turkish blog tree for TR pages; /go/
 *  and external links are left untouched. */
export const localizeBlogHref = (href, lang) => {
  if (lang !== 'tr' || typeof href !== 'string') return href;
  if (href === '/blog/' || href === '/blog') return '/tr/blog/';
  const m = /^\/blog\/([^/]+)\/?$/.exec(href);
  if (!m) return href;
  const g = findGuide(m[1]);
  return g ? `/tr/blog/${trSlug(g)}/` : href;
};
