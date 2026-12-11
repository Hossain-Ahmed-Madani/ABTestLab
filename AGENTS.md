# ABTestLab Agent Guide

This repository (`ABTestLab`) is a local A/B test development workspace for building client-agnostic DOM and CSS variations injected into live websites.

For the full end-to-end workflow from requirements intake to verification, load the workspace skill at `.agents/skills/ab-test-workflow/SKILL.md`.

---

## 1. How This Workspace Works

- The local CLI (`npm run cli` -> `core/index.js`) starts a dev server (default port `3007`) serving `/ab-pilot-script.js` and `/ab-test-script.js`.
- A browser extension ("User JavaScript and CSS") fetches the compiled variation from that local port and injects it into the live site DOM.
- While the CLI is running, saving `index.js` and `style.scss` automatically updates the variation's `compiled/` output.
- **Do not** run `npm run cli build` automatically; only build or commit/push when the user explicitly requests it.

---

## 2. Repository Structure & Files to Edit

```text
websites/
└── <site>/
    └── <TestID-Test-Name>/
        ├── description.md      # Requirements, doc links, Figma links, targeting URLs
        ├── info.json
        ├── control/            # Optional baseline reference
        ├── targeting/          # Custom JS / element / URL targeting rules
        └── <variation>/        # e.g., v1/, v2/
            ├── index.js        # EDIT THIS: DOM manipulation & variation logic
            ├── style.scss      # EDIT THIS: Scoped SCSS styles
            ├── info.json
            ├── compiled/       # Auto-updated by running CLI
            └── build/          # Generated only on explicit build
```

- **Default edit targets**: `<variation>/index.js` and `<variation>/style.scss`.
- Do not edit `core/`, `skeleton/`, `control/`, `targeting/`, or sibling tests unless explicitly asked.

---

## 3. Standard Variation Structure (Always Follow)

### `index.js`
Follow the `skeleton/variation/default/index.js` structure inside a self-invoking async IIFE (with an optional top comment for ticket/doc/Figma/preview links):

```js
(async () => {
    const TEST_CONFIG = {
        client: "Client Name",
        project: "Project Name",
        site_url: "https://www.example.com",
        test_name: "Test Name",
        page_initials: "AB-TEST",
        test_variation: 1,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const ASSETS = {
        // Inline SVGs (/* HTML */ `...`) and image URLs
    };

    // Reuse skeleton helpers: waitForElementAsync, waitForElement, q, qq, debounce, mutationObserverFunction

    function updateLayout() {
        // Call small, single-purpose DOM update functions
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(
            page_initials,
            `${page_initials}--v${test_variation}`,
            `${page_initials}--version:${test_version}`
        );
        window[page_initials] = true;

        updateLayout();
    }

    function checkForItems() {
        return !!(q(`body:not(.${page_initials})`) && q(".target-ready-selector"));
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
```

### `style.scss`
- Follow `skeleton/variation/default/style.scss` (keep `.BODY-WRAPPER-CLASS` breakpoint scaffold `768px` / `991px` / `1200px` as reference).
- Scope **all** styles under `.${page_initials}` (and the target section container when only part of the page changes, e.g., `.AB-TEST001 .target-container { ... }`).
- Use `ab-*` BEM class names (`ab-block__element`, `ab-block--modifier`) and body/root state classes for toggles.
- Never write unscoped global CSS rules that can leak onto other pages or untouched sections.

---

## 4. Clean, Simple & Readable Code Standards

1. **Modular & non-blocking**: Break `updateLayout()` into clear, single-purpose helpers (e.g., `updateHeader()`, `updateVariants()`, `insertTrustBox()`). Gate `checkForItems()` on core page readiness only, and guard optional sections independently (or via per-section `waitForElementAsync(...).then(...).catch(() => {})`). Keep nesting shallow and use early returns.
2. **Prefer `insertAdjacentHTML` & `insertAdjacentElement`**: Use `target.insertAdjacentHTML(..., /* HTML */ \`...\`)` (with `.map(...).join("")` for lists) for new markup and `anchor.insertAdjacentElement(...)` for moving existing nodes. Reserve `document.createElement` + `appendChild` for wrapping live stateful nodes.
3. **Idempotent DOM updates**: Guard injected elements (e.g., check if `.ab-*` already exists or use `dataset` flags) so re-runs or `MutationObserver` callbacks never duplicate elements.
4. **Preserve native behavior**: Keep existing `<form>`, `<input>`, `<a>`, `<button>`, `onclick`, and `data-*` triggers working rather than replacing interactive controls with static clones.
5. **No leaked base styles or broken toggles**:
   - Inspect the live site's CSS before styling so pseudo-elements (`::before`/`::after`), button resets, and margins are handled explicitly.
   - Never override `display` unconditionally on native toggle elements (such as collapsible triggers or `.default`/`.active` icon pairs).
6. **Typography & assets**:
   - Use the live site's native font unless instructed otherwise (do not import Figma fallback fonts like `Inter` when the site uses its own font).
   - Use inline `<svg>` icons or existing site assets — never leave temporary Figma asset URLs in code.
7. **Verify before finishing**: Run `node --check <variation>/index.js` and verify `<variation>/style.scss` compiles cleanly with Sass (`node ./node_modules/sass/sass.js`).
