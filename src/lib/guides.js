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
];

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug);
export const findGuide = (slug) => GUIDES.find((g) => g.slug === slug);
