# Decision: React (Vite) over Vue for portfolio rewrite

## Decision

Use **Vite + React + TypeScript + React Router** for the accessible rewrite.

## Context

Site broke after years of neglect due to an unparsed global script. Owner asked for an accessible framework refactor.

## Alternatives considered

- **Vue 3 + Vite** — equally valid; smaller bundle for a tiny site.
- **Next.js** — unnecessary for a static GitHub Pages user site.
- **Incremental TS on legacy HTML** — does not fix routing/a11y structure.

## Tradeoffs

- React adds ~85KB gzip runtime vs plain HTML; gain is maintainability and CI build gate.
- GitHub Pages requires Actions deploy + `404.html` SPA fallback.

## Rationale

Matches existing project descriptions on the Code page, largest hiring familiarity, and strong patterns for accessible tabs/disclosures in React.