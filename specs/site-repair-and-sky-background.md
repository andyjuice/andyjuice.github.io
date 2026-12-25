# Site repair and sky background

## Problem statement

The personal portfolio site appeared fully broken: menu clicks did nothing, CV download failed, and the yellow flat background felt juvenile relative to a more polished look.

## Goals

- Restore all client-side navigation and interactions blocked by JavaScript parse errors.
- Replace the solid yellow body background with a Toy Story “Andy’s room” inspired blue sky and white cloud wallpaper.
- Fix minor content bugs (broken GitHub link, script load order).

## Non-goals

- Redesign information architecture or copy.
- Replace jQuery/GSAP animation stack.
- Complete the “Other” images section.

## User-facing behavior

- Main menu items animate out and reveal About, Images, Code, and CV sections as before.
- Clicking CV on the home row downloads the PM resume PDF.
- Background is a soft blue gradient with a repeating white cloud pattern; typography colors remain readable.

## Edge cases

- Fixed background on very tall subpages (scroll still works; pattern does not jump).
- Mobile layout unchanged from prior breakpoints.

## Open questions

- Whether to retire the juice-box motif or tune contrast further on small screens.