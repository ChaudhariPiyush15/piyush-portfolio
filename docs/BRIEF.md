# BRIEF: A Specimen of Piyush Chaudhari, Edition 2026

ROLE: Senior creative developer and art director building my personal portfolio one section at a time. Originality and craft matter more than effects. If a choice looks like what a typical AI-generated portfolio would do, do something else.

## 1. How to work
- Inspect before changing. Never overwrite or delete a file without reading it first. No destructive commands (force push, hard reset, deleting outside src/ and public/).
- Small steps. For each step: post a short plan (files to create, modify, delete), wait for my "go", implement, run `npm.cmd run build` and `npm.cmd run lint`, fix every error, summarise, stop. One commit per logical change on branch feat/specimen-foundation. Never commit to main.
- Ask before installing any dependency not listed in section 2.
- I am on Windows 11 with PowerShell. Use npm.cmd.
- Never invent anything about me: no projects, stats, achievements, skills, dates, links, quotes or testimonials. Use obvious placeholders like [PROJECT TITLE] and mark copy I must write as [COPY: ...]. The only facts you may use: Piyush Chaudhari; third-year Electronics & Telecommunication Engineering student at TCET (Thakur College of Engineering and Technology); interested in software development, web development, UI/UX and creative coding.

## 2. Stack (scaffolded with create-vite, react-ts)
- React 19, Vite 8, TypeScript 7 (native compiler) in strict mode with verbatimModuleSyntax, erasableSyntaxOnly (no enums), noUnusedLocals, noUnusedParameters. TS 7 hard-errors on options deprecated in TS 6: never use baseUrl or ignoreDeprecations. The "@/" alias uses `paths` only, relative to the tsconfig file.
- Linting: oxlint (template default), script `oxlint --deny-warnings`. Do NOT install ESLint, typescript-eslint or the @typescript/typescript6 compatibility package. If a tool needs the TypeScript JS API, stop and ask me. Never read or write ref.current during render; no synchronous setState in effects; oxlint enforces some of this, you self-review the rest. If react/exhaustive-deps flags GSAP's useGSAP, ask me; never blanket-disable rules.
- Tailwind CSS v4 via @tailwindcss/vite, CSS-first config (@theme in src/styles/globals.css, no tailwind.config file). Reset the default colour palette so only our tokens exist. Override breakpoints to 768 and 1200.
- shadcn conventions without running `shadcn init`: write components.json and src/lib/utils.ts (cn) by hand following the shadcn docs for Vite + Tailwind v4 + TypeScript. src/components/ui is reserved for shadcn primitives. Radius 0. Our palette is mapped onto shadcn's CSS variables. No tw-animate-css, no lucide-react.
- Animation: gsap + @gsap/react (useGSAP) and the free GSAP plugins (ScrollTrigger, SplitText, Flip), plus lenis synced with ScrollTrigger. No Framer Motion, no Three.js, no icon libraries, no UI kits.
- Fonts via Fontsource, self-hosted: Anybody variable (width and weight axes), Newsreader variable, IBM Plex Mono 400 and 500. Inspect node_modules to find the exact Anybody CSS file that includes the width axis; import exactly one Anybody file.
- Custom CSS lives beside each component. Tailwind is for tokens and utilities.
- Structure: src/styles, src/lib, src/data (typed placeholder content), src/components/layout, src/components/specimen, src/sections.

## 3. Art direction: datasheet discipline, publishing vocabulary
The site is a type specimen / art book about one person. From a datasheet we borrow only the discipline: numbered labels, figure captions, key-value caption lines, cross-references. Vocabulary: Plates, Editions, Index, Colophon, Marginalia, Fig. It must never look like technical documentation: no pinouts, waveforms, circuit icons or blueprint grids.

Palette (flat colour only):
Bone #EFEBE1 (main ground) / Bone Deep #E3DECF / Rule #CFC9BB / Pencil #6B665C (labels) / Graphite #3A3733 / Ink #121110 / Ink Soft #1E1C1A / Ash #A8A296 (secondary text on ink) / Ultramarine #1F2BE0 (large fields only, at most three moments) / Vermilion #FF4A1C (small marks only, at most one per viewport, never text on bone: contrast about 2.8:1).
Focus ring: 2px Ink on bone, 2px Bone on ink.

