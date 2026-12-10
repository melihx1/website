// Server-side (build-time) static HTML for the per-country landing pages and the
// home page. This is injected INSIDE <div id="root"> so search engines get real,
// data-backed, bilingual text in the initial HTML; React replaces it with the
// live app on mount (createRoot().render clears the node), so users still get the
// full interactive calculator with no hydration mismatch.

import { ORIGINS } from '../data/countries.js';
import { calculate, visaStatus, defaultFixed } from './calc.js';
import { PAGES } from './pages.js';
import { visaFacts, VISA_LABEL } from './visa.js';
import { GUIDES, findGuide, trSlug, localizeBlogHref } from './guides.js';
import { SITE_URL } from './site.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
const originName = (id) => ORIGINS.find((o) => o.id === id)?.name.en ?? id;

// Site-wide blog author (there is no per-post author field).
const BLOG_AUTHOR = 'TatilHesap';
const fmtDate = (d, lang) => {
  try { return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${d}T12:00:00`)); }
  catch { return d; }
};

const VISA_EN = { none: 'domestic (no visa)', free: 'visa-free', idCard: 'ID-card entry', voa: 'visa on arrival / e-visa', required: 'visa required' };
const VISA_TR = { none: 'yurt içi (vize yok)', free: 'vizesiz', idCard: 'kimlikle giriş', voa: 'kapıda vize / e-vize', required: 'vize gerekli' };

function daysFor(country, originId, budget) {
  const r = calculate({ budget, originId, country, travelers: 1, overrides: {} });
  return r.tiers.mid.days;
}

/** Full static landing content for one destination (English + Turkish). */
export function countryLandingHtml(country) {
  const c = country;
  const nameEn = esc(c.name.en), nameTr = esc(c.name.tr), city = esc(c.city);
  const refOrigin = c.id === 'TR' ? 'DE' : 'TR'; // audience origin for sample scenarios
  const vsTR = visaStatus('TR', c);
  const vsGlobal = visaStatus('GLOBAL', c);
  const fixTR = defaultFixed('TR', c);
  const d = c.daily;
  const tierRow = (key, labelEn) => {
    const t = d[key];
    const total = t.lodging + t.food + t.transport + t.activities;
    return `<tr><th scope="row">${labelEn}</th><td>${usd(t.lodging)}</td><td>${usd(t.food)}</td><td>${usd(t.transport)}</td><td>${usd(t.activities)}</td><td><b>${usd(total)}</b></td></tr>`;
  };
  const m = c.monthly;
  const monthlyTotal = m.rent + m.utilities + m.internet + m.groceries;
  const flightCell = (id) => `${originName(id)}: <b>${usd(c.flight[id])}</b>`;
  const scen = (b) => `${usd(b)} → ~${daysFor(c, refOrigin, b)}`;

  return `<div class="seo-landing">
  <h1>${nameEn} Travel Budget 2026 — How Many Days Can Your Budget Last?</h1>
  <p>Planning a trip to <b>${nameEn}</b> (${city})? This page breaks down the real cost of travelling to ${nameEn} in 2026 — round-trip flights, visa, travel insurance and daily on-the-ground spending — so you can see exactly how many days your budget covers, backpacker, comfort or VIP. Use the calculator above for your own budget, dates and group size.</p>

  <h2>Visa &amp; entry for ${nameEn}</h2>
  <p>From Türkiye: <b>${VISA_EN[vsTR]}</b>. For most other passports: <b>${VISA_EN[vsGlobal]}</b>. Visa-free / allowed stay is usually around <b>${c.maxStay} days</b>. Best-value season to visit: <b>${esc(c.season.months.en)}</b> (up to ${c.season.save}% cheaper off-peak). Always confirm current visa rules before booking.</p>

  <h2>Fixed costs (per person, round trip)</h2>
  <p>Estimated round-trip flights — ${flightCell('TR')}, ${flightCell('DE')}, ${flightCell('GB')}, ${flightCell('US')}. Visa from Türkiye: <b>${usd(fixTR.visa)}</b>. Travel insurance: <b>${usd(c.insurance)}</b>.</p>

  <h2>Daily costs in ${nameEn} (per person, USD)</h2>
  <table><thead><tr><th>Style</th><th>Stay</th><th>Food</th><th>Transport</th><th>Activities</th><th>Total / day</th></tr></thead><tbody>
    ${tierRow('eco', 'Backpacker')}
    ${tierRow('mid', 'Comfort')}
    ${tierRow('lux', 'VIP')}
  </tbody></table>

  <h2>Living in ${nameEn} for a month (digital nomad)</h2>
  <p>A furnished one-bed baseline runs about <b>${usd(monthlyTotal)}/month</b>: rent ${usd(m.rent)}, utilities ${usd(m.utilities)}, internet ${usd(m.internet)}, groceries ${usd(m.groceries)}.</p>

  <h2>How many days can you stay? (comfort, from ${originName(refOrigin)})</h2>
  <p>${scen(1000)} days · ${scen(2000)} days · ${scen(3500)} days. These subtract flights, visa and insurance first, then divide what is left by the daily comfort cost.</p>

  ${c.guide ? `<h2>Local tips</h2><ul>
    <li><b>Tipping:</b> ${esc(c.guide.tipping.en)}</li>
    <li><b>Payment:</b> ${esc(c.guide.payment.en)}</li>
    <li><b>Airport:</b> ${esc(c.guide.airport.en)}</li>
  </ul>` : ''}
  <p>${esc(c.tip.en)}</p>

  <hr>
  <h2 lang="tr">${nameTr} Tatil Bütçesi 2026 — Bütçen Kaç Gün Yeter?</h2>
  <div lang="tr">
    <p><b>${nameTr}</b> (${city}) tatili 2026’da ne kadara mal olur? Bu sayfa gidiş-dönüş uçak, vize, seyahat sigortası ve günlük masrafları ayrı ayrı gösterir; bütçenin kaç gün yettiğini ekonomik, konfor ve VIP olarak görürsün. Kendi bütçen, tarihlerin ve kişi sayına göre yukarıdaki hesaplayıcıyı kullan.</p>
    <p><b>Vize (Türkiye’den):</b> ${VISA_TR[vsTR]}. Vizesiz/izinli kalış genelde ~<b>${c.maxStay} gün</b>. En uygun sezon: <b>${esc(c.season.months.tr)}</b> (sezon dışı %${c.season.save}’e kadar ucuz).</p>
    <p><b>Sabit masraflar:</b> Türkiye’den gidiş-dönüş uçak ~<b>${usd(c.flight.TR)}</b>, vize <b>${usd(fixTR.visa)}</b>, sigorta <b>${usd(c.insurance)}</b>. Günlük konfor masrafı ~<b>${usd(d.mid.lodging + d.mid.food + d.mid.transport + d.mid.activities)}</b>, ekonomik ~<b>${usd(d.eco.lodging + d.eco.food + d.eco.transport + d.eco.activities)}</b>.</p>
    <p><b>Aylık yaşam (eşyalı 1+1):</b> ~${usd(monthlyTotal)}/ay.</p>
    ${c.guide ? `<p><b>Bahşiş:</b> ${esc(c.guide.tipping.tr)} <b>Ödeme:</b> ${esc(c.guide.payment.tr)} <b>Havalimanı:</b> ${esc(c.guide.airport.tr)}</p>` : ''}
    <p>${esc(c.tip.tr)}</p>
  </div>
</div>`;
}

/** Static visa-detail content for one destination (route /visa/<slug>/), bilingual. */
export function staticVisaHtml(country) {
  const c = country;
  const f = visaFacts(c);
  const nameEn = esc(c.name.en), nameTr = esc(c.name.tr);
  const feeEn = (n) => (n > 0 ? usd(n) : 'free');
  const feeTr = (n) => (n > 0 ? usd(n) : 'ücretsiz');
  return `<div class="seo-landing">
  <h1>${nameEn} Visa Requirements (2026)</h1>
  <p>Do you need a visa for <b>${nameEn}</b>? Here are the entry rules, fees and the stay you are allowed, for Turkish and other passports. Rules change often — always confirm with the official embassy or e-visa site before booking.</p>
  <ul>
    <li><b>For Turkish passport holders:</b> ${esc(VISA_LABEL[f.vsTR].en)}. ${esc(f.noteTR?.en ?? '')}</li>
    <li><b>For most other passports:</b> ${esc(VISA_LABEL[f.vsGlobal].en)}. ${esc(f.noteGlobal?.en ?? '')}</li>
    <li><b>Visa fee (per person):</b> from Türkiye ${feeEn(f.feeTR)}, other passports ${feeEn(f.feeGlobal)}.</li>
    <li><b>Allowed stay:</b> usually up to ${f.maxStay} days per visit.</li>
    <li><b>Travel insurance:</b> ${f.insurance > 0 ? `typically about ${usd(f.insurance)}, often required for entry` : 'no mandatory insurance'}.</li>
  </ul>
  <hr>
  <h2 lang="tr">${nameTr} Vize Bilgileri (2026)</h2>
  <div lang="tr">
    <p><b>${nameTr}</b> için vize gerekiyor mu? Giriş kuralları, ücretler ve izinli kalış süresi aşağıda — Türk ve diğer pasaportlar için. Kurallar sık değişir; rezervasyondan önce resmi büyükelçilik veya e-vize sitesinden teyit et.</p>
    <ul>
      <li><b>Türk pasaportu:</b> ${esc(VISA_LABEL[f.vsTR].tr)}. ${esc(f.noteTR?.tr ?? '')}</li>
      <li><b>Çoğu diğer pasaport:</b> ${esc(VISA_LABEL[f.vsGlobal].tr)}. ${esc(f.noteGlobal?.tr ?? '')}</li>
      <li><b>Vize ücreti (kişi başı):</b> Türkiye’den ${feeTr(f.feeTR)}, diğer pasaportlar ${feeTr(f.feeGlobal)}.</li>
      <li><b>İzinli kalış:</b> genelde her girişte ${f.maxStay} güne kadar.</li>
      <li><b>Seyahat sigortası:</b> ${f.insurance > 0 ? `genelde ~${usd(f.insurance)}, girişte sıkça zorunlu` : 'zorunlu sigorta yok'}.</li>
    </ul>
  </div>
  <p><a href="../../go/${c.name.en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}/">${nameEn} tatil bütçesi →</a></p>
</div>`;
}

/** Static blog index, single-language (EN at /blog/, TR at /tr/blog/). */
export function staticBlogHtml(lang = 'en') {
  const L = lang === 'tr' ? 'tr' : 'en';
  const by = L === 'tr' ? 'Yazan' : 'By';
  const href = (g) => (L === 'tr' ? `/tr/blog/${trSlug(g)}/` : `/blog/${g.slug}/`);
  const card = (g) => `<li><a href="${esc(href(g))}"><b>${esc(g.title[L])}</b></a><br><small>${by} ${BLOG_AUTHOR} · <time datetime="${esc(g.date)}">${fmtDate(g.date, L)}</time></small><br>${esc(g.desc[L])}</li>`;
  const byNewest = [...GUIDES].sort((a, b) => (a.date < b.date ? 1 : -1));
  const switchLink = L === 'tr'
    ? '<p><a href="/blog/" hreflang="en">English version →</a></p>'
    : '<p><a href="/tr/blog/" hreflang="tr">Türkçe sürüm →</a></p>';
  if (L === 'tr') {
    return `<div class="seo-landing" lang="tr">
  <h1>TatilHesap Seyahat Rehberleri</h1>
  <p>Bütçeyle tatil planlamak için pratik rehberler — paranın en çok yettiği yerler, vize kuralları ve en iyi seyahat zamanı.</p>
  ${switchLink}
  <ul>${byNewest.map(card).join('\n    ')}</ul>
</div>`;
  }
  return `<div class="seo-landing" lang="en">
  <h1>TatilHesap Travel Guides</h1>
  <p>Practical, no-fluff guides to planning a trip on a budget — where your money goes furthest, visa rules, and the best time to travel.</p>
  ${switchLink}
  <ul>${byNewest.map(card).join('\n    ')}</ul>
</div>`;
}

/** Static single-guide article, single-language (EN /blog/<slug>/, TR
 *  /tr/blog/<slugTr>/). TR internal blog links point to the TR tree. */
export function staticGuideHtml(slug, lang = 'en') {
  const g = findGuide(slug);
  if (!g) return '';
  const L = lang === 'tr' ? 'tr' : 'en';
  const render = () => g.blocks.map((b) => {
    if (b.h) return `<h2>${esc(b.h[L])}</h2>`;
    if (b.list) return `<ul>${b.list[L].map((li) => `<li>${esc(li)}</li>`).join('')}</ul>`;
    if (b.table) {
      const tb = b.table[L];
      return `<table><thead><tr>${tb.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    if (b.faq) return b.faq[L].map((f) => `<h3>${esc(f.q)}</h3>\n    <p>${esc(f.a)}</p>`).join('\n    ');
    if (b.links) return `<ul>${b.links[L].map((l) => `<li><a href="${esc(localizeBlogHref(l.href, L))}">${esc(l.text)}</a></li>`).join('')}</ul>`;
    return `<p>${esc(b.p[L])}</p>`;
  }).join('\n    ');
  const enUrl = `/blog/${g.slug}/`;
  const trUrl = `/tr/blog/${trSlug(g)}/`;
  const byline = L === 'tr' ? `Yazan: ${BLOG_AUTHOR}` : `By ${BLOG_AUTHOR}`;
  const switchLink = L === 'tr'
    ? `<p class="lang-switch"><a href="${enUrl}" hreflang="en">English version →</a></p>`
    : `<p class="lang-switch"><a href="${trUrl}" hreflang="tr">Türkçe sürüm →</a></p>`;
  const backLink = L === 'tr' ? '<p><a href="/tr/blog/">← Rehberler</a></p>' : '<p><a href="/blog/">← Guides</a></p>';
  return `<div class="seo-landing" lang="${L}">
  <h1>${esc(g.title[L])}</h1>
  <p class="byline">${byline} · <time datetime="${esc(g.date)}">${fmtDate(g.date, L)}</time></p>
  ${switchLink}
  <p><i>${esc(g.desc[L])}</i></p>
  ${render()}
  ${switchLink}
  ${backLink}
</div>`;
}

