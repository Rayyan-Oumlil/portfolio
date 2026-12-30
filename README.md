# Rayyan Oumlil — Portfolio

Personal site: **[rayyanoumlil.com](https://rayyanoumlil.com)**. A home page and one page for each of five projects, in English and French, built phone-first.

![Home page of the portfolio](docs/screenshot.png)

## Project pages

Each tells one project as a problem, the choices made, the result and the limits.

- [OpenProxyAI](https://rayyanoumlil.com/work/openproxyai): a gateway in front of AI providers
- [Keepup](https://rayyanoumlil.com/work/keepup): describe a screen and change it part by part
- [agent-jit](https://rayyanoumlil.com/work/agent-jit): repeated agent tasks compiled into code
- [RiskEngine-CPP](https://rayyanoumlil.com/work/risk-engine): option pricing and model risk
- [Quintette](https://rayyanoumlil.com/work/quintette): small groups of students around a table

## What's in the home page

| Section | What it does |
|---|---|
| Hero | three.js wireframe globe (drag to spin on touch), per-letter name that reacts to the cursor |
| About | paragraph that lights up word by word as you scroll |
| Experience | trace-style timeline on desktop, tap-to-expand cards on phones |
| Projects | pinned horizontal scroller on desktop, snap-scroll on phones, browser-frame screenshots, full-size gallery viewer, links to the project pages |
| Competitions | canvas particle field that morphs into each result |
| Technical stack | Matter.js physics pit on desktop, category tabs on phones, a certification deck that glides towards the cursor |
| Contact | email, links, both résumés |

Also: command palette (`Ctrl/⌘ + K`), mobile bottom dock, scroll progress, reduced-motion support throughout.

## Stack

React 18 · TypeScript · Vite · GSAP + ScrollTrigger · Lenis · three.js · Matter.js · hand-written CSS (no framework). Deployed on Vercel; every push to `main` ships.

## Run it

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # production build in dist/
npm run preview    # serve the build locally
npm run typecheck  # tsc --noEmit
npm run lint
```

## Layout

```
src/
  components/   one file per section, plus HeroName, StackPit, CertDeck, ProjectViewer, MobileDock, …
  context/      LanguageContext: useLang() → { lang, t(en, fr) }
  lib/          motion.ts (GSAP setup, reduced-motion), scroll.ts (Lenis + smooth anchor scroll),
                caseStudies.ts (the text of the project pages), certs.ts
  pages/        Index (page assembly), CaseStudy (/work/<slug>), NotFound
  styles/       one stylesheet per section; index.css imports them in order
public/
  projects/     project screenshots and clips
  certs/        certification logos
  *.pdf         résumés linked from the site
.github/        a scheduled check of the server and websites (it opens an issue when one is down)
docs/lessons.md
```

## Conventions

- Copy lives next to the component that shows it, as `t("English", "Français")` pairs.
- Colors, fonts and spacing come from the tokens at the top of `src/styles/base.css`.
- Anything pinned or scroll-driven goes through `gsap.context` so it cleans up on unmount.
- Heavy libraries (three.js, Matter.js) are loaded with dynamic `import()` so the first paint stays light.
- Overlays are portaled to `document.body`: `main` creates a stacking context that would trap them.
- Check layout changes in a real browser at 375 px and 1440 px before pushing (see `docs/lessons.md`).

## License

MIT
