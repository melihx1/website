import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

const norm = (s) =>
  s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');

/** Searchable, keyboard-accessible country combobox. Matches EN and TR names. */
export default function CountrySelect({ id, countries, value, onChange, lang, t }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const wrap = useRef(null);
  const input = useRef(null);
  const list = useRef(null);
  const selected = countries.find((c) => c.id === value);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    const sorted = [...countries].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
    if (!q) return sorted;
    return sorted.filter((c) => [c.name.en, c.name.tr, c.city, c.id].some((s) => norm(s).includes(q)));
  }, [countries, query, lang]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', close);
    input.current?.focus();
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const pick = (c) => {
    onChange(c.id);
    setOpen(false);
    setQuery('');
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); filtered[active] && pick(filtered[active]); }
    else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div ref={wrap} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="field flex items-center gap-2.5 text-left"
      >
        <span className="text-xl leading-none">{selected?.flag}</span>
        <span className="flex-1 truncate">{selected?.name[lang]}</span>
        <ChevronDown className={`h-4 w-4 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-ocean-900">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 dark:border-white/10">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              ref={input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKey}
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent py-2.5 text-sm outline-none"
              role="combobox"
              aria-controls={`${id}-list`}
              aria-expanded="true"
            />
          </div>
          <ul ref={list} id={`${id}-list`} role="listbox" className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 && <li className="px-3 py-3 text-sm text-slate-500">{t.noResults}</li>}
            {filtered.map((c, i) => (
              <li
                key={c.id}
                role="option"
                aria-selected={c.id === value}
                onPointerEnter={() => setActive(i)}
                onClick={() => pick(c)}
                className={`flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm ${
                  i === active ? 'bg-emerald-50 dark:bg-emerald-500/10' : ''
                }`}
              >
                <span className="text-lg leading-none">{c.flag}</span>
                <span className="flex-1 font-medium">{c.name[lang]}</span>
                <span className="text-xs text-slate-400">{c.city}</span>
                {c.id === value && <Check className="h-4 w-4 text-emerald-500" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
