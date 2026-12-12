# Ahmed Adel — Portfolio (Rasas-style rebuild)

A story-driven, bilingual portfolio for **Ahmed Adel Abd Elhameed**, Full-Stack Developer.
English (LTR) is the default language; Arabic (Egyptian dialect, RTL) is one toggle away.

Built with **Vite + React 19 + Tailwind CSS v4**. Static — no backend, no database.

## Sections

1. **Hero** — pinned scroll-transformation scene: cutout photo on a contour map scales up, a hard wipe converts the screen to a dark contour portrait, the portrait pixel-dissolves into a Code Window editor scene, then the camera zooms through the editor frame ("Inside the build.") into the story. Pointer/touch blob reveals the dark treatment; "Show lines" parks it; reduced motion gets a static hero + scene section
2. **My story** — his journey in his own words (Zagazig → SEF → TechVision → Kayfa)
3. **Journey** — timeline with a blue route line (2020–2024 → present)
4. **Services** — website design, website development, internal systems & dashboards
5. **Selected work** — 7 projects with real device mockups, Frontend/Backend rows, live + GitHub links
6. **Skills** — CV-verified stack only (React, Next.js, TypeScript, Node.js, MongoDB, MySQL…)
7. **Contact** — visible email, phone, WhatsApp, GitHub, LinkedIn

## Design

- Cream paper (`#f4efe4`) + warm ink (`#1c1917`); dark sections are warm near-black (`#171310`)
- One accent only: burnt orange (`#e8590c` display / `#c2410c` text); topographic contour rings are the signature motif
- Badges (Full-Stack / Frontend / Featured) are real DOM components over the images, never baked in
- Real RTL layout with logical properties; Western digits (0–9) everywhere; zero letter-spacing on Arabic
- Skills applied: universal-design, impeccable, unslop

## Content rules (do not break these)

- All copy is Ahmed's own — nothing copied from the Rasas reference site (no Amman window, no flying taxi, no Jordanian dialect)
- No "Product Owner" title anywhere; no freelance line in Experience; experience is **3+ years**, never 4
- No BacCode, Ninja Quest / NGen Dojo, ShopSphere, TripNest, TaskFlow, or Shopsy; no certificates section
- Stack is CV-verified only — do **not** add Laravel, PHP, Python, PostgreSQL, or .NET
- Adasah and IndorePlants are honestly labeled "Static site — client-side only."

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs static files to dist/
npm run preview  # serves the production build
```

## Publish

Live at https://adel-builds.vercel.app/ and https://ahmed-adel23.github.io/Adel-Builds/
(note the capital A/B in the Pages path).

- Public source of truth: `origin` = `Ahmed-adel23/Adel-Builds`
- Vercel deploys from a private mirror: `konkarr` = `konkarr/portfolio-rasas` —
  **every change must be pushed to both remotes** or Vercel goes stale:
  `git -c credential.helper=store push origin main` and
  `git -c credential.helper=store push konkarr main`
- GitHub Pages: rebuild with `npm run build -- --base=./`, copy `dist/` into the
  `gh-pages` branch worktree, commit, push. Public assets referenced in code must
  use `import.meta.env.BASE_URL` or they 404 under the Pages subpath.
- Verify live with a cache-busting query (`?v=N`) — Pages serves cache headers.

## Screenshots

`shots/` holds the visual verification (desktop 1440px + mobile 390px, AR + EN).
They are git-ignored and not part of the repo.
