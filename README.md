# Portfolio Revamp

Ritu Kulshrestha's portfolio: React 19, Vite, Tailwind CSS v4, React Router. Magic UI-style components, primary blue #00C4FF, Bricolage Grotesque headings.

## Run

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run images     # re-optimise assets-src/ into public/img/ and src/data/images.json

## Where things live

| To change | Edit |
|---|---|
| Name, contact, services, experience, proof numbers | `src/data/site.js` |
| Case studies, categories, gallery | `src/data/projects.js` |
| Colours, fonts, type scale | `src/styles/theme.css` |
| Buttons, cards, links | `src/styles/components.css` |
| Hover and motion effects | `src/styles/effects.css` |
| Home page sections | `src/pages/home/sections/` |
| Add or replace an image | drop it in `assets-src/<project>/`, run `npm run images`, reference it as `<project>/<filename>` |
| Resume PDF | `public/Ritu-Kulshrestha-Resume.pdf` |

`assets-src/` holds the full-size originals (about 140 MB). Only the optimised WebP in `public/img/` ships to visitors.

## Project structure

    src/
    ├── main.jsx                 entry: router + styles
    ├── app/
    │   └── App.jsx              layout shell and routes (lazy-loaded pages)
    ├── pages/                   one folder per route
    │   ├── home/                Home.jsx + sections/ (Hero, Proof, Work, Services, About)
    │   ├── case-study/
    │   ├── visual-design/
    │   ├── resume/
    │   └── not-found/
    ├── components/
    │   ├── layout/              Nav, Footer, ScrollManager
    │   ├── ui/                  Img, Badge, MagicCard, SectionHead (small, reusable)
    │   ├── effects/             SmoothCursor, PolaroidPrinter
    │   ├── work/                ProjectCard
    │   └── sections/            ContactCTA (shared closing section)
    ├── data/                    site.js, projects.js, images.json (generated)
    ├── hooks/                   usePageMeta
    └── styles/                  index.css imports theme, base, components, effects

Imports use the `@/` alias for `src/` (see `vite.config.js` and `jsconfig.json`).
