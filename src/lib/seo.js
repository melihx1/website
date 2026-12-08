// SEO content: dynamic long-tail country guide text, popular route scenarios,
// and the budget-travel FAQ (also emitted as FAQPage JSON-LD).

/**
 * Builds a keyword-rich ~160-word country budget guide, in the active language.
 * All money values are passed in already formatted for the current currency.
 */
export function countryGuide({ country, lang, originName, flight, midDaily, ecoDaily, visaText, exitFee, seasonMonths, seasonPct }) {
  const name = country.name[lang];
  const city = country.city;
  if (lang === 'tr') {
    const exitLine = exitFee
      ? ` Türkiye’den çıkışta ${exitFee} yurt dışı çıkış harcı da bütçeye eklenir.`
      : '';
    return `2026’da ${name} tatili ne kadar tutar? ${originName} kalkışlı gidiş-dönüş uçak bileti ortalama ${flight} seviyesindeyken, ${city} için vize durumu “${visaText}” olarak hesaplanır.${exitLine} Günlük yaşam masrafı sırt çantalı tarzda yaklaşık ${ecoDaily}, orta seviye konforda ise ${midDaily} civarındadır; bu tutar konaklama, yeme-içme, şehir içi ulaşım ve aktiviteleri kapsar. ${name}’de en uygun fiyatlı dönem ${seasonMonths}, bu aylarda konaklama %${seasonPct}’e kadar ucuzlayabilir. Toplam bütçenden önce sabit masrafları (uçak, vize, sigorta, varsa çıkış harcı) düşüp kalan parayı günlük masrafa bölerek kaç gün kalabileceğini net olarak görebilirsin. Grup ya da aile seyahatinde konaklama ve transfer masrafları otomatik paylaştırıldığı için kişi başı maliyet belirgin şekilde düşer. ${name} bütçe planını yukarıdaki hesaplayıcıya kendi rakamlarınla girerek anında güncelleyebilirsin.`;
  }
  const exitLine = exitFee
    ? ` Travellers departing Türkiye also add a ${exitFee} exit fee.`
    : '';
  return `How much does a trip to ${name} cost in 2026? A round-trip flight from ${originName} averages around ${flight}, while the visa status for ${city} is calculated as “${visaText}”.${exitLine} Daily spending runs about ${ecoDaily} backpacker-style and around ${midDaily} at a mid-range comfort level, covering accommodation, food and drink, local transport and activities. The best-value season in ${name} is ${seasonMonths}, when accommodation can be up to ${seasonPct}% cheaper. By subtracting the fixed costs (flight, visa, insurance and any exit fee) from your total budget and dividing the rest by the daily cost, you can see exactly how many days your money lasts. For group or family trips, accommodation and transfers are shared automatically, so the per-person cost drops noticeably. Enter your own numbers in the calculator above to update your ${name} budget plan instantly.`;
}

// Popular SEO route scenarios. Each loads settings into the calculator on click.
// originId/dest reference data ids; budgetUSD is the preset in USD.
export const POPULAR_ROUTES = [
  { id: 'tr-visafree', originId: 'TR', dest: 'GE', budgetUSD: 1000, tier: 'eco',
    title: { en: 'Türkiye → Georgia, visa-free on an ID card', tr: 'Türkiye’den vizesiz, kimlikle Gürcistan' } },
  { id: 'bg-vs-ge', originId: 'TR', dest: 'BG', budgetUSD: 1000, tier: 'mid',
    title: { en: '$1,000: Bulgaria vs. Georgia', tr: '1.000$ ile Bulgaristan vs. Gürcistan' } },
  { id: 'cheap-europe', originId: 'GLOBAL', dest: 'RS', budgetUSD: 1500, tier: 'mid',
    title: { en: 'Cheapest city break in Europe (Serbia)', tr: 'Avrupa’da en ekonomik şehir tatili (Sırbistan)' } },
  { id: 'thailand-backpack', originId: 'GLOBAL', dest: 'TH', budgetUSD: 2000, tier: 'eco',
    title: { en: 'Backpacking Thailand on $2,000', tr: '2.000$ ile sırt çantalı Tayland' } },
  { id: 'nomad-bali', originId: 'GLOBAL', dest: 'ID', budgetUSD: 4000, tier: 'mid', mode: 'living',
    title: { en: 'Living a month in Bali as a nomad', tr: 'Bali’de bir ay dijital göçebe yaşamı' } },
  { id: 'egypt-cheap', originId: 'TR', dest: 'EG', budgetUSD: 1200, tier: 'mid',
    title: { en: 'Türkiye → Egypt: pyramids on a budget', tr: 'Türkiye’den Mısır: bütçeyle piramitler' } },
];

