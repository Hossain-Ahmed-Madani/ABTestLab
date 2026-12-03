(async () => {
    const TEST_CONFIG = {
        client: "DoMyOwn",
        project: "Cart Help Offer",
        site_url: "https://www.domyown.com",
        test_name: "Cart - Trigger Help Offer on Exit Intent [DTM]",
        page_initials: "AB-CART-TRIGGER-HELP",
        test_variation: 1 /* 0, 1 */,
        test_version: 0.0001,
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

    let TOAST_CLOSED = 0;

    function triggerGoal(name, id) {
        console.log("triggerring goal", name, id);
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
        return !!q("#cart-table");
    }

    function isCartEmpty() {
        return /your (shopping )?cart is (currently )?empty/i.test(document.body.innerText);
    }

    /* ---------- 1. chat button ---------- */
    function openChat() {
        // Preferred: Zendesk's own API (same call the footer "Live Chat" button uses)
        if (typeof window.zE === "function") {
            window.zE("messenger", "open");
            console.log(`[${page_initials}] chat opened via zE()`);
            return;
        }
        // Fallback: click the launcher button inside the same-origin iframe
        try {
            const launcher = q("iframe#launcher");
            const btn = launcher && launcher.contentDocument && launcher.contentDocument.querySelector("button");
            if (btn) {
                btn.click();

                console.log(`[${page_initials}] chat opened via launcher iframe click`);
                return;
            }
        } catch (e) {
            console.warn(`[${page_initials}] launcher iframe not accessible`, e);
        }
        console.warn(`[${page_initials}] could not open chat`);
    }

    function createLayout() {
        q("body").insertAdjacentHTML(
            "afterbegin",
            /* HTML */ `
                <div class="ab-help-toast">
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

        q("button.ab-help-toast__close").addEventListener("click", () => {
            track(GOALS["toastDismiss"]);
            toggleToastView("hide");
        });

        q("button.ab-help-toast__cta").addEventListener("click", () => {
            track(GOALS["toastClick"]);
            openChat();
            toggleToastView("hide");
        });
    }

    function toggleToastView(action /* show, hide */) {
        const body = q("body");

        if (action === "show") {
            body.classList.add(`${page_initials}--show-toast`);
        } else if (action === "hide") {
            body.classList.remove(`${page_initials}--show-toast`);
            TOAST_CLOSED = 1;
        }
    }

    /* ---------- 2. exit intent (log only) ---------- */
    function onExitIntent(type, detail) {
        if (test_variation === 1 && TOAST_CLOSED === 0 && !isCartEmpty()) {
            track(GOALS["toastImpression"]);
            toggleToastView("show");
        }

        if (type === "cursor-exit-top") {
            track(GOALS["cursorExit"]);
        }

        if (type === "fast-scroll-up") {
            track(GOALS["scrollExit"]);
        }
    }

    function initExitIntent() {
        const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        if (canHover) {
            // Desktop: cursor leaves the viewport through the top edge (toward tabs / address bar)
            let fired = false;
            document.documentElement.addEventListener("mouseout", (e) => {
                if (!e.relatedTarget && e.clientY <= 0 && !fired) {
                    fired = true;
                    onExitIntent("cursor-exit-top", { clientY: e.clientY });
                    setTimeout(() => (fired = false), 3000); // short cooldown to avoid log spam
                }
            });
        } else {
            // Mobile: fast scroll-up
            const MIN_SPEED = 1; // px per ms, tune later
            // const MIN_DISTANCE = 300; // px travelled upward within the window
            const MIN_DISTANCE = 100; // px travelled upward within the window
            const WINDOW_MS = 150;
            let samples = [{ y: window.scrollY, t: Date.now() }];
            let cooling = false;

            window.addEventListener(
                "scroll",
                () => {
                    const now = Date.now();
                    const y = window.scrollY;
                    samples.push({ y, t: now });
                    samples = samples.filter((s) => now - s.t <= WINDOW_MS);

                    const first = samples[0];
                    const distance = first.y - y; // positive = scrolled up
                    const elapsed = Math.max(now - first.t, 1);
                    const speed = distance / elapsed;

                    if (!cooling && distance >= MIN_DISTANCE && speed >= MIN_SPEED) {
                        cooling = true;
                        onExitIntent("fast-scroll-up", { distance, speed: +speed.toFixed(2) });
                        setTimeout(() => (cooling = false), 3000);
                    }
                },
                { passive: true },
            );
        }
        console.log(`[${page_initials}] exit-intent listener ready (${canHover ? "desktop" : "mobile"} mode)`);
    }

    /* ---------- init ---------- */
    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        console.table(TEST_CONFIG);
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
        console.warn(error);
        return false;
    }
})();

// ====================
function injectStyles(css) {
    const style = document.createElement("style");
    style.textContent = css;
    document.body.appendChild(style);
}

// Usage
injectStyles(/* HTML */ `
    .AB-CART-TRIGGER-HELP.AB-CART-TRIGGER-HELP--show-toast iframe[title="Close message"], .AB-CART-TRIGGER-HELP.AB-CART-TRIGGER-HELP--show-toast iframe[title="Message from company"] {
    display: none !important; } .AB-CART-TRIGGER-HELP.AB-CART-TRIGGER-HELP--show-toast .ab-help-toast { display: block; } .AB-CART-TRIGGER-HELP .ab-help-toast { display: none; position:
    fixed; left: 16px; bottom: 146px; z-index: 999998; box-sizing: border-box; min-width: 281px; max-width: calc(100vw - 32px); padding: 12px 16px 16px 16px; background: #fff;
    border-radius: 10px; box-shadow: 0px 4px 5px 0px rgba(0, 0, 0, 0.1490196078); font-family: "Noto Sans", "Open Sans", sans-serif; text-align: left; cursor: pointer; }
    .AB-CART-TRIGGER-HELP .ab-help-toast *, .AB-CART-TRIGGER-HELP .ab-help-toast *::before, .AB-CART-TRIGGER-HELP .ab-help-toast *::after { box-sizing: border-box; }
    .AB-CART-TRIGGER-HELP .ab-help-toast__header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; } .AB-CART-TRIGGER-HELP
    .ab-help-toast__title { margin: 0; padding: 0; color: #315caa; font-family: "Open Sans"; font-weight: 700; font-size: 18px; line-height: 32px; letter-spacing: 0px; cursor: auto; }
    .AB-CART-TRIGGER-HELP .ab-help-toast__close { display: flex; flex-shrink: 0; align-items: center; justify-content: center; width: 32px; height: 32px; margin: -4px -8px -4px 0;
    padding: 0; color: #666; background: transparent; border: 0; border-radius: 4px; cursor: pointer; border: none; outline: none; } .AB-CART-TRIGGER-HELP .ab-help-toast__close:hover {
    border: none; outline: none; } .AB-CART-TRIGGER-HELP .ab-help-toast__close-icon { width: 10px; height: 10px; } .AB-CART-TRIGGER-HELP .ab-help-toast__cta { display: flex;
    align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 46px; margin: 0 0 6px 0; padding: 13.5px 12px; background: #d2272a; border: 0; border-radius: 4px;
    cursor: pointer; font-family: "Open Sans"; font-weight: 600; font-size: 14px; line-height: 100%; letter-spacing: 0px; color: #fff; border: none; outline: none; }
    .AB-CART-TRIGGER-HELP .ab-help-toast__cta:hover { border: none; outline: none; } .AB-CART-TRIGGER-HELP .ab-help-toast__cta:hover { background: #b32124; } .AB-CART-TRIGGER-HELP
    .ab-help-toast__cta-icon { flex-shrink: 0; width: 16px; height: auto; } .AB-CART-TRIGGER-HELP .ab-help-toast__text { color: #666; margin: 0; padding: 0; font-family: "Open Sans";
    font-weight: 400; font-size: 12px; line-height: 16px; letter-spacing: 0px; cursor: auto; } .AB-CART-TRIGGER-HELP .ab-help-toast__phone, .AB-CART-TRIGGER-HELP
    .ab-help-toast__phone:visited { color: inherit; text-decoration: none; } .AB-CART-TRIGGER-HELP .ab-help-toast__phone:hover { text-decoration: underline; } .AB-CART-TRIGGER-HELP
    .ab-help-toast__close:focus-visible, .AB-CART-TRIGGER-HELP .ab-help-toast__cta:focus-visible, .AB-CART-TRIGGER-HELP .ab-help-toast__phone:focus-visible { outline: 2px solid #315caa;
    outline-offset: 2px; } .AB-CART-TRIGGER-HELP .ab-help-toast-announcer { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    .AB-CART-TRIGGER-HELP#desktop .ab-help-toast { left: 100px; bottom: 50px; animation: pulse 2s infinite; } @keyframes pulse { 0% { transform: scale(1); } 50% { transform:
    scale(1.05); } 100% { transform: scale(1); } }
`);
