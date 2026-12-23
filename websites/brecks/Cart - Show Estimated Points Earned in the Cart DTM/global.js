(async () => {
    const TEST_CONFIG = {
        client: "ROI Revolution",
        project: "Brecks.com",
        site_url: "https://www.brecks.com",
        test_name: "Cart - Show Estimated Points Earned in the Cart [DTM]",
        page_initials: "GLOBAL-CART-SHOW-ESTIMATED-POINTS",
        test_variation: 1,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    GOALS = {
        accountSignUp: { name: "Account Signups/Sign-in | JS", id: "1004132273" },
    };

    function triggerConvertGoal(name, id) {
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", id]);
    }

    function track({ name, id }) {
        if (!name || !id) return;
        triggerConvertGoal(name, id);
    }

    async function waitForElementAsync(predicate, timeout = 20000, frequency = 150) {
        const startTime = Date.now();

        return new Promise((resolve, reject) => {
            if (typeof predicate === "function" && predicate()) {
                return resolve(true);
            }

            const interval = setInterval(() => {
                const elapsed = Date.now() - startTime;

                if (elapsed >= timeout) {
                    clearInterval(interval);
                    return reject(new Error(`Timeout of ${timeout}ms reached while waiting for condition: ${predicate.toString()}`));
                }

                if (typeof predicate === "function" && predicate()) {
                    clearInterval(interval);
                    return resolve(true);
                }
            }, frequency);
        });
    }

    function q(s, o) {
        return o ? s.querySelector(o) : document.querySelector(s);
    }

    function qq(s, o) {
        return o ? [...s.querySelectorAll(o)] : [...document.querySelectorAll(s)];
    }

    function isLoggedIn() {
        const accountLabel = q(".header__icon-with-label-touch--account .header__icon-with-label-touch-label");
        if (accountLabel) {
            const labelText = accountLabel.textContent.trim().toLowerCase();
            if (labelText === "account") return true;
            if (labelText === "log in") return false;
        }

        return Boolean(window.ShopifyAnalytics?.meta?.page?.customerId || window.__st?.cid);
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        const loggedIn = isLoggedIn();
        const { accountSignUp } = GOALS;
        if (loggedIn) track(accountSignUp);
    }

    try {
        await waitForElementAsync(() => document.readyState !== "loading");
        init();
    } catch (error) {
        return false;
    }
})();
