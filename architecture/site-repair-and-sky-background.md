# Architecture: site repair and sky background

## Overview

Static GitHub Pages site: `index.html` loads CDN libraries (jQuery, Bootstrap, GSAP, animate.css), `build/styles.css`, and `build/index.js`. All page transitions are driven by jQuery fades and Animate.css classes defined in `build/index.js`.

## Data flow

1. User clicks a menu row → inline `onclick` calls `leaveMain(sectionId)`.
2. `leaveMain` animates the row out, hides `.main` and `.juicebox`, then fades in the matching `.container.{section}`.
3. `returnMain` reverses the flow.

If `build/index.js` fails to parse, no globals are defined and every `onclick` throws at runtime.

## Components

| Piece | Responsibility |
|-------|------------------|
| `build/index.js` | Navigation, audio, project toggles, CV download |
| `styles.scss` → `build/styles.css` | Global sky background, typography, strikethrough hovers |
| `assets/clouds-tile.svg` | Seamless cloud tile for `background-repeat` |

## State model

Display state is DOM-only: Bootstrap containers use `display: none` vs jQuery `fadeIn`/`fadeOut`. No SPA router.

## Dependencies

- jQuery 3.5, Bootstrap 4.5 (Popper must load before Bootstrap JS).
- Font files in `build/` referenced from compiled CSS.

## Design choice: SVG tile + CSS gradient

Alternatives considered: pure CSS radial-gradient clouds (hard to tune), large raster wallpaper (heavier). SVG tile keeps the repo small, scales cleanly, and matches the playful but cleaner aesthetic.

## Failure modes

- Syntax error in `build/index.js` → total interaction outage (root cause of “completely broken” report).
- Wrong relative path for fonts or cloud SVG → fallback system fonts / flat gradient only.