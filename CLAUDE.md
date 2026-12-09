# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Hotel Aurelia" — a static single-page marketing site (vanilla HTML/CSS/JS). No build step, package manager, linter, or tests. To run it, open `index.html` in a browser or serve the folder (e.g. `python -m http.server`).

## Architecture

- `index.html` — one page with sections `#top` (hero), `#about`, `#rooms`, `#amenities`, `#contact`; the nav links anchor to these IDs. The hero uses a `<picture>` with AVIF/WebP/JPG variants of `images/hotel-bg.*`; keep all three in sync when replacing the image.
- `script.js` — loaded with `defer`; looks elements up by ID/class at the top and guards each feature with `if` checks. Features: mobile nav toggle (`.menu-toggle`, `#site-nav.is-open`), min-date logic for `#checkin`/`#checkout`, `.select-room` buttons that set `#room-type` from `data-room` and scroll to `#contact`, and client-side validation of `#booking-form`.
- `styles.css` — a single stylesheet themed through CSS variables in `:root` (green theme).

## Things to keep consistent

- Room names are duplicated: the `data-room` attributes on room cards must exactly match the `<option value>` strings in `#room-type` (e.g. "Standard Room", "Deluxe Room", "Executive Suite"), or pre-selection silently fails. Prices appear both in the cards and in the option labels.
- The booking form is front-end only: submit is intercepted (`preventDefault`) and only shows a confirmation message in `#form-status` (styled via `.is-error` / `.is-success`). Nothing is sent anywhere; there is no backend.
