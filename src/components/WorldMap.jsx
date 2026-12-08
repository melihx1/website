import { useState } from 'react';
import { MapPinned } from 'lucide-react';

// Equirectangular projection → percentage position inside the map box.
const left = (lng) => ((lng + 180) / 360) * 100;
const top = (lat) => ((90 - lat) / 180) * 100;

// Simplified continent silhouettes (viewBox 0 0 1000 500). Cosmetic backdrop —
// the real data is the pins placed by actual coordinates on top.
const LAND = [
  'M235,90 C300,100 310,160 285,215 C315,250 300,315 255,375 C210,400 180,350 195,300 C165,260 170,200 185,165 C165,135 185,100 235,90 Z',
  'M470,98 C540,92 600,105 590,135 C600,165 540,170 495,162 C455,158 450,115 470,98 Z',
  'M470,170 C560,160 630,180 610,250 C600,320 560,382 505,372 C455,362 455,300 465,250 C445,215 445,185 470,170 Z',
  'M600,100 C720,88 860,95 895,140 C915,185 880,222 835,226 C872,252 850,296 795,292 C740,302 700,250 690,210 C650,216 610,190 605,160 C585,140 580,115 600,100 Z',
];

/** Lightweight, dependency-free world map: tap a flag to load that destination. */
export function WorldMap({ countries, lang, t, onPick }) {
  const [hover, setHover] = useState(null);
  return (
    <section className="card overflow-hidden p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <MapPinned className="h-5 w-5 text-sunset-500" />
        <h2 className="text-xl font-bold">{t.mapTitle}</h2>
      </div>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.mapSub}</p>

      <div className="relative mt-4 w-full overflow-hidden rounded-2xl" style={{ aspectRatio: '1000 / 500' }}>
        <svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="ocean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d7f84" /><stop offset="1" stopColor="#083034" />
            </linearGradient>
          </defs>
          <rect width="1000" height="500" fill="url(#ocean)" />
          {/* faint graticule */}
          {[125, 250, 375].map((y) => <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#ffffff" strokeOpacity="0.06" />)}
          {[250, 500, 750].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="#ffffff" strokeOpacity="0.06" />)}
          {LAND.map((d, i) => <path key={i} d={d} fill="#2cc0c0" fillOpacity="0.22" stroke="#5bd9d6" strokeOpacity="0.3" strokeWidth="1.5" />)}
        </svg>

        {countries.map((c) => (
          <button key={c.id} type="button"
            onClick={() => onPick({ dest: c.id })}
            onMouseEnter={() => setHover(c.id)} onMouseLeave={() => setHover((h) => (h === c.id ? null : h))}
            aria-label={c.name[lang]} title={c.name[lang]}
            className="group absolute -translate-x-1/2 -translate-y-1/2 transition hover:z-20"
            style={{ left: `${left(c.lng)}%`, top: `${top(c.lat)}%` }}>
            <span className="block text-base leading-none drop-shadow transition group-hover:scale-125 sm:text-lg">{c.flag}</span>
            <span className={`pointer-events-none absolute left-1/2 top-full z-30 mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-ocean-950/90 px-2 py-0.5 text-[10px] font-semibold text-white transition ${hover === c.id ? 'opacity-100' : 'opacity-0'}`}>
              {c.name[lang]}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-slate-400">{t.mapHint}</p>
    </section>
  );
}
