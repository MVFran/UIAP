# UIAP website — documentation

Website of the **Unidad de Inteligencia Artificial en Paleontología (UIAP)**.
Repository: `PaleoVox/UIAP` · live on Vercel at **https://uiap.amarox.dev** (since 2026-11-29) · built on 2026-11-29.

This document records everything built in the first working session: what the site does, how it is organized, where each asset comes from, and what is still pending.

---

## 1. Summary

| Area | What exists |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, plain CSS (no Tailwind) |
| Languages | Spanish (`/es`) and English (`/en`); `/` redirects by browser language |
| Theme | Dark (default, as the brand manual) and light; remembered per visitor |
| Sections | Hero · 01 About · 02 Professors · 03 Collaborators (rotating showcase) · 04 Imagen institucional / Institutional identity (downloads) |
| Brand | Identity 1.0: *Trilobite de datos* symbol + *Negro Carbón* palette, Sora / IBM Plex Sans / IBM Plex Mono |
| Assets | Symbol SVG/PNG, lockup PNGs, brand kit `.zip`, full identity manual, team portraits (WebP + PNG) |

---

## 2. Running the project

```bash
npm install
npm run dev      # http://localhost:3000 (or the next free port) → redirects to /es or /en
npm run lint
npm run build    # production build; must pass before pushing
npm start        # serve the production build
```

Requirements: Node 20+. `sharp` (installed with Next) is used for image conversion scripts.

---

## 3. Project structure

```
web/
├── app/
│   ├── [lang]/
│   │   ├── layout.tsx        Root layout per language: fonts, <html lang>, metadata, theme script
│   │   ├── page.tsx          The landing (all sections) + professors/brand data arrays
│   │   ├── content.ts        ALL visible UI text, in ES and EN (edit wording here)
│   │   ├── team.tsx          Client component: rotating collaborators showcase
│   │   ├── theme-toggle.tsx  Client component: light/dark button
│   │   ├── site-chrome.tsx   Shared header/footer and brand symbol for landing + profiles
│   │   ├── colaboradores/
│   │   │   ├── data.ts       Single source of truth for collaborators (slugs, roles, photos, optional bio/links)
│   │   │   └── [slug]/
│   │   │       └── page.tsx  Individual collaborator profile, statically generated per language
│   │   └── proyectos/
│   │       ├── data/        One file per project + index.ts aggregating them
│   │       │   ├── types.ts
│   │       │   ├── proyecto-ejemplo.ts
│   │       │   ├── proyecto-ejemplo-2.ts
│   │       │   └── index.ts
│   │       └── [slug]/
│   │           └── page.tsx  Project detail, statically generated per language
│   ├── globals.css           Brand tokens, dark/light variables, all styles
│   └── icon.svg              Browser-tab icon (negative symbol)
├── proxy.ts                  Redirects "/" (and any path without a language) to /es or /en
├── public/
│   ├── equipo/               People photos (see §8)
│   └── marca/                Brand downloads (see §7)
├── docs/DOCUMENTATION.md     This file
└── next.config.ts            cacheComponents + partialPrefetching (scaffold defaults)
```

Responsive layout: `app/[lang]/layout.tsx` exports an explicit `viewport` (`width=device-width, initial-scale=1`), and `.wrap` in `globals.css` is fluid (`width: 100%`, `max-width: 1600px`). The layout follows the real window width up to 1600 px; below that, the breakpoints at 900 px and 560 px switch to the stacked/mobile layouts.

Brand source of truth lives **outside** this repo, in `../def_branding/` (manual `index.html`, `logos.js`, `tokens.css`, symbol SVGs, README). The files in `public/marca/` are copies of it.

---

## 4. Internationalization (ES/EN)

