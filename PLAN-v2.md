# Portfolio v2 — Plan (Rasas-style, full experience)

Source: exploration of https://rasas.co/portfolio2/ar/ on 2026-12-12 (browser, section by section, controls tested, EN mirror checked). v1 (static story portfolio) already exists in this folder; v2 adds the full interactive experience below. Nothing here copies Rasas's photos, artwork, or copy — structure, motion and feel are the reference; all content is Ahmed Adel's own.

## 1. Direction (five lines)

- **Product:** bilingual story-driven portfolio for Ahmed Adel, Full-Stack Developer — a site you explore by scrolling, not a page you skim.
- **Character:** confident, warm, Egyptian; a builder of real products (EdTech, internal systems), not a template.
- **World:** cream paper, near-black ink type, one burnt-orange accent; dark ink sections for the story and the contact (inversion).
- **Moments:** hero portrait with a pointer-following contour reveal; a scroll morph into a "window" scene; a pinned horizontal works carousel; a pausable toolkit marquee; copy-email confirmation.
- **Signature:** the topographic contour-line motif + the orange full stop after his name + the scroll-driven window transition.

## 2. Visual system — DECIDED 2026-12-12: Option A (cream + burnt orange, like Rasas)

- Cream background `#f4efe4`-ish, near-black text, burnt-orange accent (full stop after the name, arrows, CTAs). Huge tight display type, Arabic headings right-aligned.
- Sticky header throughout, adapting to the section behind it (cream over light sections, dark/translucent over dark sections). "Skip to content" link.

## 3. Section map — Rasas behavior → Ahmed's version

### 3.1 Header (sticky)
- Logo "أحمد." (EN: "Ahmed.") + nav: قصتي / مشاريعي / وين تلاقيني / تواصل معي + EN/عربي toggle. Adapts over dark sections.

### 3.2 Hero — scroll-driven scene (not a static banner)
- Eyebrow: "تصميم وتطوير مواقع من مصر" / EN "Web design & development from Egypt". Giant name "أحمد عادل." with orange full stop. Full-height portrait (graduation photo) holding the phone toward the camera — reuse v1 asset.
- Faint topographic contour lines over the cream background, small numbers along them.
- **Pointer contour reveal:** moving the pointer over the portrait shows a local contour/distortion patch following the cursor (canvas/SVG overlay layer on top of the photo).
- **"أظهر الخطوط" toggle** (bottom): pressed state fills black; contour lines become dense and visible across the whole hero.
- **"حرّك المؤشر عالصورة"** hint centred; **"انتقل للقصّة ↓"** smooth-scrolls to #story.

### 3.3 Hero → window transition (pinned, scroll-scrubbed)
- Scrolling down: portrait grows/shifts, name slides, contours multiply, scene morphs into a full-screen illustrated "window" view.
- **Ahmed's scene (new asset, to create):** a window overlooking Cairo/10th of Ramadan skyline with a floating laptop / code window — his motif, replacing Rasas's Amman window + flying taxi. Heading over it: "من شباك القاهرة" / EN "From a Cairo window", plus "أعمال مختارة / Selected work".
- Implementation: pinned section, vertical scroll drives the morph (GSAP ScrollTrigger scrub).

### 3.4 Story — dark section
- Dark (near-black) full section, huge cream headline: "القصة بتبدأ من شباك." / EN "A story begins at a window."
- Paragraph in his voice (AR Egyptian + EN): building websites you can explore; Zagazig → SEF → TechVision/TRACOVA → Kayfa, 15,000+ learners. Heading + paragraph fade/slide in on entry.

