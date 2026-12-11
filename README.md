# Ahmed Adel — Portfolio (Rasas-style rebuild)

A story-driven, bilingual portfolio for **Ahmed Adel Abd Elhameed**, Full-Stack Developer.
Arabic (Egyptian dialect, RTL) is the default language; English (LTR) is one toggle away.

Built with **Vite + React 19 + Tailwind CSS v4**. Static — no backend, no database.

## Sections

1. **Hero** — photo, name, title, intro, CTAs, key facts
2. **My story** — his journey in his own words (Zagazig → SEF → TechVision → Kayfa)
3. **Journey** — timeline with a blue route line (2020–2024 → present)
4. **Services** — website design, website development, internal systems & dashboards
5. **Selected work** — 7 projects with real device mockups, Frontend/Backend rows, live + GitHub links
6. **Skills** — CV-verified stack only (React, Next.js, TypeScript, Node.js, MongoDB, MySQL…)
7. **Contact** — visible email, phone, WhatsApp, GitHub, LinkedIn

## Design

- Dark ink theme (`#0b0f17`), solid white primary text, bright secondary text
- One blue accent (`#3b82f6` / `#60a5fa`); solid colors only — no gradients, no glow blobs, no purple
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

## Publish — Ahmed does these steps himself

The `gh` CLI on this machine is authenticated as **konkarr**, so it cannot create a repo
under **Ahmed-adel23**. Ahmed creates the empty repo, then pushes from this folder:

### 1. Create the empty repo (github.com, signed in as Ahmed-adel23)

- New repository → name: `portfolio-rasas` (or any name he prefers)
- Description: `Ahmed Adel — bilingual story-driven portfolio (Arabic + English)`
- Public, **no README, no .gitignore, no license** (the folder already has them)
- Create repository

### 2. Push this folder to it

```bash
cd ~/workspace/portfolio-rasas
git init
git add -A
git commit -m "Portfolio: bilingual story-driven rebuild (Arabic + English)"
git branch -M main
git remote add origin https://github.com/Ahmed-adel23/portfolio-rasas.git
git push -u origin main
```

(If Git asks for credentials, sign in as Ahmed-adel23 in the browser prompt.)

### 3. Deploy on Vercel

- vercel.com → Add New → Project → Import `Ahmed-adel23/portfolio-rasas`
- Framework preset: **Vite** (auto-detected)
- Build command: `npm run build` — Output directory: `dist` (defaults are fine)
- Deploy. The site is static; no environment variables needed.

### 4. After it is live

- Open the live URL and check the Arabic default, the EN toggle, and all 7 project cards
- Update the portfolio link in the GitHub profile / LinkedIn / CV only after Ahmed approves the live site
- The old portfolio repo (`Ahmed-adel23/My-portfolio`, PR #4) is untouched and stays as-is until Ahmed decides

## Screenshots

`shots/` holds the visual verification (desktop 1440px + mobile 390px, AR + EN).
They are git-ignored and not part of the repo.
