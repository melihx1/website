// Content for the static info pages (About / Contact / Privacy). Shared by the
// in-app React view and the build-time pre-render, so there is one source of
// truth. Each block is { h } (heading) or { p } (paragraph), bilingual.

const CONTACT_EMAIL = 'info@tatilhesap.com';

export const PAGES = {
  about: {
    slug: 'about',
    title: { en: 'About TatilHesap', tr: 'Hakkında' },
    desc: {
      en: 'What TatilHesap is, how the travel budget calculator works, and how its estimates are built.',
      tr: 'TatilHesap nedir, seyahat bütçesi hesaplayıcı nasıl çalışır ve tahminler nasıl oluşturulur.',
    },
    blocks: [
      { p: { en: 'TatilHesap is a free travel budget and trip-length calculator. Pick where you are leaving from, where you want to go and your total budget — it subtracts round-trip flights, visa, the Türkiye exit fee and travel insurance, then shows how many days you can stay in three styles: backpacker, comfort and VIP.', tr: 'TatilHesap, ücretsiz bir seyahat bütçesi ve tatil süresi hesaplayıcısıdır. Nereden kalkacağını, nereye gitmek istediğini ve toplam bütçeni seç; uçak, vize, yurt dışı çıkış harcı ve sigortayı düşüp kalan parayla kaç gün kalabileceğini ekonomik, konfor ve VIP olarak gösterir.' } },
      { h: { en: 'How it works', tr: 'Nasıl çalışır' } },
      { p: { en: 'Every amount is calculated in US dollars as the single source of truth and shown in your chosen currency using live European Central Bank reference rates (via Frankfurter), refreshed each time the page opens. Fixed costs are removed from your budget first; whatever is left is divided by the daily cost of your travel style to get the number of days.', tr: 'Tüm tutarlar tek kaynak olarak ABD doları üzerinden hesaplanır ve seçtiğin para biriminde, canlı Avrupa Merkez Bankası referans kurlarıyla (Frankfurter üzerinden) gösterilir; kurlar sayfa her açıldığında yenilenir. Önce sabit masraflar bütçeden düşülür; kalan tutar, seçtiğin tarzın günlük maliyetine bölünerek gün sayısı bulunur.' } },
      { h: { en: 'A note on accuracy', tr: 'Doğruluk notu' } },
      { p: { en: 'All figures are estimates to help you plan and compare destinations quickly. Flight prices, visa fees and local costs change constantly, so always confirm current prices and official visa rules before you book.', tr: 'Tüm rakamlar, hızlı plan yapıp ülkeleri karşılaştırman için birer tahmindir. Uçak fiyatları, vize ücretleri ve yerel masraflar sürekli değişir; bu yüzden rezervasyondan önce güncel fiyatları ve resmi vize kurallarını mutlaka teyit et.' } },
    ],
  },
  contact: {
    slug: 'contact',
    title: { en: 'Contact', tr: 'İletişim' },
    desc: {
      en: 'Get in touch with the TatilHesap team for feedback, corrections or partnership requests.',
      tr: 'Geri bildirim, düzeltme veya iş birliği için TatilHesap ekibine ulaşın.',
    },
    blocks: [
      { p: { en: 'Questions, feedback, a wrong price or a destination you would like us to add? We would love to hear from you.', tr: 'Sorular, geri bildirim, yanlış bir fiyat ya da eklenmesini istediğin bir ülke mi var? Seni duymaktan memnuniyet duyarız.' } },
      { h: { en: 'Email', tr: 'E-posta' } },
      { p: { en: `Write to us at ${CONTACT_EMAIL} and we will get back to you as soon as we can.`, tr: `Bize ${CONTACT_EMAIL} adresinden yazabilirsin; en kısa sürede dönüş yaparız.` } },
      { p: { en: 'If you are reporting an out-of-date flight price or visa fee, telling us the exact route (from → to) helps us fix it faster.', tr: 'Güncel olmayan bir uçak fiyatı ya da vize ücreti bildiriyorsan, tam rotayı (nereden → nereye) yazman düzeltmeyi hızlandırır.' } },
    ],
  },
  privacy: {
    slug: 'privacy',
    title: { en: 'Privacy Policy', tr: 'Gizlilik Politikası' },
    desc: {
      en: 'How TatilHesap handles your data: no account, calculations in your browser, and what cookies may be used.',
      tr: 'TatilHesap verilerini nasıl ele alır: hesap yok, hesaplamalar tarayıcında ve hangi çerezler kullanılabilir.',
    },
    blocks: [
      { p: { en: 'Your privacy matters. TatilHesap is designed to work without accounts and without collecting personal information.', tr: 'Gizliliğin önemli. TatilHesap, hesap açmadan ve kişisel bilgi toplamadan çalışacak şekilde tasarlandı.' } },
      { h: { en: 'What we store', tr: 'Ne saklıyoruz' } },
      { p: { en: 'Your preferences and saved trips are kept only in your own browser (localStorage) — your language, currency, theme, last route and the trips you save. This never leaves your device and we cannot see it. Clearing your browser data removes it.', tr: 'Tercihlerin ve kayıtlı gezilerin yalnızca kendi tarayıcında (localStorage) tutulur — dil, para birimi, tema, son rota ve kaydettiğin geziler. Bu veriler cihazından çıkmaz ve bizim göremediğimiz bilgilerdir. Tarayıcı verilerini temizlemek bunları siler.' } },
      { h: { en: 'External services', tr: 'Dış servisler' } },
      { p: { en: 'Exchange rates are fetched from Frankfurter (European Central Bank data). We do not send any personal data with these requests.', tr: 'Döviz kurları Frankfurter (Avrupa Merkez Bankası verisi) üzerinden alınır. Bu isteklerle hiçbir kişisel veri gönderilmez.' } },
      { h: { en: 'Visit counter', tr: 'Ziyaret sayacı' } },
      { p: { en: 'The public visit counter in the footer counts each visitor once per day. To do that we keep a one-way, salted hash of your IP address for the current day only — never the IP itself — and delete the whole list every midnight. No cookies are used for it.', tr: 'Alt kısımdaki herkese açık ziyaret sayacı her ziyaretçiyi günde bir kez sayar. Bunun için IP adresinin kendisini değil, yalnızca o güne ait tek yönlü (tuzlanmış) bir özetini tutarız ve tüm listeyi her gece yarısı sileriz. Bunun için çerez kullanılmaz.' } },
      { h: { en: 'Cookies & Google advertising', tr: 'Çerezler ve Google reklamları' } },
      { p: { en: 'This site may show ads through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. Google’s advertising cookies (such as the DoubleClick cookie) let Google and its partners show you personalised ads based on your browsing.', tr: 'Bu sitede Google AdSense üzerinden reklam gösterilebilir. Google dahil üçüncü taraf sağlayıcılar, bu siteye ve diğer sitelere yaptığın önceki ziyaretlere dayalı reklam sunmak için çerez kullanır. Google’ın reklam çerezleri (örneğin DoubleClick çerezi), Google ve iş ortaklarının gezinme geçmişine göre sana kişiselleştirilmiş reklam göstermesini sağlar.' } },
      { p: { en: 'You can turn off personalised advertising at any time in Google Ads Settings (adssettings.google.com), and opt out of other vendors’ cookies at aboutads.info. If you are in the EU, EEA or UK, non-essential advertising cookies are only set with your consent, which you can withdraw in your browser settings. For details on how Google uses data from this site, see Google’s Privacy & Terms (policies.google.com/technologies/ads).', tr: 'Kişiselleştirilmiş reklamları istediğin zaman Google Reklam Ayarları’ndan (adssettings.google.com) kapatabilir, diğer sağlayıcıların çerezlerini aboutads.info üzerinden reddedebilirsin. AB, AEA veya Birleşik Krallık’taysan, zorunlu olmayan reklam çerezleri yalnızca onayınla ayarlanır ve bu onayı tarayıcı ayarlarından geri çekebilirsin. Google’ın bu siteden gelen verileri nasıl kullandığına dair ayrıntılar için Google Gizlilik ve Şartlar sayfasına (policies.google.com/technologies/ads) bakabilirsin.' } },
      { h: { en: 'Contact', tr: 'İletişim' } },
      { p: { en: `For any privacy question, reach us at ${CONTACT_EMAIL}.`, tr: `Gizlilikle ilgili her soru için ${CONTACT_EMAIL} adresinden bize ulaşabilirsin.` } },
    ],
  },
};

export const PAGE_KEYS = Object.keys(PAGES);
