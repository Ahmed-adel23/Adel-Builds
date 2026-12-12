import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { JOURNEY, LINKS, MARQUEE, PROJECTS, SERVICES, STRINGS, t } from './content';
import { ringPaths } from './contours';
import WindowScene from './WindowScene';

/* ---------- small inline icons (one set, currentColor, 1.5 stroke) ---------- */

function Icon({ d, size = 18, filled = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6',
  phone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  external: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6 M15 3h6v6 M10 14L21 3',
  arrowDown: 'M12 5v14 M19 12l-7 7-7-7',
  arrowUpLeft: 'M7 17L17 7 M7 7h10v10',
  chevronLeft: 'M15 18l-6-6 6-6',
  chevronRight: 'M9 18l6-6-6-6',
  copy: 'M9 9h13v13H9z M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3',
  pause: 'M9 5h2.5v14H9z M14.5 5H17v14h-2.5z',
  play: 'M7 4l13 8-13 8z',
  github:
    'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  linkedin:
    'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  whatsapp:
    'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
};

/* ---------- scroll reveal ---------- */

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Eyebrow({ children, center = false, dark = false }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-sm font-semibold ${
        dark ? 'text-accent' : 'text-accent-dark'
      } ${center ? 'justify-center' : ''}`}
    >
      <span className={`inline-block h-px w-10 ${dark ? 'bg-accent' : 'bg-accent-dark'}`} aria-hidden="true" />
      {children}
    </p>
  );
}

/* ---------- topographic contour field ---------- */

function ContourField({ rings, numbers, viewBox = '0 0 1440 900', className = '' }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {rings.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {numbers &&
        numbers.map((n, i) => (
          <text key={i} x={n.x} y={n.y} fontSize="11" fill="currentColor" opacity="0.7">
            {n.label}
          </text>
        ))}
    </svg>
  );
}

const HERO_RINGS = [
  ...ringPaths({ count: 9, cx: 1080, cy: 420, r0: 90, step: 95, seed: 11 }),
  ...ringPaths({ count: 5, cx: 170, cy: 730, r0: 55, step: 70, seed: 23 }),
];
const HERO_NUMBERS = [
  { x: 1180, y: 300, label: '120' },
  { x: 1245, y: 520, label: '240' },
  { x: 980, y: 640, label: '360' },
  { x: 760, y: 300, label: '480' },
];
const PORTRAIT_RINGS = ringPaths({ count: 9, cx: 200, cy: 260, r0: 36, step: 30, seed: 5, squash: 1 });

/* ---------- app ---------- */

export default function App() {
  const [lang, setLang] = useState('ar');
  const [contoursOn, setContoursOn] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [headerDark, setHeaderDark] = useState(false);
  const s = STRINGS;

  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  );
  const hoverCapable = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    [],
  );

  const pinned = !reduced && !mobile;

  const heroSectionRef = useRef(null);
  const heroContentRef = useRef(null);
  const portraitRef = useRef(null);
  const portraitContoursRef = useRef(null);
  const driftRef = useRef(null);
  const driftResumeRef = useRef(0);
  const contoursFaintRef = useRef(null);
  const windowLayerRef = useRef(null);
  const windowHeadingRef = useRef(null);
  const workSectionRef = useRef(null);
  const workTrackRef = useRef(null);
  const workSTRef = useRef(null);
  const lenisRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'أحمد عادل عبد الحميد — Full-Stack Developer'
        : 'Ahmed Adel Abd Elhameed — Full-Stack Developer';
  }, [lang]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* Header adapts to the section behind it (dark over dark sections). */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = 100;
      let dark = false;
      document.querySelectorAll('section[data-theme], footer[data-theme]').forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) dark = sec.getAttribute('data-theme') === 'dark';
      });
      setHeaderDark(dark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* Lenis smooth scroll + GSAP pinned scenes (desktop, motion allowed). */
  useEffect(() => {
    if (!pinned) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      /* Hero morph: portrait grows, name slides away, contours multiply,
         then the Cairo window scene fades in. */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: 'top top',
          end: '+=140%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.to(heroContentRef.current, { yPercent: -10, opacity: 0, duration: 0.45, ease: 'none' }, 0)
        .to(portraitRef.current, { scale: 1.16, duration: 0.5, ease: 'none' }, 0)
        .to(contoursFaintRef.current, { opacity: 0.55, duration: 0.5, ease: 'none' }, 0)
        .fromTo(
          windowLayerRef.current,
          { opacity: 0, scale: 1.12 },
          { opacity: 1, scale: 1, duration: 0.55, ease: 'none' },
          0.45,
        )
        .fromTo(
          windowHeadingRef.current,
          { y: 44, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, ease: 'none' },
          0.7,
        );

      /* Works carousel: vertical scroll drives the track horizontally. */
      const track = workTrackRef.current;
      const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const dirSign = lang === 'ar' ? 1 : -1;
      workSTRef.current = gsap
        .to(track, {
          x: () => dirSign * getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: workSectionRef.current,
            start: 'top top',
            end: () => '+=' + getDist(),
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActiveIndex(Math.round(self.progress * (PROJECTS.length - 1))),
          },
        })
        .scrollTrigger;
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', onLoad);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      workSTRef.current = null;
    };
  }, [pinned, lang]);

  /* Anchor links: smooth-scroll through Lenis when it is active. */
  const handleAnchor = useCallback(
    (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 32, duration: 1.2 });
      else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    },
    [reduced],
  );

  /* Portrait contour patch follows the pointer (mouse or finger). */
  const onPortraitMove = useCallback((e) => {
    if (!portraitContoursRef.current || !portraitRef.current) return;
    /* Touch: pause the idle drift while the finger drives the patch. */
    if (e.pointerType === 'touch' && driftRef.current) {
      driftRef.current.tx.pause();
      driftRef.current.ty.pause();
      if (driftResumeRef.current) clearTimeout(driftResumeRef.current);
    }
    const rect = portraitRef.current.getBoundingClientRect();
    portraitContoursRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    portraitContoursRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);

  const onPortraitLeave = useCallback(() => {
    if (!portraitContoursRef.current) return;
    if (driftRef.current) {
      /* Touch: hand the patch back to the idle drift after a beat. */
      driftResumeRef.current = window.setTimeout(() => {
        driftRef.current?.tx.play();
        driftRef.current?.ty.play();
      }, 1200);
    } else {
      portraitContoursRef.current.style.setProperty('--mx', '-500px');
      portraitContoursRef.current.style.setProperty('--my', '-500px');
    }
  }, []);

  /* Touch devices have no hover: drift the portrait contour patch on its own
     so the animation is visible on phones without a mouse. */
  useEffect(() => {
    if (hoverCapable || reduced) return;
    const el = portraitContoursRef.current;
    const fig = portraitRef.current;
    if (!el || !fig) return;
    const pos = { x: 0.62, y: 0.35 };
    let rect = fig.getBoundingClientRect();
    const apply = () => {
      if (rect.width === 0) return;
      el.style.setProperty('--mx', `${pos.x * rect.width}px`);
      el.style.setProperty('--my', `${pos.y * rect.height}px`);
    };
    const onResize = () => {
      rect = fig.getBoundingClientRect();
      apply();
    };
    apply();
    window.addEventListener('resize', onResize);
    const tx = gsap.to(pos, {
      x: 0.2,
      duration: 6,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      onUpdate: apply,
    });
    const ty = gsap.to(pos, {
      y: 0.72,
      duration: 8.5,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      onUpdate: apply,
    });
    driftRef.current = { tx, ty };
    return () => {
      window.removeEventListener('resize', onResize);
      if (driftResumeRef.current) clearTimeout(driftResumeRef.current);
      tx.kill();
      ty.kill();
      driftRef.current = null;
    };
  }, [hoverCapable, reduced]);

  /* Works counter in swipe mode (mobile / reduced motion). */
  const onTrackScroll = useCallback(() => {
    if (pinned) return;
    const track = workTrackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActiveIndex(best);
  }, [pinned]);

  const goToProject = useCallback(
    (i) => {
      const n = PROJECTS.length;
      const clamped = Math.max(0, Math.min(n - 1, i));
      setActiveIndex(clamped);
      if (pinned && workSTRef.current && lenisRef.current) {
        const st = workSTRef.current;
        lenisRef.current.scrollTo(st.start + (clamped / (n - 1)) * (st.end - st.start), {
          duration: 1.4,
        });
      } else {
        cardRefs.current[clamped]?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    },
    [pinned, reduced],
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = LINKS.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  }, []);

  const toggleLang = () => setLang(lang === 'ar' ? 'en' : 'ar');
  const name = t(s.hero.name, lang);
  const contactTitle = t(s.contact.title, lang);
  const counter =
    lang === 'ar'
      ? `المشروع ${activeIndex + 1} من ${PROJECTS.length}`
      : `Project ${activeIndex + 1} of ${PROJECTS.length}`;

  const navLinks = [
    { href: '#story', label: t(s.nav.story, lang) },
    { href: '#work', label: t(s.nav.work, lang) },
    { href: '#findme', label: t(s.nav.findme, lang) },
    { href: '#contact', label: t(s.nav.contact, lang) },
  ];

  const windowHeading = (
    <div className="pointer-events-none absolute inset-x-0 top-16 px-6 text-center md:top-24">
      <p className="text-base font-semibold text-accent-dark md:text-lg">{t(s.window.sub, lang)}</p>
      <h2 className="mt-2 text-4xl font-bold leading-tight text-ink md:text-7xl">
        {t(s.window.title, lang)}
      </h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream text-primary" onClick={handleAnchor}>
      <a href="#main" className="skip-link">
        {lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content'}
      </a>

      {/* ---------- header ---------- */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur transition-colors ${
          headerDark
            ? 'border-dark-line bg-dark/90 text-dark-primary'
            : 'border-line bg-cream/90 text-primary'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="text-2xl font-bold">
            {lang === 'ar' ? 'أحمد' : 'Ahmed'}
            <span className="text-accent">.</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="main">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium opacity-80 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleLang}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
              headerDark
                ? 'border-dark-line bg-dark-card text-dark-primary hover:border-accent'
                : 'border-line bg-paper text-primary hover:border-accent-dark'
            }`}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
        </div>
      </header>

      <main id="main">
        {/* ---------- hero (pinned scroll scene on desktop) ---------- */}
        <section
          id="top"
          ref={heroSectionRef}
          data-theme="light"
          className={`relative overflow-hidden ${contoursOn ? 'contours-on' : ''}`}
        >
          <div className="relative flex min-h-svh flex-col justify-center py-16 md:h-svh md:min-h-[640px] md:py-0">
            {/* contour layers */}
            <div ref={contoursFaintRef} className="contour-layer text-muted">
              <ContourField rings={HERO_RINGS} numbers={HERO_NUMBERS} className="contour-faint" />
            </div>
            <div className="contour-layer text-ink">
              <ContourField rings={HERO_RINGS} className="contour-dense" />
            </div>

            <div ref={heroContentRef} className="relative mx-auto w-full max-w-6xl px-6">
              <div className="grid items-center gap-12 md:grid-cols-2">
                <figure
                  ref={portraitRef}
                  className="relative mx-auto w-full max-w-md"
                  onPointerMove={onPortraitMove}
                  onPointerLeave={onPortraitLeave}
                >
                  <div className="overflow-hidden rounded-2xl border border-line bg-paper">
                    <img
                      src={`${import.meta.env.BASE_URL}profile-photo.jpg`}
                      alt={lang === 'ar' ? 'أحمد عادل عبد الحميد' : 'Ahmed Adel Abd Elhameed'}
                      className="aspect-[3/4] w-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                  <div ref={portraitContoursRef} className="portrait-contours text-ink">
                    <ContourField viewBox="0 0 400 520" rings={PORTRAIT_RINGS} />
                  </div>
                  <figcaption className="absolute inset-x-4 bottom-4 rounded-xl border border-line bg-cream/90 px-4 py-3 backdrop-blur">
                    <p className="text-sm font-semibold text-primary">
                      {lang === 'ar' ? 'أحمد عادل عبد الحميد' : 'Ahmed Adel Abd Elhameed'}
                    </p>
                    <p className="text-sm text-muted">
                      <bdi>Full-Stack Developer</bdi> · <bdi>15,000+</bdi>{' '}
                      {lang === 'ar' ? 'متعلّم' : 'learners'}
                    </p>
                  </figcaption>
                </figure>
                <div className="order-first md:order-none">
                  <p className="mb-6 text-sm font-semibold text-accent-dark">{t(s.hero.kicker, lang)}</p>
                  <h1 className="text-6xl font-bold leading-[1.05] md:text-7xl lg:text-8xl">
                    {name.slice(0, -1)}
                    <span className="text-accent">.</span>
                  </h1>
                  <p className="mt-4 text-xl font-semibold text-accent-dark">
                    <bdi>{t(s.hero.role, lang)}</bdi>
                  </p>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary">
                    {t(s.hero.intro, lang)}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href="#work"
                      className="rounded-lg bg-accent-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-accent"
                    >
                      {t(s.hero.ctaWork, lang)}
                    </a>
                    <a
                      href={`mailto:${LINKS.email}`}
                      className="rounded-lg border border-line bg-paper px-6 py-3 font-semibold text-primary transition-colors hover:border-accent-dark"
                    >
                      {t(s.hero.ctaContact, lang)}
                    </a>
                  </div>
                  <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      <dd>{t(s.hero.facts.experience, lang)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      <dd>{t(s.hero.facts.degree, lang)}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      <dd>{t(s.hero.facts.location, lang)}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* hero bottom bar */}
              <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-sm font-medium text-muted">
                <button
                  type="button"
                  onClick={() => setContoursOn(!contoursOn)}
                  aria-pressed={contoursOn}
                  className={`rounded-lg border px-4 py-2 font-semibold transition-colors ${
                    contoursOn
                      ? 'border-ink bg-ink text-cream'
                      : 'border-line bg-paper text-primary hover:border-accent-dark'
                  }`}
                >
                  {contoursOn ? t(s.hero.contoursHide, lang) : t(s.hero.contours, lang)}
                </button>
                {hoverCapable && (
                  <span className="hidden md:inline">{t(s.hero.hint, lang)}</span>
                )}
                <a href="#story" className="flex items-center gap-2 transition-colors hover:text-primary">
                  {t(s.hero.goStory, lang)}
                  <Icon d={ICONS.arrowDown} size={16} />
                </a>
              </div>
            </div>

            {/* window scene — fades in at the end of the scroll morph */}
            {pinned && (
              <div ref={windowLayerRef} className="pointer-events-none absolute inset-0 opacity-0">
                <WindowScene className="h-full w-full" />
                <div ref={windowHeadingRef} className="pointer-events-none absolute inset-0 opacity-0">
                  {windowHeading}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* window scene as its own section (mobile / reduced motion) */}
        {!pinned && (
          <section data-theme="light" className="relative overflow-hidden border-t border-line" aria-label={t(s.window.title, lang)}>
            <div className="relative h-[80vh] min-h-[540px]">
              <WindowScene className="h-full w-full" />
              {windowHeading}
            </div>
          </section>
        )}

        {/* ---------- story (dark) ---------- */}
        <section id="story" data-theme="dark" className="scroll-mt-24 bg-dark text-dark-primary">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow dark>{t(s.story.eyebrow, lang)}</Eyebrow>
              <h2 className="max-w-3xl text-4xl font-bold leading-snug md:text-6xl">
                {t(s.story.title, lang)}
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {t(s.story.paragraphs, lang).map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-dark-secondary">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- work (pinned horizontal carousel on desktop) ---------- */}
        <section
          id="work"
          ref={workSectionRef}
          data-theme="light"
          className="relative scroll-mt-24 overflow-hidden border-t border-line bg-paper"
        >
          <div className="flex min-h-svh flex-col justify-center py-10 md:h-svh md:py-4">
            <div className="mx-auto w-full max-w-6xl px-6">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <Eyebrow>{t(s.work.eyebrow, lang)}</Eyebrow>
                    <h2 className="text-3xl font-bold md:text-4xl">{t(s.work.title, lang)}</h2>
                  </div>
                  <p className="text-sm font-medium text-muted">{t(s.work.keepScrolling, lang)}</p>
                </div>
              </Reveal>
            </div>

            <div
              ref={workTrackRef}
              className="works-track mt-6 ps-[max(1.5rem,calc((100vw_-_72rem)/2_+_1.5rem))]"
              onScroll={onTrackScroll}
            >
              {PROJECTS.map((project, i) => (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="project-card works-card flex flex-col overflow-hidden rounded-2xl border border-line bg-cream"
                >
                  <div className="relative aspect-[1000/440] overflow-hidden bg-sand">
                    <img src={project.image} alt={t(project.title, lang)} className="project-img" loading="lazy" />
                    <span className="absolute top-4 start-4 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
                      <bdi>{t(project.category, lang)}</bdi>
                    </span>
                    {project.featured && (
                      <span className="absolute top-4 end-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
                        {t(s.work.featured, lang)}
                      </span>
                    )}
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t(s.work.live, lang)} — ${t(project.title, lang)}`}
                      className="absolute bottom-4 end-4 flex h-11 w-11 items-center justify-center rounded-full bg-accent-dark text-white transition-colors hover:bg-accent"
                    >
                      <span className="flip-rtl">
                        <Icon d={ICONS.arrowUpLeft} size={18} />
                      </span>
                    </a>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold">{t(project.title, lang)}</h3>
                    <p className="mt-2 line-clamp-2 leading-relaxed text-secondary">{t(project.desc, lang)}</p>
                    <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
                      <div className="flex gap-3">
                        <dt className="w-20 shrink-0 font-semibold text-accent-dark">{t(s.work.frontend, lang)}</dt>
                        <dd className="text-secondary">
                          <bdi>{t(project.frontend, lang)}</bdi>
                        </dd>
                      </div>
                      <div className="flex gap-3">
                        <dt className="w-20 shrink-0 font-semibold text-accent-dark">{t(s.work.backend, lang)}</dt>
                        <dd className="text-secondary">
                          <bdi>{t(project.backend, lang)}</bdi>
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-accent-dark px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent"
                      >
                        {t(s.work.live, lang)}
                        <Icon d={ICONS.external} size={14} />
                      </a>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-accent-dark"
                        >
                          <Icon d={ICONS.github} size={16} />
                          {t(s.work.code, lang)}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mx-auto mt-6 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => goToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label={t(s.work.prev, lang)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream transition-colors hover:border-accent-dark disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon d={lang === 'ar' ? ICONS.chevronRight : ICONS.chevronLeft} size={18} />
                </button>
                <p className="min-w-28 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                  {counter}
                </p>
                <button
                  type="button"
                  onClick={() => goToProject(activeIndex + 1)}
                  disabled={activeIndex === PROJECTS.length - 1}
                  aria-label={t(s.work.next, lang)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-cream transition-colors hover:border-accent-dark disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon d={lang === 'ar' ? ICONS.chevronLeft : ICONS.chevronRight} size={18} />
                </button>
              </div>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent-dark transition-colors hover:text-accent"
              >
                {t(s.work.browseAll, lang)}
                <span className="flip-rtl">
                  <Icon d={ICONS.arrowUpLeft} size={16} />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- journey ---------- */}
        <section id="journey" data-theme="light" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>{t(s.journey.eyebrow, lang)}</Eyebrow>
              <h2 className="text-3xl font-bold md:text-5xl">{t(s.journey.title, lang)}</h2>
            </Reveal>
            <div className="mt-12 border-b border-line">
              {JOURNEY.filter((step) => step.row).map((step) => (
                <Reveal key={t(step.org, lang)}>
                  <div className="flex items-center gap-6 border-t border-line py-8">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-accent-dark">
                        <bdi>{t(step.period, lang)}</bdi> · <bdi>{t(step.org, lang)}</bdi>
                      </p>
                      <h3 className="mt-2 text-2xl font-bold md:text-3xl">{t(step.row.title, lang)}</h3>
                      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">{t(step.row.desc, lang)}</p>
                    </div>
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-paper"
                      aria-hidden="true"
                    >
                      <span className="flip-rtl">
                        <Icon d={ICONS.arrowUpLeft} size={20} />
                      </span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- find me ---------- */}
        <section id="findme" data-theme="light" className="scroll-mt-24 border-t border-line bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>{t(s.findme.eyebrow, lang)}</Eyebrow>
              <h2 className="text-3xl font-bold md:text-5xl">{t(s.findme.title, lang)}</h2>
            </Reveal>
            <div className="mt-12 border-b border-line">
              {s.findme.rows.map((row) => (
                <Reveal key={t(row.label, lang)}>
                  <a
                    href={row.href}
                    target={row.href.endsWith('.pdf') ? undefined : '_blank'}
                    rel={row.href.endsWith('.pdf') ? undefined : 'noreferrer'}
                    download={row.href.endsWith('.pdf') || undefined}
                    className="group flex items-center gap-6 border-t border-line py-6 transition-colors hover:bg-sand/60"
                  >
                    <span className="flex-1 text-xl font-bold md:text-2xl">{t(row.label, lang)}</span>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-cream transition-colors group-hover:border-accent-dark group-hover:text-accent-dark">
                      <span className="flip-rtl">
                        <Icon d={ICONS.arrowUpLeft} size={20} />
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- services ---------- */}
        <section id="services" data-theme="light" className="scroll-mt-24 border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>{t(s.services.eyebrow, lang)}</Eyebrow>
              <h2 className="text-3xl font-bold md:text-5xl">{t(s.services.title, lang)}</h2>
            </Reveal>
            <div className="mt-12 border-b border-line">
              {SERVICES.slice(0, 2).map((service) => (
                <Reveal key={t(service.title, lang)}>
                  <div className="flex items-center gap-6 border-t border-line py-8">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold md:text-3xl">{t(service.title, lang)}</h3>
                      <p className="mt-2 max-w-2xl leading-relaxed text-secondary">
                        {t(service.desc, lang)}
                      </p>
                    </div>
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-paper"
                      aria-hidden="true"
                    >
                      <span className="flip-rtl">
                        <Icon d={ICONS.arrowUpLeft} size={20} />
                      </span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- toolkit ---------- */}
        <section id="toolkit" data-theme="light" className="scroll-mt-24 border-t border-line bg-paper">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal>
              <Eyebrow>{t(s.toolkit.eyebrow, lang)}</Eyebrow>
              <h2 className="text-3xl font-bold md:text-5xl">{t(s.toolkit.title, lang)}</h2>
            </Reveal>
            <Reveal>
              <div className="marquee mt-12" dir="ltr">
                <div className={`marquee-track ${marqueePaused ? 'paused' : ''}`}>
                  {[...MARQUEE, ...MARQUEE].map((item, i) => (
                    <span
                      key={i}
                      aria-hidden={i >= MARQUEE.length}
                      className="flex items-center gap-2 rounded-full border border-line bg-cream px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
                    >
                      <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                      <bdi>{item}</bdi>
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setMarqueePaused(!marqueePaused)}
                  aria-pressed={marqueePaused}
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-cream px-4 py-2 text-sm font-semibold transition-colors hover:border-accent-dark"
                >
                  <Icon d={marqueePaused ? ICONS.play : ICONS.pause} size={16} filled={marqueePaused} />
                  {marqueePaused ? t(s.toolkit.resume, lang) : t(s.toolkit.pause, lang)}
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- contact (dark) ---------- */}
        <section id="contact" data-theme="dark" className="scroll-mt-24 bg-dark text-dark-primary">
          <div className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-6 py-20 md:py-28">
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <Eyebrow center dark>
                  {t(s.contact.eyebrow, lang)}
                </Eyebrow>
                <h2 className="text-4xl font-bold leading-tight md:text-6xl">
                  {contactTitle.slice(0, -1)}
                  <span className="text-accent">{lang === 'ar' ? '؟' : '?'}</span>
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-dark-secondary">{t(s.contact.text, lang)}</p>
                <div className="mt-8">
                  <a
                    href={`mailto:${LINKS.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent-dark px-6 py-3 font-semibold text-white transition-colors hover:bg-accent"
                  >
                    <Icon d={ICONS.mail} size={18} />
                    {t(s.contact.emailMe, lang)}
                  </a>
                  <p className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${LINKS.email}`}
                      className="text-lg font-semibold text-accent hover:text-dark-primary"
                      dir="ltr"
                    >
                      {LINKS.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-2 rounded-lg border border-dark-line bg-dark-card px-3 py-1.5 text-sm font-semibold text-dark-primary transition-colors hover:border-accent"
                    >
                      <Icon d={ICONS.copy} size={14} />
                      {t(s.contact.copyEmail, lang)}
                    </button>
                  </p>
                  {copied && (
                    <p className="mt-2 text-sm font-semibold text-accent" role="status">
                      {t(s.contact.copied, lang)}
                    </p>
                  )}
                </div>
                <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <li>
                    <a
                      href={LINKS.phoneHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-dark-line bg-dark-card px-4 py-2 text-sm font-semibold text-dark-primary transition-colors hover:border-accent"
                    >
                      <Icon d={ICONS.phone} size={16} />
                      <span dir="ltr">{LINKS.phone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={LINKS.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-dark-line bg-dark-card px-4 py-2 text-sm font-semibold text-dark-primary transition-colors hover:border-accent"
                    >
                      <Icon d={ICONS.whatsapp} size={16} />
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a
                      href={LINKS.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-dark-line bg-dark-card px-4 py-2 text-sm font-semibold text-dark-primary transition-colors hover:border-accent"
                    >
                      <Icon d={ICONS.github} size={16} />
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href={LINKS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-dark-line bg-dark-card px-4 py-2 text-sm font-semibold text-dark-primary transition-colors hover:border-accent"
                    >
                      <Icon d={ICONS.linkedin} size={16} />
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- footer (dark) ---------- */}
      <footer data-theme="dark" className="border-t border-dark-line bg-dark text-dark-secondary">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm">
          <p>
            © 2026 {t(s.footer.line, lang)} · {t(s.footer.location, lang)}
          </p>
          <nav className="flex flex-wrap items-center gap-5" aria-label="footer">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-dark-primary">
                {l.label}
              </a>
            ))}
          </nav>
          <p>{t(s.footer.built, lang)}</p>
        </div>
      </footer>
    </div>
  );
}
