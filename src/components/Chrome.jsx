import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Lightweight site chrome: a thin scroll-progress bar and a back-to-top button.
 * One passive scroll listener, rAF-throttled. The progress bar is updated via a
 * ref (no re-render); the button only re-renders when its visibility flips.
 */
export function ScrollChrome({ topLabel }) {
  const [show, setShow] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      setShow(y > 500);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" ref={bar}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-emerald-500 will-change-transform"
        style={{ transform: 'scaleX(0)' }} />
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={topLabel} title={topLabel}
        className={`fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-white shadow-lg ring-1 ring-black/10 transition-all duration-300 hover:bg-emerald-600 ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}>
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