// Budget-travel FAQ, surfaced on the page and as FAQPage structured data.
export const SEO_FAQ = {
  en: [
    ['Where can I travel abroad cheaply?', 'Georgia, Bulgaria, Serbia, Egypt and Thailand consistently rank among the best value for travellers — low flights, cheap or no visa, and daily costs well under $50 backpacker-style. Use the "Discover by budget" tab to rank every destination for your exact budget and dates.'],
    ['Which countries can I visit with $1,000?', 'With about $1,000, short-haul destinations like Georgia, Bulgaria, Serbia and Montenegro give you one to three weeks after flights, while Egypt and Greece are reachable for a shorter stay. The calculator subtracts flights, visa and insurance first, then shows the exact day count.'],
    ['What are the cheapest visa-free countries?', 'From Türkiye, Georgia (ID card), Serbia, Montenegro, Thailand, Japan and South Korea are visa-free or ID-card entry, which removes a major fixed cost. The visa badge at the top of each result shows the status for your departure country.'],
    ['How much money do I need per day abroad?', 'Backpacker-style, many countries run $15–40 a day including a hostel bed, food and local transport; mid-range comfort is roughly $60–160 depending on the country. The per-day figure sits on each result card so you can compare at a glance.'],
    ['Is it cheaper to travel in a group?', 'Yes. Two people sharing a room, and groups splitting taxis and private transfers, cut the per-person cost significantly. Set the number of travellers and the calculator shows both the group total and the net per-person cost.'],
    ['Can I live abroad for a month on my budget?', 'Switch to "Living mode" to swap nightly hotels for a furnished flat, bills, internet and groceries, and see how many months your budget covers. Georgia, Serbia, Egypt and Bali are among the most affordable for long stays.'],
  ],
  tr: [
    ['Yurt dışına en ucuza nereye gidilir?', 'Gürcistan, Bulgaristan, Sırbistan, Mısır ve Tayland gezginler için sürekli en uygun fiyatlı rotalar arasında yer alır — düşük uçak, ucuz ya da sıfır vize, sırt çantalı tarzda günlük masraf çoğu zaman 50$’ın altında. "Bütçeme göre keşfet" sekmesiyle tüm ülkeleri kendi bütçe ve tarihine göre sıralayabilirsin.'],
    ['1.000 dolarla hangi ülkelere gidilir?', 'Yaklaşık 1.000$ ile Gürcistan, Bulgaristan, Sırbistan ve Karadağ gibi yakın rotalarda uçaktan sonra bir-üç hafta kalabilirsin; Mısır ve Yunanistan daha kısa süreli ulaşılabilir. Hesaplayıcı önce uçak, vize ve sigortayı düşer, sonra net gün sayısını gösterir.'],
    ['Vizesiz en ucuz tatil ülkeleri hangileri?', 'Türkiye’den Gürcistan (kimlikle), Sırbistan, Karadağ, Tayland, Japonya ve Güney Kore vizesiz ya da kimlikle girişe açıktır; bu da önemli bir sabit masrafı kaldırır. Her sonucun üstündeki vize rozeti, kalkış ülkene göre durumu gösterir.'],
    ['Yurt dışında günde ne kadar para gerekir?', 'Sırt çantalı tarzda birçok ülke, yatakhane + yemek + ulaşım dahil günde 15–40$ arasıdır; orta seviye konfor ülkeye göre kabaca 60–160$’dır. Günlük tutar her sonuç kartında yazar, böylece tek bakışta karşılaştırabilirsin.'],
    ['Grup olarak seyahat daha mı ucuz?', 'Evet. İki kişinin odayı paylaşması, grupların taksi ve özel transferi bölüşmesi kişi başı maliyeti ciddi şekilde düşürür. Kişi sayısını ayarla; hesaplayıcı hem grup toplamını hem kişi başı net maliyeti gösterir.'],
    ['Bütçemle yurt dışında bir ay yaşayabilir miyim?', '"1 Aylık yaşam modu"na geçerek gecelik oteli eşyalı daire, faturalar, internet ve markete çevir; bütçenin kaç ay yettiğini gör. Uzun kalışta Gürcistan, Sırbistan, Mısır ve Bali en uygun seçenekler arasında.'],
  ],
};
