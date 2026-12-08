(async () => {
    const TEST_CONFIG = {
        client: "ROI Revolutions",
        project: "K.Van Bourgondien (dutchbulbs.com)",
        site_url: "https://www.dutchbulbs.com/",
        test_name: "PLP - Show Per-Unit Pricing [DTM]",
        page_initials: "AB-PLP-SHOW-PER-UNIT-PRICING",
        test_variation: 1,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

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

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Formats a per-unit price (in dollars) following the test rules:
     *  - < $1.00            -> "46¢ per bulb"  (single-digit cents: "5¢ per bulb")
     *  - exact dollar       -> "$1 per bulb"
     *  - >= $1.00           -> "$1.27 per bulb" (rounded to 2 decimals)
     */
    function formatPerUnit(value) {
        const cents = Math.round(value * 100);
        if (!isFinite(cents) || cents <= 0) return null;

        if (cents < 100) return `${cents}¢ per bulb`;
        if (cents % 100 === 0) return `$${cents / 100} per bulb`;
        return `$${(cents / 100).toFixed(2)} per bulb`;
    }

    function updateLayout() {

        qq(".product-item:not(:has(.ab-price-per-unit))").forEach((card) => {
            const priceWraps = qq(card, ".product-item__price-main.ff-heading.heading.fs-tile-price");
            if (!priceWraps.length) return;

            priceWraps.forEach((priceWrap) => {
                if (q(priceWrap, ".ab-price-per-unit")) return;

                // First two direct spans: "5 for " and "$28.50"
                const [qtySpan, priceSpan] = [...priceWrap.children].filter((el) => el.tagName === "SPAN");
                const br = q(priceWrap, "br");
                if (!qtySpan || !priceSpan || !br) return;

                const qtyMatch = qtySpan.textContent.match(/(\d[\d,]*)/);
                const quantity = qtyMatch ? parseInt(qtyMatch[1].replace(/,/g, ""), 10) : NaN;
                const price = parseFloat(priceSpan.textContent.replace(/[^0-9.]/g, ""));

                if (!quantity || !price || isNaN(quantity) || isNaN(price)) return;

                const perUnit = formatPerUnit(price / quantity);
                if (!perUnit) return;

                br.insertAdjacentHTML("afterend", `<span class="ab-price-per-unit" style="display:block;font-size:0.9em;font-weight:normal;color:#666;">${perUnit}</span>`);
            });
        });
    }

    function mutationObserverFunction() {
        const targetNode = q("#root");
        const debouncedUpdate = debounce(updateLayout, 50);
        return new MutationObserver(debouncedUpdate).observe(targetNode, { childList: true, subtree: false, attributes: true });
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;
        updateLayout();
        mutationObserverFunction();
    }

    function checkForItems() {
        return !!(q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) && q("#root") && qq(".product-item").length > 0);
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
