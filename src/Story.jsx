import { useEffect, useRef } from 'react';
import { JOURNEY, STRINGS, t } from './content';

/* The story told once, as a timeline: an orange line draws itself with the
   scroll and each chapter lights up as the line reaches it. */
export default function Story({ lang, reduced }) {
  const listRef = useRef(null);
  const s = STRINGS.story;
  const chapters = JOURNEY.filter((step) => step.row);
  const paragraphs = t(s.paragraphs, lang);

  useEffect(() => {
    const list = listRef.current;
    const items = [...list.querySelectorAll('[data-chapter]')];
    if (reduced) {
      list.style.setProperty('--drawn', '1');
      items.forEach((el) => el.classList.add('is-lit'));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = list.getBoundingClientRect();
      const mark = window.innerHeight * 0.72;
      list.style.setProperty('--drawn', String(Math.min(1, Math.max(0, (mark - r.top) / r.height))));
      items.forEach((el) => el.classList.toggle('is-lit', el.getBoundingClientRect().top < mark));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced, lang]);

  return (
    <section id="story" data-theme="dark" className="scroll-mt-16 bg-dark text-dark-primary">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="max-w-3xl text-4xl font-bold leading-snug md:text-6xl">{t(s.title, lang)}</h2>
        <ol ref={listRef} className="timeline mt-14 md:mt-20">
          {chapters.map((step, i) => (
            <li key={step.org.en} data-chapter className="chapter grid gap-3 pb-14 last:pb-0 md:grid-cols-[16rem_1fr] md:gap-10">
              <span className="chapter-dot" aria-hidden="true" />
              <div>
                <p className="text-lg font-bold text-accent">
                  <bdi>{t(step.org, lang)}</bdi>
                </p>
                <p className="mt-1 text-sm text-dark-muted">
                  <bdi>{t(step.period, lang)}</bdi>
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold md:text-3xl">{t(step.row.title, lang)}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-dark-secondary">{paragraphs[i]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
