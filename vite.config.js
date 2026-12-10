import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import JavaScriptObfuscator from 'javascript-obfuscator';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { COUNTRIES } from './src/data/countries.js';
import { SITE_URL, slugify } from './src/lib/site.js';
import { countryLandingHtml, homeLandingHtml, staticPageHtml, staticVisaHtml, staticBlogHtml, staticGuideHtml, faqJsonLd, articleJsonLd } from './src/lib/landing.js';
import { PAGES } from './src/lib/pages.js';
import { GUIDES, trSlug } from './src/lib/guides.js';

const YEAR = new Date().getFullYear();
const BANNER = `/*! TatilHesap © ${YEAR} — All Rights Reserved. Tüm hakları saklıdır. Unauthorized copying or reuse is prohibited. */`;

// Obfuscate only our own application chunk (not the React/vendor chunk) so the
// app's logic and data are hard to read while the page stays fast.
function obfuscate() {
  return {
    name: 'obfuscate-app',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type !== 'chunk' || !fileName.endsWith('.js')) continue;
        // Skip the vendor chunk — no point obfuscating public libraries, and it
        // keeps the build fast.
        if (fileName.includes('vendor')) continue;
        const result = JavaScriptObfuscator.obfuscate(chunk.code, {
          compact: true,
          controlFlowFlattening: true,
          controlFlowFlatteningThreshold: 0.6,
          deadCodeInjection: true,
          deadCodeInjectionThreshold: 0.2,
          stringArray: true,
          stringArrayEncoding: ['base64'],
          stringArrayThreshold: 0.75,
          splitStrings: true,
          splitStringsChunkLength: 8,
          identifierNamesGenerator: 'hexadecimal',
          numbersToExpressions: true,
          simplify: true,
          transformObjectKeys: true,
          selfDefending: false,
          disableConsoleOutput: false,
        });
        chunk.code = BANNER + '\n' + result.getObfuscatedCode();
      }
    },
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Build a per-destination static landing page from the compiled index.html so
// each country has its own indexable URL, unique <title>/description/canonical
// and OpenGraph, and boots the app straight into that destination. Also writes
// sitemap.xml with EN/TR hreflang alternates.
function seoPages() {
  let outDir = 'dist';
  return {
    name: 'seo-landing-pages',
    apply: 'build',
    configResolved(cfg) { outDir = cfg.build.outDir; },
    closeBundle() {
      const root = resolve(outDir);
      const indexHtml = readFileSync(resolve(root, 'index.html'), 'utf8');
      const entries = [{ loc: `${SITE_URL}/`, priority: '1.0' }];

      // Rewrite relative asset URLs up to the site root for a page `depth` folders deep.
      const assetsUp = (html, depth) => html.replace(/(src|href)="\.\/assets\//g, `$1="${'../'.repeat(depth)}assets/`);
      // Switch the document language from the default EN to TR (html lang + og:locale).
      const toTr = (html) => html
        .replace('<html lang="en">', '<html lang="tr">')
        .replace('<meta property="og:locale" content="en_US" />', '<meta property="og:locale" content="tr_TR" />')
        .replace('<meta property="og:locale:alternate" content="tr_TR" />', '<meta property="og:locale:alternate" content="en_US" />');
      // Swap the per-page meta (title, description, canonical, OG, Twitter).
      const meta = (html, { title, desc, canonical }) => html
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
        .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(canonical)}$2`)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(canonical)}$2`)
        .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
        .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
        .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
        .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`);
      // en/tr/x-default hreflang <link> tags for a translated pair of pages.
      const hreflang = (enUrl, trUrl) => [
        `  <link rel="alternate" hreflang="en" href="${esc(enUrl)}"/>`,
        `  <link rel="alternate" hreflang="tr" href="${esc(trUrl)}"/>`,
        `  <link rel="alternate" hreflang="x-default" href="${esc(enUrl)}"/>`,
      ].join('\n');
      // Sitemap alternates for a translated pair (real URLs, not ?lang=).
      const sitemapAlt = (enUrl, trUrl) => [
        `    <xhtml:link rel="alternate" hreflang="en" href="${esc(enUrl)}"/>`,
        `    <xhtml:link rel="alternate" hreflang="tr" href="${esc(trUrl)}"/>`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(enUrl)}"/>`,
      ].join('\n');
      const writePage = (segments, html) => {
        const dest = resolve(root, ...segments, 'index.html');
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, html);
      };

      for (const c of COUNTRIES) {
        const slug = slugify(c.name.en);
        const url = `${SITE_URL}/go/${slug}/`;
        const title = `${c.name.en} Travel Budget 2026 — How Many Days Can You Stay? | TatilHesap`;
        const desc = `Plan a trip to ${c.name.en} (${c.city}). Calculate flights, visa, insurance and daily costs, and see how many days your budget covers — backpacker, comfort or VIP.`;

        // Rewrite relative asset URLs (base './') up to the site root, swap the
        // meta tags, and inject the destination the app should open with.
        const html = indexHtml
          .replace(/(src|href)="\.\/assets\//g, '$1="../../assets/')
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace('</head>', `  <script>window.__TRIP__={to:${JSON.stringify(c.id)}};</script>\n  </head>`)
          // Inject pre-render SEO content inside #root (React replaces it on mount).
          .replace('<div id="root"></div>', `<div id="root">${countryLandingHtml(c)}</div>`);

        const dest = resolve(root, 'go', slug, 'index.html');
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, html);
        entries.push({ loc: url, priority: '0.8' });
      }

      // Visa detail pages: /visa/<slug>/ (two levels deep, like /go/<slug>/).
      for (const c of COUNTRIES) {
        const slug = slugify(c.name.en);
        const url = `${SITE_URL}/visa/${slug}/`;
        const title = `${c.name.en} Visa Requirements 2026 — Fees, Stay & Rules | TatilHesap`;
        const desc = `Do you need a visa for ${c.name.en}? Entry rules, fees and allowed stay for Turkish and other passports, updated for 2026.`;
        const html = indexHtml
          .replace(/(src|href)="\.\/assets\//g, '$1="../../assets/')
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
          .replace('</head>', `  <script>window.__VISA__=${JSON.stringify(c.id)};</script>\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${staticVisaHtml(c)}</div>`);
        const dest = resolve(root, 'visa', slug, 'index.html');
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, html);
        entries.push({ loc: url, priority: '0.6' });
      }

      // Blog index: English at /blog/ and Turkish at /tr/blog/ (separate pages,
      // cross-linked with hreflang, each canonical to its own URL).
      {
        const enUrl = `${SITE_URL}/blog/`;
        const trUrl = `${SITE_URL}/tr/blog/`;
        const enHtml = meta(assetsUp(indexHtml, 1), {
          title: 'Travel Guides — Budget Trip Planning | TatilHesap',
          desc: 'Practical guides to budget travel: cheapest countries, visa rules and the best time to go.',
          canonical: enUrl,
        })
          .replace('</head>', `  <script>window.__BLOG__="";window.__BLOGLANG__="en";</script>\n${hreflang(enUrl, trUrl)}\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${staticBlogHtml('en')}</div>`);
        writePage(['blog'], enHtml);
        entries.push({ loc: enUrl, priority: '0.6', alt: sitemapAlt(enUrl, trUrl) });

        const trHtml = meta(toTr(assetsUp(indexHtml, 2)), {
          title: 'Seyahat Rehberleri — Bütçeyle Tatil Planlama | TatilHesap',
          desc: 'Bütçeyle tatil için pratik rehberler: en ucuz ülkeler, vize kuralları ve en iyi seyahat zamanı.',
          canonical: trUrl,
        })
          .replace('</head>', `  <script>window.__BLOG__="";window.__BLOGLANG__="tr";</script>\n${hreflang(enUrl, trUrl)}\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${staticBlogHtml('tr')}</div>`);
        writePage(['tr', 'blog'], trHtml);
        entries.push({ loc: trUrl, priority: '0.6', alt: sitemapAlt(enUrl, trUrl) });
      }
      for (const g of GUIDES) {
        const enUrl = `${SITE_URL}/blog/${g.slug}/`;
        const trUrl = `${SITE_URL}/tr/blog/${trSlug(g)}/`;
        // English page: /blog/<slug>/ (two deep).
        const enHtml = meta(assetsUp(indexHtml, 2), {
          title: `${g.title.en} | TatilHesap`, desc: g.desc.en, canonical: enUrl,
        })
          .replace('</head>', `  <script>window.__BLOG__=${JSON.stringify(g.slug)};window.__BLOGLANG__="en";</script>\n${hreflang(enUrl, trUrl)}\n  ${articleJsonLd(g.slug, 'en')}\n  ${faqJsonLd(g.slug, 'en')}\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${staticGuideHtml(g.slug, 'en')}</div>`);
        writePage(['blog', g.slug], enHtml);
        entries.push({ loc: enUrl, priority: '0.6', alt: sitemapAlt(enUrl, trUrl) });

        // Turkish page: /tr/blog/<slugTr>/ (three deep), Turkish meta + lang.
        const trHtml = meta(toTr(assetsUp(indexHtml, 3)), {
          title: `${g.title.tr} | TatilHesap`, desc: g.desc.tr, canonical: trUrl,
        })
          .replace('</head>', `  <script>window.__BLOG__=${JSON.stringify(g.slug)};window.__BLOGLANG__="tr";</script>\n${hreflang(enUrl, trUrl)}\n  ${articleJsonLd(g.slug, 'tr')}\n  ${faqJsonLd(g.slug, 'tr')}\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${staticGuideHtml(g.slug, 'tr')}</div>`);
        writePage(['tr', 'blog', trSlug(g)], trHtml);
        entries.push({ loc: trUrl, priority: '0.6', alt: sitemapAlt(enUrl, trUrl) });
      }

      // Info pages: About / Contact / Privacy (their own indexable URLs).
      for (const key of Object.keys(PAGES)) {
        const p = PAGES[key];
        const url = `${SITE_URL}/${p.slug}/`;
        const title = `${p.title.en} | TatilHesap`;
        const html = indexHtml
          .replace(/(src|href)="\.\/assets\//g, '$1="../assets/')
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(p.desc.en)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${esc(url)}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(p.desc.en)}$2`)
          .replace('</head>', `  <script>window.__PAGE__=${JSON.stringify(key)};</script>\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${staticPageHtml(key)}</div>`);
        const dest = resolve(root, p.slug, 'index.html');
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, html);
        entries.push({ loc: url, priority: '0.5' });
      }

      // Home page: inject its own static content (intro + destination links).
      const homeHtml = indexHtml.replace('<div id="root"></div>', `<div id="root">${homeLandingHtml(COUNTRIES)}</div>`);
      writeFileSync(resolve(root, 'index.html'), homeHtml);

      const urls = entries.map(({ loc, priority, alt }) => {
        // Blog pages pass real translated URLs in `alt`; everything else falls
        // back to the ?lang= variants of the same SPA page.
        const altLinks = alt || [
          `    <xhtml:link rel="alternate" hreflang="en" href="${esc(loc)}?lang=en"/>`,
          `    <xhtml:link rel="alternate" hreflang="tr" href="${esc(loc)}?lang=tr"/>`,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(loc)}"/>`,
        ].join('\n');
        return `  <url>\n    <loc>${esc(loc)}</loc>\n${altLinks}\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
      }).join('\n');
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
      writeFileSync(resolve(root, 'sitemap.xml'), sitemap);
    },
  };
}

export default defineConfig({
  plugins: [react(), obfuscate(), seoPages()],
  base: './',
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        banner: BANNER,
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});
