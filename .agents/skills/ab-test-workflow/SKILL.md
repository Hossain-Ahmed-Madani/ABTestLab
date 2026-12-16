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
   - For public Google Docs URLs (`https://docs.google.com/document/d/<ID>/edit...`), fetch clean text via `/export?format=txt` (`https://docs.google.com/document/d/<ID>/export?format=txt`).
2. **Inspect Figma**:
   - Load the `figma-design-to-code` skill before calling `get_design_context`.
   - Use `get_metadata` to locate the finalized desktop and mobile frames, then `get_design_context` to capture exact layout, spacing, colors, font sizes, font weights, interactive states, and responsive copy differences.
3. **Audit multiple live pages (DOM & CSS)** (via `browser` subagent or live inspection):
   - Never inspect only one happy-path URL. Sample several pages across categories/collections to spot edge cases early: missing add-to-cart (out-of-stock or customization-only pages), `0`/`1`/many reviews, `1` vs `20+` color swatches, `1–4` vs `8–10+` size tiles, disabled/unavailable options (`<span>`/`<div>` instead of `<a>`), sale/discounted prices, and cross-sell/bundle widgets.
   - Map exact selectors, tag variants, attributes (`data-*`, `alt`, `onclick`), async/lazy blocks (reviews, off-canvas drawers, modals), and external drawers/modals sharing class names outside your target container so CSS never bleeds into them.
   - Inspect compiled site stylesheets for rules affecting target elements: `::before`/`::after` rings, margins/paddings on rows, `!important` button/SVG fills, fixed square widths (`width`/`height`), and native show/hide classes (`.hide`, `.active`).
   - Measure container widths at target desktop and mobile viewports so multi-item rows fit cleanly without unintended wrapping.
   - **Site-specific inspection & mobile shell**: For `domyown.com`, always open the domain in the visible Antigravity `browser` subagent pane (instead of Chrome DevTools MCP) so you can navigate and inspect the live DOM/styles (note that the pane blocks custom JS/CSS injection); confirm `body#mobile` first (or visit `/?to_mobile=true` and reload if absent). On multi-step flows, sample all branch options (including disabled/error states) to confirm card templates match.

---

## Step 3: Implement Variation (`index.js` & `style.scss`)

Edit `<variation>/index.js` and `<variation>/style.scss` (relying on the running CLI to update `compiled/` automatically):

