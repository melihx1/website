import { ChevronDown } from 'lucide-react';

/**
 * Collapsible section built on native <details>/<summary> — no JS, accessible,
 * and keeps the page light. Groups secondary tools so the page stays clean.
 */
export function Section({ title, icon: Icon, hint, defaultOpen = false, children }) {
  return (
    <details open={defaultOpen} className="group card overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        {Icon && (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sunset-50 text-sunset-600 dark:bg-sunset-500/10 dark:text-sunset-400">
            <Icon className="h-5 w-5" />
          </span>
        )}
        <span className="flex-1">
          <span className="block font-bold">{title}</span>
          {hint && <span className="block text-xs text-slate-500 dark:text-slate-400">{hint}</span>}
        </span>
        <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
      </summary>
      <div className="space-y-6 border-t border-slate-200/70 p-4 dark:border-white/10 sm:p-5">
        {children}
      </div>
    </details>
  );
}
