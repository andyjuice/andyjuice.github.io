# Architecture: React accessible migration

## Stack

| Layer | Choice | Why |
|-------|--------|-----|
| UI | React 19 | Component boundaries; compile-time checks; ecosystem |
| Bundler | Vite 8 | Fast dev/build; first-class TS |
| Routing | React Router 7 | Real URLs; no fragile global `leaveMain` |
| Styles | SCSS module `global.scss` | Keeps prior variables/tokens; drops Bootstrap |
| Hosting | GitHub Pages + Actions | User site repo; `dist/` is deploy artifact |

Vue was a viable alternative; React aligns with existing project copy (Aiso, Just for Play) and owner familiarity.

## Layout

```
public/          → copied verbatim to dist/ (assets, cv, fonts, CNAME)
src/pages/       → route-level views
src/components/  → shared chrome (layout, nav chrome, juice box)
src/data/        → static content lists
src/hooks/       → document title + focus on navigate
```

## Data flow

User follows `<Link>` or browser history → React Router swaps page component → `useRouteAnnouncement` focuses `<h1>` → `useDocumentTitle` updates tab title.

No jQuery fade pipeline; CSS handles hover/strikethrough. Optional wiggle animation respects `prefers-reduced-motion`.

## Failure modes vs legacy

| Legacy | React |
|--------|--------|
| One JS syntax error bricks entire site | Build fails in CI; runtime bundle is bundled/minified |
| `onclick` on headings | `<button>`, `<Link>`, disclosures |
| Hidden DOM sections | Routed pages; simpler focus order |

## Deployment

`.github/workflows/deploy.yml` runs on `master` push. **Repository Settings → Pages → Source: GitHub Actions** must be enabled once.

Until merge + Actions deploy, production may still serve old root `index.html` on `master`.