(async () => {
    const TEST_CONFIG = {
        client: "ROI Revolution",
        project: "Brecks.com",
        site_url: "https://www.brecks.com",
        test_name: "Global Tests",
        page_initials: "GOAL-ACCOUNT-SIGNUP-SIGNIN",
        test_variation: 1,
        test_version: 0.0002,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    GOALS = {
        accountSignUp: { name: "Account Signups/Sign-in | JS", id: "1004132311" },
    };

    function triggerConvertGoal(name, id) {
        console.log("GOAL", name, id);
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

    function init() {
        if (window[page_initials] === true) return;
        window[page_initials] = true;
        const { accountSignUp } = GOALS;
        track(accountSignUp);
    }

    try {
        const selector = ".header__icon-with-label-touch--account .header__icon-with-label-touch-label";
        await waitForElementAsync(() => q(selector) && q(selector).textContent?.trim().toLowerCase() === "account");
        init();
    } catch (error) {
        return false;
    }
})();
