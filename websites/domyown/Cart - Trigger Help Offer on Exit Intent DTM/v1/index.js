(async () => {
    const TEST_CONFIG = {
        client: "DoMyOwn",
        project: "Cart Help Offer",
        site_url: "https://www.domyown.com",
        test_name: "Cart - Trigger Help Offer on Exit Intent [DTM]",
        page_initials: "AB-CART-TRIGGER-HELP",
        test_variation: 1 /* 0, 1 */,
        test_version: 0.0003,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const ASSETS = {
        cross_svg: /* HTML */ `<svg class="ab-help-toast__close-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L11 11M11 1L1 11" stroke-width="2" stroke-linecap="round" stroke="#666666" />
        </svg> `,
        chat_svg: /* HTML */ `<svg class="ab-help-toast__cta-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M3.33464 3.33301H16.668C17.11 3.33301 17.5339 3.5086 17.8465 3.82116C18.159 4.13372 18.3346 4.55765 18.3346 4.99967V13.333C18.3346 13.775 18.159 14.199 17.8465 14.5115C17.5339 14.8241 17.11 14.9997 16.668 14.9997H7.5013L3.33464 18.333V14.9997C2.89261 14.9997 2.46868 14.8241 2.15612 14.5115C1.84356 14.199 1.66797 13.775 1.66797 13.333V4.99967C1.66797 4.55765 1.84356 4.13372 2.15612 3.82116C2.46868 3.5086 2.89261 3.33301 3.33464 3.33301Z"
                fill="white"
            />
            <path
                d="M6.66667 10.3333C7.311 10.3333 7.83333 9.811 7.83333 9.16667C7.83333 8.52233 7.311 8 6.66667 8C6.02233 8 5.5 8.52233 5.5 9.16667C5.5 9.811 6.02233 10.3333 6.66667 10.3333Z"
                fill="#315CAA"
            />
            <path
                d="M9.9987 10.3333C10.643 10.3333 11.1654 9.811 11.1654 9.16667C11.1654 8.52233 10.643 8 9.9987 8C9.35437 8 8.83203 8.52233 8.83203 9.16667C8.83203 9.811 9.35437 10.3333 9.9987 10.3333Z"
                fill="#315CAA"
            />
            <path
                d="M13.3346 10.3333C13.979 10.3333 14.5013 9.811 14.5013 9.16667C14.5013 8.52233 13.979 8 13.3346 8C12.6903 8 12.168 8.52233 12.168 9.16667C12.168 9.811 12.6903 10.3333 13.3346 10.3333Z"
                fill="#315CAA"
            />
        </svg> `,
    };

    /* ---------- helpers ---------- */
    function q(s, o) {
        return o ? s.querySelector(o) : document.querySelector(s);
    }

    function qq(s, o) {
        return o ? [...s.querySelectorAll(o)] : [...document.querySelectorAll(s)];
    }

    // Replace each id with the goal ID from Convert
    const GOALS = {
        toastImpression: { name: "Help Offer Toast Impression", id: "100164166" },
        toastClick: { name: "Help Offer Toast Click", id: "100164167" },
        toastDismiss: { name: "Help Offer Toast Dismiss", id: "100164168" },
        scrollExit: { name: "Scroll Exit Intent (mobile)", id: "100164169" },
        cursorExit: { name: "Cursor Exit Intent (desktop)", id: "100164170" },
    };

    const CLOSED_KEY = `${page_initials}:closed`;

    function isToastClosed() {
        try {
            return sessionStorage.getItem(CLOSED_KEY) === "1";
        } catch (e) {
            return false;
        }
    }

    function rememberToastClosed() {
        try {
            sessionStorage.setItem(CLOSED_KEY, "1");
        } catch (e) {}
    }

    function triggerGoal(name, id) {
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", id]);
    }

    function track(goal) {
        triggerGoal(goal.name, goal.id);
    }

    async function waitForElementAsync(predicate, timeout = 20000, frequency = 150) {
        const startTime = Date.now();
        return new Promise((resolve, reject) => {
            if (typeof predicate === "function" && predicate()) return resolve(true);
            const interval = setInterval(() => {
                if (Date.now() - startTime >= timeout) {
                    clearInterval(interval);
                    return reject(new Error(`Timeout of ${timeout}ms reached while waiting for: ${predicate.toString()}`));
                }
                if (typeof predicate === "function" && predicate()) {
                    clearInterval(interval);
                    return resolve(true);
                }
            }, frequency);
        });
    }

    function hasCartItem() {
        return !!q("#mobile .cart-product-info, #desktop #cart-table");
    }

    /* ---------- 1. chat button ---------- */
    function openChat() {
        // Preferred: Zendesk's own API (same call the footer "Live Chat" button uses)
        if (typeof window.zE === "function") {
            window.zE("messenger", "open");
            return;
        }
        // Fallback: click the launcher button inside the same-origin iframe
        try {
            const launcher = q("iframe#launcher");
            const btn = launcher && launcher.contentDocument && launcher.contentDocument.querySelector("button");
            if (btn) {
                btn.click();

                return;
            }
        } catch (e) {}
    }

    function createLayout() {
        q("body").insertAdjacentHTML(
            "afterbegin",
            /* HTML */ `
                <div class="ab-help-toast" role="dialog" aria-labelledby="ab-help-toast-title" aria-describedby="ab-help-toast-text">
                    <div class="ab-help-toast__header">
                        <h2 class="ab-help-toast__title" id="ab-help-toast-title">Need help choosing?</h2>
                        <button type="button" class="ab-help-toast__close" aria-label="Close help offer">${ASSETS.cross_svg}</button>
                    </div>
                    <button type="button" class="ab-help-toast__cta">
                        ${ASSETS.chat_svg}
                        <span class="ab-help-toast__cta-text">Chat with an expert</span>
                    </button>
                    <p class="ab-help-toast__text" id="ab-help-toast-text">
                        Prefer to talk? Call <a class="ab-help-toast__phone" href="tel:8665817378">866-581-7378</a><br />
                        Mon–Fri 9am–5pm ET
                    </p>
                </div>
            `,
        );

        // Close button dismisses; a click anywhere else on the toast (except the phone link) opens chat
        q(".ab-help-toast").addEventListener("click", (e) => {
            track(GOALS["toastClick"]);
            if (e.target.closest(".ab-help-toast__phone")) return;

            if (e.target.closest(".ab-help-toast__close")) {
                // track(GOALS["toastDismiss"]);
                toggleToastView("hide");
            } else if(e.target.closest('.ab-help-toast__cta')) {
                openChat();
                toggleToastView("hide");
            }
        });

        // Chat opened by any other route (launcher, footer link): the toast is no longer needed
        waitForElementAsync(() => typeof window.zE === "function")
            .then(() => window.zE("messenger:on", "open", () => toggleToastView("hide")))
            .catch((error) => {});
    }

    function toggleToastView(action /* show, hide */) {
        const body = q("body");

        if (action === "show") {
            body.classList.add(`${page_initials}--show-toast`);
        } else if (action === "hide") {
            body.classList.remove(`${page_initials}--show-toast`);
            rememberToastClosed();
        }
    }

    /* ---------- 2. exit intent ---------- */
    function initExitIntent() {
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        let fired = false;

        // Same conditions for Original and Variation, so both groups are comparable
        function onExitIntent() {
            if (fired || !hasCartItem() || isToastClosed()) return;
            fired = true; // once per page view

            track(canHover ? GOALS["cursorExit"] : GOALS["scrollExit"]);
            if (test_variation === 1) toggleToastView("show");
            track(GOALS["toastImpression"]); // Original: conditions met. Variation: toast shown.
        }

        if (canHover) {
            // Desktop: cursor leaves the viewport through the top edge (toward tabs / address bar)
            document.documentElement.addEventListener("mouseout", (e) => {
                if (!e.relatedTarget && e.clientY <= 0) onExitIntent();
            });
        } else {
            // Mobile: fast scroll-up
            const MIN_SPEED = 1; // px per ms, tune later
            const MIN_DISTANCE = 100; // px travelled upward within the window
            const WINDOW_MS = 150;
            let samples = [{ y: window.scrollY, t: Date.now() }];

            window.addEventListener(
                "scroll",
                () => {
                    const now = Date.now();
                    const y = window.scrollY;
                    samples.push({ y, t: now });
                    samples = samples.filter((s) => now - s.t <= WINDOW_MS);

                    const first = samples[0];
                    const distance = first.y - y; // positive = scrolled up
                    const speed = distance / Math.max(now - first.t, 1);

                    if (distance >= MIN_DISTANCE && speed >= MIN_SPEED) onExitIntent();
                },
                { passive: true },
            );
        }
    }

    /* ---------- init ---------- */
    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        if (test_variation === 1) createLayout();
        initExitIntent();
    }

    function checkForItems() {
        return !!q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`);
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