### 3.5 Selected work — pinned horizontal carousel
- Heading "أعمال مختارة" + "كمّل تمرير لتشوف المشاريع". Pinned section: vertical scroll drives cards horizontally (RTL: right-to-left), one large card centred, next card peeking in.
- **7 projects** (not 14), same order as v1: Kayfa, NGen, Social App, Adasah, FreshCart, Brand Aid, IndorePlants. Each card: device-mockup image (reuse v1 JPGs), category label, title, one-line description, circular diagonal-arrow button.
- Controls: "المشروع السابق / التالي" + counter "المشروع X من ٧" (single counter — do NOT reproduce Rasas's observed bug of two disagreeing counters). Below: "شوف كل المشاريع" → GitHub profile. Cards link to the live demo + GitHub (no case-study pages; he has none).

### 3.6 Journey — "كيف وصلت لهون؟"
- Three large stacked rows with circular arrows, hairline rules, fade/slide in on entry:
  1. البداية — SEF Academy: technical support + front-end, learning how users actually use products.
  2. الأنظمة الداخلية — TechVision: internal ops systems, TRACOVA packhouse platform, multi-company workflows.
  3. التعليم — Kayfa Academy: EdTech for 15,000+ learners, admin dashboard, instructor management, enrollment.

### 3.7 Find me — "وين تلاقيني؟"
- Four link rows, same row-with-arrow pattern: GitHub (شغلي وكودي) / LinkedIn (بروفايلي) / Nafezly (خدماتي) / حمّل السي في (CV download).

### 3.8 Services + toolkit — "خلّينا نشتغل سوا."
- Two large service rows: تصميم المواقع / تطوير المواقع (same copy direction as v1 services).
- "التقنيات اللي بستخدمها": continuous logo marquee, RTL, looping, with **"أوقف حركة التقنيات"** pause button (label flips to "شغّل حركة التقنيات"). His real stack only: React, Next.js, TypeScript, JavaScript, Node.js, Express, MongoDB, MySQL, Tailwind, Git, Postman, Vite, HTML, CSS. No Laravel/PHP/Python/PostgreSQL.

### 3.9 Contact / footer — dark section
- Dark footer, huge headline "عندك فكرة لموقع؟" (orange question mark) + subtext "احكيلي الموقع لمين، شو بدك الناس تقدر تعمل فيه، ومتى بدك تطلقه." + CTA "احكيلي عن مشروعك" (mailto) + email link + **"انسخ الإيميل"** button with inline confirmation "تم نسخ الإيميل." + footer nav + "© 2026 أحمد عادل · العاشر من رمضان، مصر".

### 3.10 English mirror
- Faithful LTR mirror at the same toggle: same sections, order, controls, interactions. Only direction, text and nav labels change.

## 4. Tech implementation

- **Stack:** keep v1's Vite + React 19 + Tailwind v4 (static, no backend).
- **Scroll:** GSAP + ScrollTrigger for the pinned scrubbed hero morph and the pinned horizontal works carousel. Lenis for smooth scroll (adds the buttery feel; optional but recommended).
- **Contour effect:** pre-generated SVG contour pattern + a pointer-following radial reveal mask over the hero portrait; the toggle switches the whole hero to dense contours. Canvas is an alternative if the SVG mask proves too heavy — decide during build.
- **Marquee:** CSS animation, pausable via the button (animation-play-state).
- **Copy email:** navigator.clipboard + inline confirmation text.
- **Adaptive header:** ScrollTrigger/IntersectionObserver toggling a dark/light header state per section.
- **Motion safety:** `prefers-reduced-motion` disables scrub animations; sections render in their final state. Touch devices: contour pointer effect off (toggle still works); carousel becomes swipeable horizontal scroll with snap + prev/next buttons.
- **Fonts:** IBM Plex Sans Arabic + Inter (already in v1).

## 5. Assets to create/reuse

- Reuse: graduation photo, 7 project mockup JPGs, all v1 copy as the content base.
- Create: illustrated "window" scene (Cairo skyline + floating laptop/code window) — SVG/AI illustration, new; contour SVG pattern (generated).
- No other new photos needed.

## 6. Content rules (unchanged from v1)

No BacCode, Ninja/Dojo, ShopSphere, TripNest, TaskFlow, Shopsy; no Laravel/PHP/Python/PostgreSQL/.NET; no "Product Owner"; no freelance line; no certificates section; Adasah/IndorePlants honestly "Static site — client-side only."; 3+ years, never 4.

## 7. Build phases

1. **Phase 1 — plan approval + color decision** (this doc; Ahmed picks Option A or B).
2. **Phase 2 — core:** header, hero + contours, window morph, story.
3. **Phase 3 — work:** horizontal carousel + journey + find-me.
4. **Phase 4 — close:** services/toolkit marquee + contact + EN mirror + polish.
5. **Phase 5 — verify:** desktop 1440 + mobile 390 screenshots per section (AR + EN), reduced-motion check, then show Ahmed → he creates the repo → push → Vercel.

## 8. Decisions needed from Ahmed before Phase 2

1. **Colors: Option A cream + burnt orange (like Rasas, recommended) or Option B dark + blue (like the current portfolio)?**
2. Window-scene motif: default is Cairo skyline + floating laptop/code window. (Override only if he wants something else.)
3. Hero photo: default is the graduation photo. (The newer black-shirt photo has an ID badge on a lanyard — not ideal for a hero.)
