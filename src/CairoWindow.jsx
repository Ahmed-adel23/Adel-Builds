import { useEffect, useRef, useState } from 'react';
import { STRINGS, t } from './content';
import WindowScene from './WindowScene';

/* A tall section with a sticky stage: scrolling through it moves the 3D
   scene from day to night, straight into the dark story section.
   three.js is loaded only when the section gets close. */
export default function CairoWindow({ lang, reduced }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const headingRef = useRef(null);
  const fadeRef = useRef(null);
  const fitRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const s = STRINGS.window;

  useEffect(() => {
    const section = sectionRef.current;
    let api = null;
    let cancelled = false;
    let loading = false;
    let visible = false;
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = section.getBoundingClientRect();
        const range = r.height - window.innerHeight;
        /* Reduced motion: one still golden-hour frame, no scrubbing. */
        const p = reduced || range <= 0 ? 0.3 : Math.min(1, Math.max(0, -r.top / range));
        api?.setProgress(p);
        const dark = !reduced && p > 0.56;
        /* set on the node right away so the header reads it in this frame */
        section.setAttribute('data-theme', dark ? 'dark' : 'light');
        if (headingRef.current) headingRef.current.style.opacity = String(reduced ? 1 : Math.min(1, Math.max(0, 1 - (p - 0.24) / 0.1)));
        if (fadeRef.current) fadeRef.current.style.opacity = String(reduced ? 0 : Math.max(0, (p - 0.9) / 0.1));
      });
    };

    const fit = () => api?.resize(headingRef.current.offsetTop + headingRef.current.offsetHeight);

    fitRef.current = fit;

    const load = async () => {
      if (loading) return;
      loading = true;
      try {
        const { createCairoScene } = await import('./scene/cairoScene');
        if (cancelled) return;
        api = createCairoScene(canvasRef.current);
        fit();
        if (import.meta.env.DEV) window.__cairo = api;
        api.setRunning(visible && !reduced);
        setReady(true);
        onScroll();
      } catch (err) {
        console.warn('3D scene unavailable, showing the illustration instead', err);
        if (!cancelled) setFailed(true);
      }
    };

    const near = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: '900px 0px' });
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      api?.setRunning(visible && !reduced);
    });
    document.fonts?.ready.then(() => !cancelled && fit());
    near.observe(section);
    seen.observe(section);

    const onResize = () => {
      fit();
      onScroll();
    };
    const onPointer = (e) => {
      if (reduced) return;
      api?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      seen.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      api?.dispose();
    };
  }, [reduced]);

  /* A language switch changes the heading height: refit, keep the scene. */
  useEffect(() => {
    fitRef.current?.();
  }, [lang]);

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      className={reduced ? 'relative h-[90svh]' : 'relative h-[280svh]'}
      aria-label={t(s.title, lang)}
    >
      <div className={`${reduced ? 'relative h-full' : 'sticky top-0 h-svh'} overflow-hidden bg-cream`}>
        {failed ? (
          <WindowScene className="h-full w-full" />
        ) : (
          <canvas
            ref={canvasRef}
            className={`block h-full w-full transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
            role="img"
            aria-label={t(s.alt, lang)}
          />
        )}
        <div ref={headingRef} className="pointer-events-none absolute inset-x-0 top-20 px-6 text-center">
          <h2 className="text-4xl font-bold leading-tight text-ink md:text-6xl">
            {t(s.title, lang)}
          </h2>
          {!reduced && (
            <p className="mt-2 text-sm font-semibold text-ink-soft md:text-base">
              {t(s.sub, lang)}
            </p>
          )}
        </div>
        <div ref={fadeRef} className="pointer-events-none absolute inset-0 bg-dark opacity-0" />
      </div>
    </section>
  );
}
