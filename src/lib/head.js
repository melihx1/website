import { useEffect } from 'react';
import { SEO_FAQ } from './seo.js';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const [k, v] = selector.replace(/^meta\[|\]$/g, '').split('=');
    el.setAttribute(k, v.replace(/["']/g, ''));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Create or update a <link> by a stable key (rel + optional hreflang).
function setLink(key, rel, href, hreflang) {
  let el = document.head.querySelector(`link[data-k="${key}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('data-k', key);
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Dynamic <head> management for SEO: title, description, OpenGraph, Twitter,
 * html lang, and the FAQPage JSON-LD (so Google can show rich results).
 */
export function useDynamicHead({ lang, title, description }) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:locale"]', 'content', lang === 'tr' ? 'tr_TR' : 'en_US');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[property="og:locale"]', 'content', lang === 'tr' ? 'tr_TR' : 'en_US');
    try {
      // Clean canonical (current path, no volatile query/hash) + hreflang pair.
      const base = location.origin + location.pathname;
      setMeta('meta[property="og:url"]', 'content', base);
      setLink('canonical', 'canonical', base);
      setLink('alt-en', 'alternate', `${base}?lang=en`, 'en');
      setLink('alt-tr', 'alternate', `${base}?lang=tr`, 'tr');
      setLink('alt-x', 'alternate', base, 'x-default');
    } catch { /* ignore */ }
  }, [lang, title, description]);

  // FAQPage structured data, rebuilt when the language changes.
  useEffect(() => {
    const id = 'faq-jsonld';
    let script = document.getElementById(id);
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: SEO_FAQ[lang].map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }, [lang]);
}
