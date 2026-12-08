// Geographic + climate layer, merged onto COUNTRIES in countries.js.
// Kept separate from the numeric core so the map, discovery filters and the
// best-season strip share one source of truth.
//
// continent: 'EU' | 'AS' | 'AF' | 'AM'  (for the discovery filters & grouping)
// lat/lng:   capital/hub coordinates, for pin placement on the world map.
// flightHrsTR: approximate direct flight time from Istanbul (hours).
// climate:   12 monthly "best time to visit" ratings, Jan→Dec.
//            2 = great weather · 1 = shoulder / okay · 0 = poor (too hot/cold/wet)

const geo = (continent, lat, lng, flightHrsTR, climate) => ({ continent, lat, lng, flightHrsTR, climate });

export const CONTINENTS = {
  EU: { en: 'Europe', tr: 'Avrupa' },
  AS: { en: 'Asia', tr: 'Asya' },
  AF: { en: 'Africa', tr: 'Afrika' },
  AM: { en: 'Americas', tr: 'Amerika' },
};

export const GEO = {
  BG: geo('EU', 42.70, 23.32, 1.2, [0, 0, 1, 1, 2, 2, 1, 1, 2, 1, 0, 0]),
  GE: geo('AS', 41.72, 44.78, 2.0, [0, 0, 1, 2, 2, 1, 1, 1, 2, 2, 1, 0]),
  TH: geo('AS', 13.75, 100.50, 9.5, [2, 2, 1, 0, 0, 1, 1, 1, 1, 1, 2, 2]),
  JP: geo('AS', 35.68, 139.69, 12.0, [1, 1, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1]),
  IT: geo('EU', 41.90, 12.50, 2.5, [0, 1, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]),
  ES: geo('EU', 41.39, 2.17, 4.0, [1, 1, 1, 2, 2, 2, 1, 1, 2, 2, 1, 1]),
  DE: geo('EU', 52.52, 13.40, 3.0, [0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0]),
  US: geo('AM', 40.71, -74.01, 11.0, [0, 0, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]),
  GB: geo('EU', 51.51, -0.13, 4.0, [0, 0, 1, 1, 2, 2, 2, 2, 1, 1, 0, 0]),
  GR: geo('EU', 37.98, 23.73, 1.5, [0, 1, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]),
  EG: geo('AF', 30.04, 31.24, 2.0, [2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2]),
  ME: geo('EU', 42.44, 19.26, 1.5, [0, 0, 1, 1, 2, 2, 1, 1, 2, 1, 0, 0]),
  RS: geo('EU', 44.79, 20.45, 1.5, [0, 0, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]),
  KR: geo('AS', 37.57, 126.98, 10.5, [1, 1, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1]),
  ID: geo('AS', -8.41, 115.19, 11.5, [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0]),
  FR: geo('EU', 48.86, 2.35, 3.5, [0, 0, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]),
  PT: geo('EU', 38.72, -9.14, 5.0, [1, 1, 1, 2, 2, 2, 1, 1, 2, 2, 1, 1]),
  AE: geo('AS', 25.20, 55.27, 4.5, [2, 2, 2, 1, 0, 0, 0, 0, 0, 1, 2, 2]),
  MX: geo('AM', 19.43, -99.13, 14.0, [2, 2, 2, 1, 1, 0, 0, 0, 1, 1, 2, 2]),
  CZ: geo('EU', 50.09, 14.42, 2.5, [0, 0, 1, 1, 2, 2, 2, 2, 2, 1, 0, 0]),
  VN: geo('AS', 21.03, 105.85, 10.0, [1, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1]),
  MA: geo('AF', 31.63, -7.99, 4.5, [1, 1, 2, 2, 2, 1, 0, 0, 1, 2, 2, 1]),
  AL: geo('EU', 41.33, 19.82, 1.5, [0, 0, 1, 1, 2, 2, 1, 1, 2, 1, 0, 0]),
  NL: geo('EU', 52.37, 4.90, 3.5, [0, 0, 1, 2, 2, 2, 1, 1, 2, 1, 0, 0]),
  TR: geo('EU', 41.01, 28.98, 0, [0, 0, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]),
};