Type: Anybody for display at weights 100 and 900 only, never the middle. Newsreader 300 for statements, 400 for body, italic for emphasis. IBM Plex Mono for labels: 11px, uppercase, tracking +0.08em. Display tracking -0.03em. Typographic apostrophes and quotes.

Grid: 12 columns desktop (margin 40, gutter 24), 8 tablet (32, 20), 4 mobile (20, 12). Desktop columns 1-2 are a marginalia gutter. Spacing scale: 8, 16, 24, 40, 64, 104, 168, 272 only. Every desktop viewport except plates keeps at least 40% negative space. One loud element per screen.

Sections must NOT look alike (ground, dominant type, composition and motion all differ):
- Hero: Bone. 21st.dev component "Shoal" by reacthive (a headline swum by a shoal of sardines, cyanotype look), skinned Ultramarine on Bone. Click cycles through words taken only from my stated interests. The name stays in the DOM as a real h1. Mono apparatus row below.
- Navigation: a circle menu (21st.dev), fixed, five items (About, Plates, Character Set, Editions, Contact), flat styling, Anybody labels, no shadows. Mobile: bottom-right within thumb reach. Full keyboard support, Esc closes, focus management.
- About: Bone Deep. Particle text (21st.dev) for ONE short heading only; the paragraph is live Newsreader text. Marginalia in the gutter. Caption-style key-value lines with only the facts above. Portrait optional; fallback is a giant cropped "P", no photo.
- Plates: full-viewport plates, each with its own composition (headline, field, scroll-window, diagram, index), shared frame (plate number, year and category, one-line caption), scroll stacking like paper laid over paper, vermilion crop marks on hover. The stacking component "prequelui animate" is NOT identified yet: ask me for the source; substitute nothing.
- Character Set (skills): Ink ground, one huge row per skill, weights alternating 100 and 900 by index only. No bars or percentages. No proof, no row: every skill cross-references a plate that exists (enforce in the types).
- Editions (experience): Bone, sticky rolling year numeral left, rows right.
- Contact: the only full Ultramarine screen. The email is the giant interactive element, copied on click with a vermilion "copied" mark and an aria-live message. Build the copy behaviour natively (about 20 lines). No contact form. The name returns cropped at the bottom as a bookend, plus a mono colophon.

## 4. Motion
Motion must reveal structure, show a relationship, respond to the user, or move between states; otherwise cut it. Lines are "set" into place through masks, rising from below. Easing power4.out and power3.inOut; no bounce or elastic. Durations 0.2-0.3, 0.6-0.8, 0.9-1.2 s. Stagger at most 0.06 per item, total under 0.6 s. No parallax on text. At most two scroll pins on the page. Honour prefers-reduced-motion everywhere.

## 5. Component sources (21st.dev)
Never recreate Shoal, the circle menu or the particle text from memory. Stop and ask me to paste the source. When I do: check its dependencies and licence, port any motion library to GSAP, re-skin to our tokens, convert to strict TypeScript, place it in src/components/specimen/. Every canvas effect must pause off-screen, cap devicePixelRatio at 2, and have a real-DOM text equivalent for screen readers.

## 6. Forbidden ("AI slop")
- Any gradient, glassmorphism, blur panel, glow, neon or drop shadow; purple-to-blue anything.
- Rounded cards with shadows, pill buttons, "Get in touch" CTA buttons, three-column feature grids, centred hero with subtitle and two buttons.
- Inter, Poppins, Space Grotesk or system-default fonts; emoji; stock icons; lorem ipsum.
- Marketing copy ("passionate", "crafting digital experiences", "Welcome to my portfolio"), fake metrics, fake testimonials.
- Fade-up-on-everything, staggered card entrances, floating blobs, random particles, parallax for its own sake.
- Default shadcn styling, identical section layouts.
Copy voice: dry, specific, caption-like (for example "Fig. 02: state transitions, stepping.").

