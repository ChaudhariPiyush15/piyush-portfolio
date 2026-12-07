# A Specimen of Piyush Chaudhari, Edition 2026

A personal portfolio structured as an editorial type specimen and art book for Piyush Chaudhari, a third-year Electronics & Telecommunication Engineering student at TCET interested in software development, web development, UI/UX, and creative coding.

## Stack

- React 19, Vite 8, TypeScript 7 (strict)
- Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first tokens) + manual shadcn conventions
- GSAP (`useGSAP`, `ScrollTrigger`, `SplitText`) + Lenis smooth scroll
- Self-hosted Fontsource fonts (`Anybody Variable`, `Newsreader Variable`, `IBM Plex Mono`)
- Oxlint (`--deny-warnings`)

## Commands (Windows PowerShell)

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
```

## Content & Editing

All portfolio copy and entries live in typed modules under `src/data/`:
- `src/data/projects.ts` — Plates `01`–`05`
- `src/data/skills.ts` — Character Set rows (each entry requires at least one valid `PlateId`)
- `src/data/contact.ts` — Email, GitHub, and LinkedIn links rendered in the footer (alongside `colophon`)

Resume PDF lives at `public/Piyush_Chaudhari_Resume.pdf`; replace it with a new file of the same name (or update `href`/`download` in `src/components/specimen/DownloadButton.tsx`).

Unwritten copy is marked with `[COPY: ...]` placeholders.

## Design Rules

Flat colour only across eleven tokens (`Bone`, `Bone Deep`, `Rule`, `Pencil`, `Graphite`, `Ink`, `Ink Soft`, `Prussian`, `Ash`, `Ultramarine`, `Vermilion` as marks/large text on Prussian) with zero gradients, drop shadows, or rounded boxes, and an 8 px Fibonacci spacing scale (`8, 16, 24, 40, 64, 104, 168, 272`). Type pairs Anybody at weights `100` and `900`, Newsreader `300`/`400`/italic, and `11 px` IBM Plex Mono uppercase labels, obeying `prefers-reduced-motion` and WCAG AA contrast throughout.

## Credits

- Hero canvas adapted from **Shoal** by `reacthive` (21st.dev)
- Navigation adapted from **Circle Menu** by `samitkapoor` (21st.dev)
- Particle heading adapted from **Particle Text** by `000h` / `Cojeev` (MIT licence)
- Footer adapted from **Ridgeline Dither Footer** (21st.dev)
- Preloader uses **3 dots loader** (`src/components/specimen/GooLoader.tsx`, structure and SVG filter follow "3 dots loader" by `theutkarshmail` on 21st.dev; animation CSS rebuilt)

Please confirm the licences of the 21st.dev components (**Shoal**, **Circle Menu**, **Ridgeline Dither Footer**, and **3 dots loader**) before publishing this repository publicly.
