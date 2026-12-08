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
    try {
      setMeta('meta[property="og:url"]', 'content', location.href);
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
