// Canonical production origin + base path. Change this one line if the site
// moves to a custom domain (e.g. 'https://triprunway.app').
export const SITE_URL = 'https://melihx1.github.io/website';

/** URL-safe slug from an English country name ("Czechia" → "czechia"). */
export const slugify = (s) =>
  String(s)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Absolute URL for a destination's static landing page. */
export const countryUrl = (nameEn) => `${SITE_URL}/go/${slugify(nameEn)}/`;