1. **JS (`index.js`) — Simple, Non-Blocking & Modular**:
   - Set accurate `TEST_CONFIG` values (`client`, `project`, `site_url`, `test_name`, `page_initials`, `test_variation`, `test_version`).
   - **Non-blocking gating (`checkForItems`)**: Wait only for the page-type container and core primary anchor (e.g., product title + main wrapper). On reactive/SPA sites, also verify interpolated text/price nodes are non-empty before initializing. Never block the whole variation on optional elements (like add-to-cart, reviews, wishlist, or bundles) that may be absent on some target pages; guard every section helper independently (`if (!el) return;`).
   - **SPA / Hash-Router Lifecycle & Cleanup**: Keep one route watcher (`hashchange`, `popstate`, patched `history.pushState`/`replaceState`) active across the SPA and evaluate `handleLocationChanges()` on initial load (using skeleton's `waitForElementAsync` with an `isInitializing` guard and post-`await` route check). On leaving target routes, stop observers/listeners, remove injected `.ab-*` nodes and `--card`/`--show`/body classes, and delete `window[page_initials]`. For radio/accordion cards, keep native CTAs/modals untouched, toggle a `--show` class, persist selection in `sessionStorage` with a default fallback, and guard synced HTML with a `WeakMap` to prevent observer loops.
   - **Convert Goals & Tailwind Selectors**: Centralize JS conversion IDs in a top-level `GOALS` map (`window._conv_q.push(["triggerConversion", String(goal.id)])`). For shared Control/Variation click goals in Convert, scope selectors to the target section container and escape Tailwind characters (`\:` and `\/`, e.g., `.md\:w-1\/3`).
   - **Keep code clean and readable**: Place SVGs, image URLs, and static content arrays in top-level `ASSETS` / `DATA` objects using `/* HTML */` template literals. Reuse `skeleton/variation/default/index.js` helpers (`q`, `qq`, `waitForElementAsync`, `waitForElement`, `debounce`, `mutationObserverFunction`), break `updateLayout()` into small, single-purpose helpers (or per-section `waitForElementAsync(...).then(...).catch(() => {})` blocks) with shallow nesting, early returns, and idempotent guards (`dataset` flags or `.ab-*` existence checks).
   - **Prefer `insertAdjacentHTML` & `insertAdjacentElement`**:
     - When creating and injecting new HTML/components, prioritize `targetEl.insertAdjacentHTML(..., /* HTML */ \`...\`)` (with `.map(...).join("")` for lists) over chained `document.createElement(...)` + `innerHTML` + `appendChild(...)`.
     - When positioning elements relative to anchors, prefer `anchorEl.insertAdjacentElement(...)` over `appendChild` / `insertBefore` where practical.
     - Keep `document.createElement` + `appendChild` focused on cases that wrap or relocate existing live DOM nodes while preserving their attached forms/listeners without string re-serialization.
   - **Preserve & wire native interactions**:
     - Re-use native `<form>`, variant `<a>`, modal, customization, and off-canvas drawer triggers directly (or delegate clicks to them) instead of building static clones.
     - Wire secondary clickable triggers properly (e.g., smooth scrolling review links, `role="button"` + `tabindex="0"` + `Enter`/`Space` handling, tight hitboxes on bundle items).
   - **Use non-breaking units & resilient text checks**:
     - Put `&nbsp;` / `\u00a0` before currency/units (e.g., `150&nbsp;€`) so symbols never orphan onto a new line, and handle singular/plural labels cleanly (e.g., `Bewertung` matching both `1 Bewertung` and `N Bewertungen`).
   - **Dynamic & responsive observers**:
     - Use debounced/self-guarded `MutationObserver` only when the site re-renders DOM blocks dynamically (e.g., expandable specs, delivery state).
     - Gate viewport-specific DOM logic with `window.matchMedia(...)` + `change` listener.
   - **Remove debug noise**: Remove temporary `console.log` / `console.table` / `console.warn` statements before final QA handoff or version bump unless explicitly requested.

2. **SCSS (`style.scss`) — Tightly Scoped & Edge-Case Safe**:
   - **Strict scoping & naming**: Keep the `skeleton/variation/default/style.scss` breakpoint scaffold (`768px` / `991px` / `1200px`), use `ab-*` BEM class names (`ab-block__elem`, `ab-block--mod`) and body state modifier classes, and nest **all** rules inside `.${page_initials}` **and** the target section container (e.g., `.${page_initials} .product-detail-content-inner-wrap { ... }`). Never place helper resets directly under `.${page_initials}`, or they can leak into off-canvas drawers, modals, sticky bars, and headers.
   - **Tag-agnostic component selectors**: Match variant/tile elements by class (`.product-size`, `.product-color`) rather than tag (`a.product-size`) so disabled/unavailable `<span>`/`<div>` items share exact dimensions (`width`, `height`) while preserving disabled opacity/cursor/strikethrough states.
   - **Handle variable item counts gracefully**: Design grids/flex rows for `1–4` items, standard `5–8` items, and wrapping `9+` items (e.g., using `auto-fill` + `minmax(...)` or capped track sizes) so `1–2` items never stretch full-width and wrapped rows stay aligned.
   - **Neutralize base styles & empty rows explicitly**:
     - Reset conflicting pseudo-elements (`::after { content: none; display: none; }`), row margins, and button SVG `stroke`/`fill` colors explicitly inside target buttons/links.
     - Hide emptied rows with both `:empty` and `:not(:has(> *))` (whitespace/newlines prevent `:empty` alone from matching).
     - Keep toggle elements (`Mehr Details` / `Weniger Details`, `.heart-default` / `.heart-active`) controlled by their state classes instead of forcing `display` on both states.
   - **Responsive copy & typography**:
     - When desktop and mobile labels differ (e.g., size guide links), render clean responsive spans so viewport switches stay pure CSS.
     - Match font weights/sizes/line-heights to the live site's rendered typeface rather than blindly copying fallback Figma weights.

---

## Step 4: Verify & Hand Off

1. **Syntax, compile & scope checks**:
   - Run `node --check <variation>/index.js`.
   - Compile `<variation>/style.scss` cleanly with Sass (`node ./node_modules/sass/sass.js <variation>/style.scss <variation>/compiled/style.css --no-source-map`, without running `npm run cli build` unless requested).
   - Check the compiled CSS to confirm zero selectors under `.${page_initials}` exist outside the target container boundary.
2. **Multi-page desktop & mobile verification**:
   - Test across multiple real page types (standard PDP, customization/no-ATC PDP, `0`-review PDP, discounted PDP, `1–2` size PDP, disabled-size PDP, bundle PDP) on both desktop and mobile viewports.
   - Verify visual spacing, typography, clickable triggers (reviews scroll, modals/drawers, variant switches, expandable toggles), and that external drawers/modals remain visually unaffected.
3. **Final steps**:
   - Do **not** run `npm run cli build`, `git commit`, or `git push` unless explicitly instructed by the user. Before committing/pushing an existing `build/` folder, confirm it was built after the latest `index.js` and `style.scss` edits.
4. **Learn & evolve this skill**:
   - Whenever a test introduces a new reusable approach, functionality, QA safeguard, or edge-case fix, update this `SKILL.md` (confirming with the user before committing/pushing) so every A/B test turns into lasting experience for future tests.