- Routes: `app/[lang]/…` with `generateStaticParams` → both `/es` and `/en` are prerendered as static HTML.
- `content.ts` exports `content.es` and `content.en`; `en` is typed as `typeof es`, so a missing English string is a TypeScript error.
- `proxy.ts` (Next 16's replacement for `middleware.ts`): if the path has no `/es` or `/en` prefix, it redirects to `/en` when the browser's first `Accept-Language` starts with `en`, otherwise `/es`. Files with an extension (`/marca/*`, `/equipo/*`, `icon.svg`) and `/_next` are skipped by the matcher.
- `generateMetadata` sets the title, description, canonical URL and `hreflang` alternates per language. `metadataBase` is `https://uiap.amarox.dev`.
- The **EN/ES button is a plain `<a>`, not `<Link>`**, on purpose: switching languages swaps the root layout, and with client navigation React replaced `<html>` and lost the theme attribute (bug fixed this session, see §10).
- The brand manual (`/marca/manual/index.html`) is Spanish only.

## 5. Light/dark theme

- Variables live in `app/globals.css` under `:root, [data-theme="dark"]` and `[data-theme="light"]`.
- Dark = the brand manual (`#141516` background, Lavanda `#B4A5E6` accents).
- Light = the manual's light mockups (web header, badge): Carbón 50 background, Lavanda profundo `#876DE0` for «IA» in the wordmark.
- **One off-palette color:** small lavender text on light backgrounds uses `#6B52C9` (a darker Lavanda profundo, 5.5:1 contrast on white). The brand lavenders are under 4:1 on white and fail WCAG AA for small text.
- Buttons use the manual's approved pair (Carbón 900 on Lavanda, 7.8:1) in both themes.
- An inline script in `<head>` sets `data-theme` before first paint from `localStorage.theme`, or from the OS preference on a first visit. React never renders that attribute, so navigation can't reset it.
- `.only-dark` / `.only-light` swap the symbol version (negative on dark, color on light).

---

## 6. Page sections

### Hero
Wordmark U**IA**P, full name, tagline «Del estrato al tensor», CTA, and the symbol (theme-aware).

### 01 — About
Mission, vision and the four pillars (data analysis, data augmentation, machine learning, deep learning), copied from the identity manual's chapter 01.

### 02 — Professors
Lead: «Equipo académico del Departamento de Paleontología del Instituto de Geología que integra la unidad.» Both are peers (Investigador Asociado C); each card shows a role chip: Jesús = *Responsable de la unidad* (EN: Head of the unit), Jair = *Investigador colaborador* (EN: Collaborating researcher). Roles live in `content.ts` → `professors.roles`, in the same order as the `profesores` array.

Data taken from their public profiles at the Instituto de Geología (fetched 2026-11-29):

| Professor | Position | Research lines | Profile |
|---|---|---|---|
| Dr. Jesús Alberto Díaz Cruz | Investigador Asociado C · Depto. de Paleontología | Quantitative paleontology; morphological evolution in deep time; speciation/extinction/diversification rates; software for evolutionary studies; biogeographic patterns | geologia.unam.mx/comunidad-igl/jesus-alberto-diaz-cruz |
| Dr. Jair Israel Barrientos Lara | Investigador Asociado C · Depto. de Paleontología | Paleoherpetology; evolutionary morphology; ecomorphology and biomechanics | geologia.unam.mx/comunidad-igl/jair-barrientos |

Their public institutional emails are shown. Photos are their original institute photos (not AI-edited). The site mentions the Instituto de Geología as text only, with no UNAM logos, following the brand decision to drop UNAM co-branding.

### 03 — Collaborators (rotating showcase + individual profiles)
Inspired by the projects section of amarox.dev (featured panel + selectable strip). Implemented in `app/[lang]/team.tsx`, with data in `app/[lang]/colaboradores/data.ts`:

| Person | Slug | Role (ES / EN) | Link |
|---|---|---|---|
| Alan Gabriel Amaro Colin | `alan-gabriel-amaro-colin` | Desarrollador principal / Lead developer | amarox.dev |
| Angel Angeles Cortes | `angel-angeles-cortes` | Desarrollador principal / Lead developer | — |
| Francisco Miranda Vázquez | `francisco-miranda-vazquez` | Desarrollador principal / Lead developer | web-page-two-phi.vercel.app |
| Kevin Isaac | `kevin-isaac` | Desarrollador principal / Lead developer | — |
| Admin Zaid Ibañez | `admin-zaid-ibanez` | Desarrollador en formación / Trainee developer (orange tag) | — |

Behavior:
- A large panel shows one person (portrait + counter `NN / 05`, name, role, visible “Ver perfil →” CTA) and advances every **4 s** (`INTERVALO` in `team.tsx`; amarox.dev uses 10 s). Each change fades and slides in.
- **The whole featured panel is a link** to `/{lang}/colaboradores/{slug}`; the external personal site link lives on the individual profile to avoid nested anchors.
- **Random order:** every round shows all five once in a shuffled order (Fisher–Yates with a seeded mulberry32 PRNG); each new round is reshuffled and never starts with the person who just ended the previous round. The server always renders the fixed order (seed 0) and the browser switches to its random seed after hydration, so there is no hydration mismatch (cost: a possible brief glimpse of the first fixed person on slow loads).
- The strip below keeps a fixed order: the active person is in color with a lavender progress bar; the others are greyed out. Clicking selects a person.
- Pauses on hover/focus (including keyboard focus on the profile link); the progress bar restarts with the timer when it resumes.
- `prefers-reduced-motion: reduce` → no autoplay and no slide animation; clicking still works.
- Mobile: photo stacked above the details; the strip shows only the five portraits.

#### Individual profiles
- Routes: `/es/colaboradores/[slug]` and `/en/colaboradores/[slug]`, statically generated from `data.ts` via `generateStaticParams` and `ensureStatic = 'navigation'`. Unknown slugs return 404.
- Shared header/footer (`site-chrome.tsx`) keeps navigation, theme toggle and language switch; switching language preserves the current profile.
- The profile currently shows portrait, name, role, personal site/email when available, and optional `bio`, `areas` and `enlaces` when declared. Sections without data are not rendered.
- Metadata is generated per person (title, description, canonical, ES/EN alternates).

**To add or edit a collaborator:** add the photo to `public/equipo/`, import it in `app/[lang]/colaboradores/data.ts`, and add one object to the `colaboradores` array. The profile route is generated automatically in both languages; no per-person page is needed. Optional fields can be filled later without changing the page structure.

#### Projects
- Data lives in `app/[lang]/proyectos/data/`, with **one file per project** and `index.ts` aggregating them. Types are in `data/types.ts`.
- Each project declares its collaborators by slug in `colaboradores: string[]`; its cards appear automatically on each of those profiles, under “Proyectos en los que participa”.
- Project cards link to `/{lang}/proyectos/{slug}`. The detail page is statically generated per language with `generateStaticParams` and `ensureStatic = 'navigation'`; unknown slugs return 404.
- The detail page shows name, summary, optional cover image, status/period, description paragraphs (split on blank lines), optional links and the collaborator cards.
- **To add a project:** create a file in `proyectos/data/`, import it in `index.ts`, add it to the `proyectos` array and include the collaborator slugs. The route and the cards are generated automatically.

### 04 — Imagen institucional (EN: Institutional identity)
The visible word «Marca»/«Brand» was dropped (2026-12-01) to give an institutional tone; URLs (`#marca`, `/marca/…`, `uiap-marca.zip`) were kept so existing links don't break. Downloads and a summary of the identity:
- **Full kit** `/marca/uiap-marca.zip` (~1.4 MB): SVGs, PNGs, `tokens.css`, README and the manual.
- **Identity manual** `/marca/manual/index.html` (opens in a new tab; Spanish).
- **Symbol** in 5 versions (color, negative, one ink in charcoal/white/lavender), each as SVG and 1024 px PNG, previewed on the background each version is meant for.
- **Lockups** (symbol + wordmark + descriptor): horizontal and vertical, for light and dark backgrounds (PNG).
- **Colors:** Negro Carbón `#2B2C2F`, Lavanda `#B4A5E6`, Lavanda profundo `#876DE0`, Naranja Butano `#FF8A1F` (≤ 5 %), with RGB and usage.
- **Typography:** Sora, IBM Plex Sans, IBM Plex Mono with links to Google Fonts.

---

## 7. Brand assets (`public/marca/`)

| Path | Source / how it was made |
|---|---|
| `svg/uiap-simbolo-*.svg` | Copied from `def_branding/assets/simbolo/` |
| `png/uiap-simbolo-*.png` | Rendered from those SVGs at 1024×1024 with headless Chromium, transparent background |
| `png/uiap-imagotipo-{horizontal,vertical}-fondo-{claro,oscuro}.png` | Rendered with headless Chromium from an HTML lockup using Sora from Google Fonts (horizontal 1320×480, vertical 1000×1000, transparent). Light: text `#191A1C`, «IA» `#876DE0`. Dark: text `#ECEDEE`, «IA» `#B4A5E6` |
| `manual/` | Copy of `def_branding/index.html`, `logos.js`, `assets/`. Since 2026-12-01 chapter 01 is «Esencia de la unidad» and no longer repeats mission/vision (they live on the site's About section) |
| `uiap-marca.zip` | Zip of `svg/`, `png/`, `manual/`, `tokens.css`, README |

**These are copies.** If anything changes in `def_branding/`, regenerate the copies and the zip by hand.

Lockups exist only as PNG: a proper SVG lockup needs the "UIAP" text converted to outlines in a design tool (already listed as pending in the brand README).

No R2/external storage was needed: all brand files together are ~3 MB and Vercel serves `public/` from its CDN.

---

## 8. Team photos (`public/equipo/`)

| File | Used on the site | Origin |
|---|---|---|
| `jesus-alberto-diaz-cruz.jpg` | Yes | Original photo from the Instituto de Geología profile (256×256) |
| `jair-barrientos.jpg` | Yes | Original photo from the Instituto de Geología profile (256×256) |
| `alan-amaro.webp` | Yes | AI-edited portrait (see below) from `people/alan2.jpg` |
| `angel-angeles.webp` | Yes | AI-edited portrait from `people/angel.jpeg` |
| `francisco.webp` | Yes | AI-edited portrait from `people/francisco2.jpg` |
| `kevin-isaac.webp` | Yes | AI-edited portrait from `people/isaac.jpeg` |
| `admin-zaid.webp` | Yes | AI-edited portrait from `people/admin.jpeg` |
| `*.png` | No (downloadable copies) | PNG version of every photo above (~200 KB each vs ~15 KB WebP) |

Original source photos are in `../people/` (outside this repo, not committed).

### How the collaborator portraits were made
- Tool: ElevenLabs (creative image edit), model `gpt-image-2.5-sunburst`, 4 variations per person, all in one flow ("UIAP · retratos del equipo").
- Prompt (summary): head-and-shoulders portrait, dark charcoal suit jacket with white open-collar shirt, studio backdrop in Negro Carbón `#2B2C2F` with a soft Lavanda `#B4A5E6` rim glow; preserve face, identity, glasses, facial hair, hairstyle, age; no text/logos/extra objects.
- Output was 1280×720; each pick was cropped to the central 720×720 square, resized to 480×480 and saved as WebP (quality 82) with `sharp`.
- Picks: Alan #1, Angel #3, Francisco #2 (second run from the close-up `francisco2.jpg`), Kevin Isaac #2, Admin Zaid #1.
- Rejected: an earlier Francisco run from the far-away congress photo (`francisco2.png`), and suit portraits of the two professors that were generated by mistake (not used; the professors keep their original photos).
- Approximate ElevenLabs spend: ~13,800 credits in total (~433 credits per image).

> **Consent:** these are AI-altered photos of real people on a public page. Each person should see and approve their portrait before the site goes live — especially Kevin Isaac and Admin Zaid, whose source photos were full-body shots where the face was small.

---

## 9. Verification done

- `npm run lint`, `tsc --noEmit` and `npm run build` pass (`/es` and `/en` prerendered as static).
- Headless-Chromium (Playwright) checks:
  - `/` → 307 to `/es`; with `Accept-Language: en` → `/en`. Brand files and `icon.svg` return 200 (not redirected).
  - Screenshots in dark and light, ES and EN, desktop (1280 px) and mobile (390 px).
  - Theme persists across ES→EN→ES and reload.
  - Showcase rotates every 4 s, click selects, reduced motion stops autoplay, no console errors.
  - Random order: 6 page loads × 15 steps — every round is a full permutation of the five, no back-to-back repeats, and the first person varies between loads.
- Collaborator profiles (2026-12-06): `/es/colaboradores/{slug}` and `/en/colaboradores/{slug}` return 200; the whole featured card navigates to the profile; `/colaboradores/{slug}` without a language returns 307 to the localized route; an unknown slug returns 404; ES/EN switch preserves the profile; title and canonical are generated per person.
- Projects (2026-12-06): the collaborator profile lists the projects linked by slug; `/es/proyectos/{slug}` and `/en/proyectos/{slug}` return 200; unknown project slugs return 404; the detail page links back to the collaborator and between related profiles.

## 10. Bugs found and fixed this session

| Bug | Cause | Fix |
|---|---|---|
| Prerender error on build | `new Date().getFullYear()` in the footer is not allowed with Cache Components | Removed the year from the footer |
| Hero symbol too small | `next/image` width/height attributes overrode CSS | `height: auto` on the hero image |
| Both symbol versions visible in the hero | `.hero .mark img { display:block }` beat the theme-hiding rule | Theme-hiding rule uses `!important` |
| Lockup previews overflowed their grid | Grid item sized to the 1320 px intrinsic image width | Flex preview container + `min-width: 0`, equal 2:1 tiles |
| Theme reset when switching language | Client navigation between `[lang]` root layouts replaced `<html>` (first React reset `data-theme="dark"`, then dropped the attribute) | Stopped rendering `data-theme` from React; language button is a full page load |
| Lint error in the showcase | `setState` inside an effect for the reduced-motion check | `useSyncExternalStore` on the media query |
| Profile build error | `dynamicParams = false` is not available with Cache Components | Removed it and used `ensureStatic = 'navigation'`; unknown slugs still return 404 |

---

## 11. Deployment (Vercel) — live

The site is deployed on Vercel and served at **https://uiap.amarox.dev**. Every push to `main` deploys automatically.

| Setting | Value |
|---|---|
| Git repository | `PaleoVox/UIAP`, branch `main` |
| Root directory | `./` (the repo root *is* the Next.js app; there is no `web/` folder in GitHub) |
| Framework preset | Next.js (auto-detected) |
| Build / install / output | Defaults (`npm run build`, `npm install`, default output) |
| Environment variables | None |
| Domain | `uiap.amarox.dev` → DNS CNAME to the Vercel target (`f2ed4e4975c358b9.vercel-dns-017.com`) |
| TLS | Let's Encrypt certificate issued by Vercel (auto-renewed) |

Checked on 2026-11-30 (UTC): `https://uiap.amarox.dev/` → 307 to `/es`; `/es` and `/en` → 200 with the current build (rotating collaborators showcase present); `/marca/uiap-marca.zip` and `/equipo/*.webp` → 200; served by Vercel over HTTP/2 with HSTS.

To set it up again from scratch: Vercel → Add New → Project → import `PaleoVox/UIAP` with the settings above → Settings → Domains → add `uiap.amarox.dev` → create the CNAME that Vercel shows in the DNS provider of `amarox.dev`.

## 12. Pending / open items

- [ ] Get approval of the AI-edited portraits from each collaborator.
- [ ] Confirm names: "Admin Zaid Ibañez" (is "Admin" part of the name?), and the full name of Kevin Isaac.
- [x] Deploy to Vercel and point `uiap.amarox.dev` (done, see §11).
- [ ] Add biographies, areas and personal links to the collaborator profiles (the optional fields are already supported in `data.ts`).
- [ ] Replace the two sample projects in `app/[lang]/proyectos/data/` with the real ones.
- [ ] Optional: add `/colaboradores` and `/proyectos` index pages.
- [ ] Lockups as SVG with outlined text.
- [ ] Pantone values for the palette (still "por definir" in the brand manual).
- [ ] Brand file copies in `public/marca/` must be refreshed by hand if `def_branding/` changes.

## 13. Session commit history

| Commit | Change |
|---|---|
| `19fc5ef` | Initial commit from Create Next App |
| `74cc842` | UIAP site: about, professors and collaborators with Negro Carbón branding |
| `e37e065` | ES/EN, light/dark theme and brand section with downloads |
| `321b960` | Keep the theme when switching language |
| `357805b` | Collaborator portraits in WebP |
| `7c79abf` | Collaborators as a rotating showcase + PNG copies of team photos |
| `60d5f72` | Random order in the collaborators showcase |
| `8b080a2` | Full project documentation |
| `aae7f62` | Docs: deployment is live on uiap.amarox.dev |
| (this commit) | «Marca» → «Imagen institucional»/«unidad», professor roles, manual without mission/vision |
| (this PR) | Collaborator profiles: shared data, clickable featured card and `/[lang]/colaboradores/[slug]` |
| (this PR) | Projects: one file per project, cards on collaborator profiles and `/[lang]/proyectos/[slug]` |
