(async () => {
    const TEST_CONFIG = {
        client: "DoMyOwn",
        project: "Cart Help Offer",
        site_url: "https://www.domyown.com",
        test_name: "Cart - Trigger Help Offer on Exit Intent [DTM]",
        page_initials: "AB-CART-TRIGGER-HELP",
        test_variation: 1, // 0 = Original (tracking only), 1 = Variation (shows toast)
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    // Replace each id with the goal ID from Convert
    const GOALS = {
        toastImpression: { name: "Help Offer Toast Impression", id: "GOAL_ID_IMPRESSION" },
        toastClick: { name: "Help Offer Toast Click", id: "GOAL_ID_CLICK" },
        toastDismiss: { name: "Help Offer Toast Dismiss", id: "GOAL_ID_DISMISS" },
        scrollExit: { name: "Scroll Exit Intent (mobile)", id: "GOAL_ID_SCROLL_EXIT" },
        cursorExit: { name: "Cursor Exit Intent (desktop)", id: "GOAL_ID_CURSOR_EXIT" },
    };

    // const CLOSED_KEY = `${page_initials}:closed`;
    const OPEN_CLASS = `${page_initials}--toast-open`;

    /* ---------- helpers ---------- */
    function q(selector) {
        return document.querySelector(selector);
    }

    async function waitForElementAsync(predicate, timeout = 20000, frequency = 150) {
        const startTime = Date.now();
        return new Promise((resolve, reject) => {
            if (predicate()) return resolve(true);
            const interval = setInterval(() => {
                if (predicate()) {
                    clearInterval(interval);
                    return resolve(true);
                }
                if (Date.now() - startTime >= timeout) {
                    clearInterval(interval);
                    return reject(new Error(`Timeout of ${timeout}ms reached while waiting for: ${predicate}`));
                }
            }, frequency);
        });
    }

    function triggerGoal(name, id) {
        console.log("triggerring goal", name, id);
    }

    function track(goal) {
        triggerGoal(goal.name, goal.id);
    }

    // Checked at the moment of exit intent, because the cart can change after page load.
    // TODO: confirm against the live empty-cart markup.
    function isCartEmpty() {
        return /your (shopping )?cart is (currently )?empty/i.test(document.body.innerText);
    }

    let CLOSED_KEY = 0;

    function wasClosed() {
        try {
            return CLOSED_KEY === 1;
            // return sessionStorage.getItem(CLOSED_KEY) === "1";
        } catch (e) {
            return false;
        }
    }

    function rememberClosed() {
        try {
            CLOSED_KEY = 1;
            // sessionStorage.setItem(CLOSED_KEY, "1");
        } catch (e) {
            // console.warn(`[${page_initials}] sessionStorage unavailable`, e);
        }
    }

    /* ---------- chat ---------- */
    function openChat() {
        // Preferred: Zendesk's own API (same call the footer "Live Chat" button uses)
        if (typeof window.zE === "function") {
            window.zE("messenger", "open");
            return;
        }
        // Fallback: click the launcher button inside the same-origin iframe
        try {
            const launcher = q("iframe#launcher");
            const button = launcher && launcher.contentDocument && launcher.contentDocument.querySelector("button");
            if (button) {
                button.click();
                return;
            }
        } catch (e) {
            console.warn(`[${page_initials}] launcher iframe not accessible`, e);
        }
        console.warn(`[${page_initials}] could not open chat`);
    }

    /* ---------- toast ---------- */
    function createHelpToast() {
        const toast = document.createElement("div");
        toast.className = "ab-help-toast";
        toast.setAttribute("role", "dialog"); // non-modal: the page stays usable
        toast.setAttribute("aria-labelledby", "ab-help-toast-title");
        toast.setAttribute("aria-describedby", "ab-help-toast-text");
        toast.innerHTML = `
            <div class="ab-help-toast__header">
                <h2 class="ab-help-toast__title" id="ab-help-toast-title">Need help choosing?</h2>
                <button type="button" class="ab-help-toast__close" aria-label="Close help offer">
                    <svg class="ab-help-toast__close-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
                        <path d="M1 1l14 14M15 1L1 15" fill="none" stroke="currentColor" stroke-width="2.25" />
                    </svg>
                </button>
            </div>
            <button type="button" class="ab-help-toast__cta">
                <svg class="ab-help-toast__cta-icon" viewBox="0 0 22 20" width="22" height="20" aria-hidden="true" focusable="false">
                    <path d="M2 0h18a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-6 5v-5a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2z" fill="#fff" />
                    <g fill="#315caa">
                        <circle cx="6" cy="7.5" r="1.7" />
                        <circle cx="11" cy="7.5" r="1.7" />
                        <circle cx="16" cy="7.5" r="1.7" />
                    </g>
                </svg>
                <span class="ab-help-toast__cta-text">Chat with an expert</span>
            </button>
            <p class="ab-help-toast__text" id="ab-help-toast-text">
                Prefer to talk? Call <a class="ab-help-toast__phone" href="tel:8665817378">866-581-7378</a><br />
                Mon–Fri 9am–5pm ET
            </p>
        `;

        function close() {
            const hadFocus = toast.contains(document.activeElement);
            const returnTo = toast.previousFocus;

            rememberClosed();
            toast.remove();
            document.body.classList.remove(OPEN_CLASS);

            if (hadFocus && returnTo && returnTo.isConnected) returnTo.focus();
        }

        function dismiss() {
            track(GOALS.toastDismiss);
            close();
        }

        // The whole card opens chat, except the close button and the phone link
        toast.addEventListener("click", (e) => {
            if (e.target.closest(".ab-help-toast__close")) return dismiss();
            if (e.target.closest(".ab-help-toast__phone")) return;

            track(GOALS.toastClick);
            close();
            openChat();
        });

        // Remember where keyboard focus came from, so closing can return it
        toast.addEventListener("focusin", (e) => {
            if (e.relatedTarget && !toast.contains(e.relatedTarget)) toast.previousFocus = e.relatedTarget;
        });

        // Escape only while focus is in the toast, so closing other page popups doesn't dismiss it
        toast.addEventListener("keydown", (e) => {
            if (e.key === "Escape") dismiss();
        });

        return toast;
    }

    // Empty live region added on load, so screen readers announce the offer when it appears
    function createAnnouncer() {
        const announcer = document.createElement("div");
        announcer.className = "ab-help-toast-announcer";
        announcer.setAttribute("role", "status");
        document.body.appendChild(announcer);
        return announcer;
    }

    function showHelpToast(announcer) {
        document.body.appendChild(createHelpToast());
        document.body.classList.add(OPEN_CLASS);
        announcer.textContent = "Need help choosing? A chat offer is available at the bottom of the page.";
    }

    /* ---------- exit intent ---------- */
    function onCursorExit(callback) {
        // Cursor leaves the viewport through the top edge (toward tabs / address bar)
        document.documentElement.addEventListener("mouseout", (e) => {
            if (!e.relatedTarget && e.clientY <= 0) callback();
        });
    }

    function onFastScrollUp(callback) {
        const MIN_DISTANCE = 300; // px scrolled up...
        const WINDOW_MS = 150; // ...within this time. Tune these two after QA.
        let samples = [{ y: window.scrollY, t: Date.now() }];

        window.addEventListener(
            "scroll",
            () => {
                const now = Date.now();
                samples.push({ y: window.scrollY, t: now });
                samples = samples.filter((s) => now - s.t <= WINDOW_MS);

                if (samples[0].y - window.scrollY >= MIN_DISTANCE) callback();
            },
            { passive: true },
        );
    }

    function initExitIntent() {
        const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const isVariation = test_variation !== 0;
        const announcer = isVariation ? createAnnouncer() : null;
        let fired = false;

        function handleExitIntent() {
            // Same conditions for Original and Variation, so the two groups stay comparable
            if (fired || isCartEmpty() || wasClosed()) return;
            fired = true; // once per page view

            track(isDesktop ? GOALS.cursorExit : GOALS.scrollExit);
            if (isVariation) showHelpToast(announcer);
            track(GOALS.toastImpression); // Original: conditions met. Variation: toast shown.
        }

        if (isDesktop) onCursorExit(handleExitIntent);
        else onFastScrollUp(handleExitIntent);
    }

    /* ---------- init ---------- */
    function init() {
        if (window[page_initials] === true) return;
        document.body.classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;
        console.table(TEST_CONFIG);
        initExitIntent();
    }

    function checkForItems() {
        return !!q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`);
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        console.warn(error);
        return false;
    }
})();
