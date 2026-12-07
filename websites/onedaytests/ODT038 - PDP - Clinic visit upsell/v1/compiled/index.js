(async () => {
    const TEST_CONFIG = {
        page_initials: "AB-ODT038",
        test_variation: 0 /* 0, 1, 2 */,
        test_version: 0.0004,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const GOALS = {
        clinicVisitBasket: {
            name: "ODT038: Add To Basket (Clinic Visit)",
            id: "111111",
        },
        homeKitBasket: {
            name: "ODT038: Add To Basket (Home kit)",
            id: "22222",
        },
    };

    function triggerGoal({ name, id }) {
        console.log("CONVERT GOAL:", name, id);
        window._conv_q = window._conv_q || [];
        _conv_q.push(["triggerConversion", id]);
    }

    function track(goal) {
        if (GOALS[goal]) triggerGoal(GOALS[goal]);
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
        return document.querySelector(s);
    }

    async function triggerAddToCartGoals() {
        try {
            await waitForElementAsync(() => q(".button-primary.product-form--atc-button"));

            q(".button-primary.product-form--atc-button").addEventListener("click", (e) => {
                if (e.currentTarget.classList.contains("is-clinic-gated")) {
                    track("clinicVisitBasket");
                } else {
                    track("homeKitBasket");
                }
            });
        } catch (error) {}
    }

    async function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        triggerAddToCartGoals();
    }

    function checkForItems() {
        return !!(
            q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) &&
            q(".odt-radio-button-group.choose-collection-option") &&
            q('label.odt-radio-button:has(input[value="Walk-in clinic"])')
        );
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
