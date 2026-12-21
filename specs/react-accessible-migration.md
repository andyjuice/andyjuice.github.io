# React accessible migration

## Problem statement

The legacy stack (inline handlers, global jQuery bundle, hand-maintained `build/index.js`) failed silently after a small syntax typo broke every interaction. The site also used non-semantic patterns (headings as buttons, no routes, no skip link).

## Goals

- Rebuild the portfolio as a **Vite + React + TypeScript** SPA with **React Router** URLs per section.
- Meet baseline **accessibility**: landmarks, keyboard focus on route change, tabs/disclosures with ARIA, visible focus, reduced-motion–safe animation.
- Deploy via **GitHub Actions** to GitHub Pages (artifact from `npm run build`).
- Preserve look (sky + clouds, Cooper Black, strikethrough nav) and existing copy/media.

## Non-goals

- CMS or blog.
- Full WCAG audit / formal VPAT.
- Rewriting film portfolio on Carbonmade.

## User-facing behavior

- `/` home with nav to `/about`, `/images`, `/code`, `/cv`.
- Browser back/forward and refresh work on each section.
- CV row opens the fighter page (not a surprise PDF download); PDFs open from `/cv`.
- Juice box and title still play sounds when activated.

## Edge cases

- GitHub Pages SPA: `404.html` copy of `index.html` emitted on build.
- Autoplay may block audio until user gesture (unchanged).

## Open questions

- Whether to delete `legacy-index.html` archive after merge confidence window.