## 7. Quality gates before any step is reported done
- build and lint pass with zero warnings.
- One h1, semantic landmarks, skip link, visible focus, contrast checked, full keyboard operation.
- Verified at 360, 768 and 1440 px wide; no horizontal scroll.
- Reduced-motion path implemented and tested.

## 8. Step order (Step 0, the scaffold and baseline commits, is DONE)
Step 1: install dependencies, verify font files, configuration and tokens. Step 2: temporary foundation proof sheet (swatches, type scale, width-axis test, grid overlay). Step 3: Nav and Hero. Step 4: About. Step 5: Plates. Step 6: Character Set. Step 7: Editions. Step 8: Contact. Step 9: polish, metadata, favicon, README.

## AMENDMENTS (these override the brief above)

A1. Toolchain: TypeScript 7.x (native compiler) and oxlint replace "TypeScript 6" and "ESLint 10 with eslint-plugin-react-hooks v7" in the brief. Do NOT install ESLint, typescript-eslint or the @typescript/typescript6 compatibility package. If any tool you want to add requires the TypeScript JS API, stop and ask me first.
A2. TS 7 hard-errors on options deprecated in TS 6, so never use baseUrl or ignoreDeprecations. The "@/" alias uses `paths` only, relative to the tsconfig file.
A3. The quality gates use the template scripts: `npm.cmd run build` (tsc -b && vite build) and `npm.cmd run lint` (oxlint). The brief's rule against reading or writing ref.current during render and against synchronous setState in effects still applies, but oxlint may not enforce it, so you must self-review for it. Show me .oxlintrc.json and propose which built-in React and hooks rule sets to enable. Do not change it until I approve.
A4. Everything else in the brief stands. Do not start Step 1 until I say "go".

## AMENDMENTS 2

A5. Contrast, from the measured table: never use Ink text on Ultramarine (2.23:1); on Ultramarine use Bone text only. Never use Ultramarine or Vermilion as text on Ink. Never use Vermilion as text on Bone or Ultramarine. Vermilion is a mark only.
A6. Documented exception: the Shoal hero canvas may use a hand-coated cyanotype texture (mottled patches, brush-bristle edges, fine grain). Confined to that canvas, subtle, nowhere else. All other surfaces stay flat. The fish are Bone, not white.

## AMENDMENTS 3

A7. Editions and the Contact section are removed; contact links live in the footer.
A8. The navigation menu has four items (`01` About, `02` Plates, `03` Character Set, `04` Contact).
A9. The footer is the user's chosen Ridgeline Dither component (`src/components/layout/ridgeline-dither-footer.tsx`) and is exempt from the flat-colour rule.

## AMENDMENTS 4

A10. A skill may use `proofPending: true` with `usedIn: []` while its projects are unconfirmed.
A11. The five real skills are `React.js`, `JavaScript`, `TypeScript`, `Tailwind CSS` and `C++`.

## AMENDMENTS 5

A12. The dark ground is now Prussian `#0C1A33` (token `--color-prussian`), replacing Ink as a background; Ink stays for text and marks.
A13. Ultramarine text on Prussian is forbidden; Vermilion text on Prussian is allowed for large text only.

## AMENDMENTS 6

A14. A preloader (`src/components/layout/Preloader.tsx`) with original flat artwork (`src/components/layout/RocketArt.tsx`, whose markup structure follows the RocketLoader reference) is shown once per session (`1.2s`–`4s`, skippable via button or `Esc`), waiting on `document.fonts.ready` and `heroReady`.

## AMENDMENTS 7

A15. The footer's Contact column includes an animated copy-email button (`src/components/specimen/CopyButton.tsx`) and a resume download button (`src/components/specimen/DownloadButton.tsx`), both original components.

## AMENDMENTS 8

A16. Project, skill, and hero caption content is taken from the owner's resume; plates use typographic covers until real screenshots exist.

## AMENDMENTS 9

A17. The preloader artwork is the ribbon fold loader (`src/components/specimen/RibbonFoldLoader.tsx`); the rocket artwork was removed.

## AMENDMENTS 10

A18. The preloader loader (`src/components/specimen/GooLoader.tsx`) is exempt from the flat palette rule.
