---
name: ab-test-workflow
description: >-
  End-to-end workflow for building and updating A/B test variations in ABTestLab
  for any client or website. Use when starting a new test, implementing Figma or
  ticket requirements, or modifying an existing variation under websites/.
---

# A/B Test Development Workflow

Use this runbook whenever building or updating an A/B test variation in `ABTestLab`. Keep all work strictly aligned with `AGENTS.md`.

---

## Step 1: Gather & Confirm Requirements

Before writing code, check `description.md` (if present) and ask the user for any missing essentials from this checklist:

1. **Target folder**: Which `<site>/<test>/<variation>` folder to edit (or whether to scaffold a new one).
2. **Live URL(s) & scope**: Example URL(s), page-type body selector (e.g., `body.cl-details`), and exact container boundaries (what may change vs. what must remain untouched).
3. **Requirements source**: Ticket, `description.md`, or doc links (e.g., Google Docs), including which amends apply and which sections/tests should be ignored.
4. **Design reference**: Figma URL (plus the finalized page/section/frame name if multiple versions exist) and any screenshots or custom SVGs.
5. **Device & breakpoint rules**: Desktop/tablet/mobile targeting and any viewport threshold where native behavior or another test must remain untouched.
6. **Site font**: Confirm whether to keep the live site's native font (do not assume Figma's fallback font like `Inter` is intended).

---

## Step 2: Understand Specs, Design & Live Site

1. **Read `description.md` and docs**:
   - For public Google Docs URLs (`https://docs.google.com/document/d/<ID>/edit...`), fetch clean text via the `/export?format=txt` URL (`https://docs.google.com/document/d/<ID>/export?format=txt`).
2. **Inspect Figma**:
   - Load the `figma-design-to-code` skill before calling `get_design_context`.
   - Use `get_metadata` to locate the finalized desktop and mobile frames, then `get_design_context` to capture exact layout, spacing, colors, font sizes, font weights, and component states.
3. **Audit the live site DOM & CSS** (via `browser` subagent or live inspection):
   - Map exact selectors, tag types (`<a>` vs `<button>` vs `<form>`), attributes (`data-*`, `onclick`), and async/lazy elements (e.g., reviews, off-canvas drawers, modals).
   - Inspect the site's compiled stylesheet for rules affecting target elements: `::before`/`::after` rings, margins/paddings on wrappers, `!important` button overrides, and native show/hide classes (e.g., `.hide`, `.active`).
   - Measure container widths at target desktop and mobile viewports so multi-item rows (swatches, size tiles) fit cleanly without unintended wrapping.

---

## Step 3: Implement Variation (`index.js` & `style.scss`)

Edit `<variation>/index.js` and `<variation>/style.scss` (relying on the running CLI to update `compiled/` automatically):

1. **JS (`index.js`)**:
   - Set accurate `TEST_CONFIG` values (`client`, `project`, `site_url`, `test_name`, `page_initials`, `test_variation`, `test_version`).
   - Wait for required root + interactive elements in `checkForItems()`.
   - Structure `updateLayout()` as clean, single-purpose functions with early returns and idempotent DOM guards.
   - Re-use native interactive elements (forms, variant links, modal/off-canvas triggers, customization buttons) rather than rebuilding broken clones.
   - Use `MutationObserver` (debounced/guarded against self-triggered loops) when the site dynamically updates or re-inserts DOM blocks (e.g., collapsible spec tables, delivery status, variant state).
   - If a feature only applies above/below a breakpoint, use `window.matchMedia(...)` with a `change` listener so resizing cleanly applies or removes DOM classes/controls.
2. **SCSS (`style.scss`)**:
   - Nest all styles under `.${page_initials}` and the target container.
   - Explicitly neutralize conflicting base styles (e.g., `::after { content: none; display: none; }`, unwanted `margin-top` on sibling rows, `.kmt-btn` SVG `fill` rules).
   - Hide emptied wrapper rows cleanly using `:empty` and `:not(:has(*))`.
   - Keep native toggle buttons/icons working by never forcing `display` on both states simultaneously.
   - Tune font weights to match the live site's typeface rendering (e.g., `Söhne` vs Figma's `Inter`).

---

## Step 4: Verify & Hand Off

1. **Syntax & compile checks**:
   - Run `node --check <variation>/index.js`.
   - Verify `<variation>/style.scss` compiles cleanly with Sass (e.g., `node ./node_modules/sass/sass.js <variation>/style.scss` dry check, without running `npm run cli build` unless requested).
2. **Live verification**:
   - Confirm visual alignment, spacing, colors, hover/active states, and interactive controls across desktop and mobile viewports.
3. **Final steps**:
   - Do **not** run `npm run cli build`, `git commit`, or `git push` unless explicitly instructed by the user.
