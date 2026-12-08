// Visa detail content, derived from the country data. Shared by the in-app
// VisaDetail view and the build-time static /visa/<slug>/ pre-render, so there
// is one source of truth for the facts and their wording.

import { visaStatus, defaultFixed } from './calc.js';

export const VISA_LABEL = {
  none: { en: 'No visa (domestic trip)', tr: 'Vize yok (yurt içi)' },
  free: { en: 'Visa-free', tr: 'Vizesiz' },
  idCard: { en: 'National ID entry', tr: 'Kimlikle giriş' },
  voa: { en: 'Visa on arrival / e-visa', tr: 'Kapıda vize / e-vize' },
  required: { en: 'Visa required in advance', tr: 'Önceden vize gerekli' },
};

const STATUS_NOTE = {
  free: { en: 'Enter with just a valid passport — no visa to arrange beforehand.', tr: 'Geçerli pasaportla giriş yeter — önceden vize ayarlamaya gerek yok.' },
  idCard: { en: 'Turkish citizens may enter with a national ID card; a passport also works.', tr: 'T.C. vatandaşları kimlik kartıyla girebilir; pasaport da geçerli.' },
  voa: { en: 'Get the visa on arrival or online (e-visa) before you fly — quick and usually cheap.', tr: 'Vizeyi varışta ya da online (e-vize) alırsın — hızlı ve genelde ucuz.' },
  required: { en: 'Apply at the consulate or visa centre before booking — allow a few weeks.', tr: 'Rezervasyondan önce konsolosluk/vize merkezine başvur — birkaç hafta süre tanı.' },
  none: { en: 'A domestic trip, so no border formalities.', tr: 'Yurt içi gezi, sınır işlemi yok.' },
};

/** Structured visa facts for a destination (derived, not hard-coded). */
export function visaFacts(country) {
  const vsTR = visaStatus('TR', country);
  const vsGlobal = visaStatus('GLOBAL', country);
  const fixTR = defaultFixed('TR', country);
  return {
    vsTR,
    vsGlobal,
    feeTR: Math.round(fixTR.visa),
    feeGlobal: Math.round(country.visa.GLOBAL ?? 0),
    maxStay: country.maxStay,
    voa: !!country.voa,
    idCardTR: !!country.idCardTR,
    insurance: Math.round(country.insurance ?? 0),
    noteTR: STATUS_NOTE[vsTR],
    noteGlobal: STATUS_NOTE[vsGlobal],
  };
}