/** BlogPosting JSON-LD for a guide (headline, publish date, author, publisher).
 *  Returns a ready <script> tag so Google can show the author and publish date. */
export function articleJsonLd(slug, lang = 'en') {
  const g = findGuide(slug);
  if (!g) return '';
  const L = lang === 'tr' ? 'tr' : 'en';
  const pageUrl = L === 'tr' ? `${SITE_URL}/tr/blog/${trSlug(g)}/` : `${SITE_URL}/blog/${g.slug}/`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: g.title[L],
    description: g.desc[L],
    datePublished: g.date,
    dateModified: g.date,
    inLanguage: L,
    author: { '@type': 'Organization', name: BLOG_AUTHOR },
    publisher: { '@type': 'Organization', name: 'TatilHesap' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/** FAQPage JSON-LD for a guide's FAQ block (EN), for rich results / "People also ask".
 *  Returns a ready <script> tag, or '' when the guide has no FAQ. */
export function faqJsonLd(slug, lang = 'en') {
  const g = findGuide(slug);
  if (!g) return '';
  const faqBlock = g.blocks.find((b) => b.faq);
  if (!faqBlock) return '';
  const items = faqBlock.faq[lang === 'tr' ? 'tr' : 'en'] || [];
  if (!items.length) return '';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/** Static content for an info page (About / Contact / Privacy), bilingual. */
export function staticPageHtml(key) {
  const d = PAGES[key];
  if (!d) return '';
  const render = (lang) => d.blocks.map((b) => b.h ? `<h2>${esc(b.h[lang])}</h2>` : `<p>${esc(b.p[lang])}</p>`).join('\n    ');
  return `<div class="seo-landing">
  <h1>${esc(d.title.en)}</h1>
  ${render('en')}
  <hr>
  <div lang="tr">
    <h2>${esc(d.title.tr)}</h2>
    ${render('tr')}
  </div>
  <p><a href="../">← TatilHesap</a></p>
</div>`;
}

/** Static home-page content: intro + links to every destination. */
export function homeLandingHtml(countries) {
  const links = countries.map((c) => `<li><a href="go/${c.name.en.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}/">${esc(c.name.en)} / ${esc(c.name.tr)}</a></li>`).join('\n    ');
  return `<div class="seo-landing">
  <h1>TatilHesap — Travel Budget &amp; Trip Length Calculator (2026)</h1>
  <p>How far can your budget take you? TatilHesap subtracts round-trip flights, visa, the Türkiye exit fee and travel insurance, then shows how many days you can stay across ${countries.length} destinations — backpacker, comfort or VIP. Live ECB exchange rates, group cost sharing and a one-month living mode are built in.</p>
  <p lang="tr">Bütçen seni kaç gün götürür? TatilHesap uçak, vize, yurt dışı çıkış harcı ve sigortayı düşüp kalan parayla ${countries.length} ülkede kaç gün kalabileceğini ekonomik, konfor ve VIP olarak gösterir. Canlı döviz kurları, grup paylaşımı ve 1 aylık yaşam modu dahildir.</p>
  <h2>Destinations / Ülkeler</h2>
  <ul>
    ${links}
  </ul>
</div>`;
}
