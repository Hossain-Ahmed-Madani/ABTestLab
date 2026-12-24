(async () => {
    const TEST_CONFIG = {
        client: "ROI Revolutions",
        project: "K.Van Bourgondien (dutchbulbs.com)",
        site_url: "https://www.dutchbulbs.com/",
        test_name: "PLP - Show Per-Unit Pricing [DTM]",
        page_initials: "AB-PLP-SHOW-PER-UNIT-PRICING",
        test_variation: 1,
        test_version: 0.0005,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const LABEL_CLASS = "ab-price-per-unit";

    // Most common unit per plant. Used when the variant title has no unit (instant, no request).
    // Keys match the start of a word in the product type, then the product name. First match wins,
    // so keep "toad lily", "daylil" and "calla" above "lily". Shortened keys are intentional. A "." stands for either apostrophe.
    const UNIT_FALLBACKS = {
        "toad lily": "root",
        "dahlia": "clump",
        "daffodil": "bulb",
        "narciss": "bulb",
        "jonquil": "bulb",
        "tulip": "bulb",
        "amaryllis": "bulb",
        "daylil": "root",
        "calla": "bulb",
        "peony": "root",
        "peonies": "root",
        "bearded iris": "rhizome",
        "german iris": "rhizome",
        "german bearded": "rhizome",
        "siberian iris": "root",
        "dutch iris": "bulb",
        "gladiol": "bulb",
        "caladium": "bulb",
        "canna": "tuber",
        "begonia": "bulb",
        "hyacinth": "bulb",
        "muscari": "bulb",
        "allium": "bulb",
        "crocosmia": "bulb",
        "crocus": "bulb",
        "ranunculus": "bulb",
        "anemone": "bulb",
        "freesia": "bulb",
        "liatris": "bulb",
        "elephant ear": "bulb",
        "fritillaria": "bulb",
        "snowdrop": "bulb",
        "tuberose": "bulb",
        "cyclamen": "bulb",
        "astilbe": "root",
        "hosta": "root",
        "phlox": "root",
        "coneflower": "root",
        "echinacea": "root",
        "bleeding heart": "root",
        "dicentra": "root",
        "eremurus": "root",
        "foxtail": "root",
        "trillium": "root",
        "convallaria": "root",
        "hibiscus": "root",
        "hollyhock": "root",
        "geranium": "root",
        "fern": "root",
        "roses": "root",
        "lily": "bulb",
        "lilies": "bulb",
        "roselil": "bulb",
        "hardy glad": "bulb",
        "bergenia fire and ice": "root",
        "bergenia": "bulb",
        "bishop.s hat purple pixie": "root",
        "bishop.s hat": "bulb",
        "charming trio": "bulb",
        "columbine": "bulb",
        "garlic": "bulb",
        "goat.s beard": "bulb",
        "heliopsis": "bulb",
        "iron cross": "bulb",
        "tree rose": "root",
        "climbing rose": "root",
        "patio rose": "root",
        "shrub rose": "root",
        "groundcover rose": "root",
        "floribunda": "root",
        "agastache": "root",
        "angel.s fishing rod": "root",
        "asclepias": "root",
        "baby.s breath": "root",
        "sea holly": "root",
        "blackfield": "root",
        "mountain fleece": "root",
        "bottlebrush": "root",
        "brunnera": "root",
        "cimicifuga": "root",
        "coreopsis solar moon": "root",
        "culver.s root": "root",
        "echinops": "root",
        "lavender": "root",
        "foxglove": "root",
        "gaura": "root",
        "ground orchid": "root",
        "heuchera": "root",
        "japanese iris": "root",
        "louisiana iris": "root",
        "joe-pye": "root",
        "lungwort": "root",
        "meadow rue": "root",
        "hellebore": "root",
        "mukdenia": "root",
        "nepeta": "root",
        "aster": "root",
        "poppy": "root",
        "papaver": "root",
        "queen of the prairie": "root",
        "red hot poker": "root",
        "shooting star": "root",
        "russian sage": "root",
        "salvia": "root",
        "saponaria": "root",
        "shamrock": "root",
        "sidalcea": "root",
        "spiderwort": "root",
        "spigelia": "root",
        "veronica": "root",
        "yarrow": "root",
        "sunflower": "root",
        "black-eyed susan": "root",
        "virginia bluebells": "root",
        "sedum": "root",
        "coreopsis": "plant",
    };

    const UNIT_MATCHERS = Object.entries(UNIT_FALLBACKS).map(([key, unit]) => [new RegExp(`\\b${key}`, "i"), unit]);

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
     *  - < $1.00            -> "46¢"  (single-digit cents: "5¢")
     *  - exact dollar       -> "$1"
     *  - >= $1.00           -> "$1.27" (rounded to 2 decimals)
     */
    function formatPrice(value) {
        const cents = Math.round(value * 100);
        if (!isFinite(cents) || cents <= 0) return null;

        if (cents < 100) return `${cents}¢`;
        if (cents % 100 === 0) return `$${cents / 100}`;
        return `$${(cents / 100).toFixed(2)}`;
    }

    /* ---------- Unit lookup: variant title -> UNIT_FALLBACKS -> "each". No network requests. ---------- */

    // "2-3 eye | 10 Roots | Ships in Fall" -> "root"
    function unitFromTitle(title) {
        for (const part of (title || "").split(/[|\/]/)) {
            const match = part.trim().match(/^[\d,]+\s+(bare root|bulb|root|rhizome|tuber|clump|corm|plant)s?$/i);
            if (match) return match[1].toLowerCase();
        }
        return null;
    }

    function unitFromCategory(type, name) {
        if (/fertilizer|tools/i.test(type || "") || /\bglasses\b/i.test(name || "")) return null;
        for (const text of [type, name]) {
            const match = text && UNIT_MATCHERS.find(([pattern]) => pattern.test(text));
            if (match) return match[1];
        }
        return null;
    }

    // Shopify's page data. It is not refreshed after filtering, so a card may be missing from it.
    function getPageProduct(card) {
        const products = window.ShopifyAnalytics?.meta?.products || [];
        return products.find((product) => String(product.id) === card.dataset.id);
    }

    function getUnitLabel(card) {
        const product = getPageProduct(card);
        const variants = product?.variants || [];
        const current = variants.find((variant) => String(variant.id) === card.dataset.variantId) || variants[0];
        const unit = unitFromTitle(current?.public_title) || unitFromCategory(product?.type, card.dataset.title);
        return unit ? `per ${unit}` : "each";
    }

    function updateLayout() {

        qq(`.product-item:not(:has(.${LABEL_CLASS}))`).forEach((card) => {
            const priceWraps = qq(card, ".product-item__price-main.ff-heading.heading.fs-tile-price");
            if (!priceWraps.length) return;

            const unitLabel = getUnitLabel(card);

            priceWraps.forEach((priceWrap) => {
                if (q(priceWrap, `.${LABEL_CLASS}`)) return;

                // Direct non-hidden spans: e.g. "5 for " and "$28.50" (or <span class="sale"><span>$50.80</span></span>)
                const spans = [...priceWrap.children].filter(
                    (el) => el.tagName === "SPAN" && !el.classList.contains("visually-hidden")
                );
                const [qtySpan, priceContainer] = spans;
                const priceSpan = priceContainer ? q(priceContainer, "span") || priceContainer : null;
                const br = [...priceWrap.children].find((el) => el.tagName === "BR");
                if (!qtySpan || !priceSpan || !br || /-/.test(priceSpan.textContent)) return;

                const qtyMatch = qtySpan.textContent.match(/(\d[\d,]*)/);
                const quantity = qtyMatch ? parseInt(qtyMatch[1].replace(/,/g, ""), 10) : NaN;
                const price = parseFloat(priceSpan.textContent.replace(/[^0-9.]/g, ""));

                if (!quantity || quantity <= 1 || !price || isNaN(quantity) || isNaN(price)) return;

                const perUnitPrice = formatPrice(price / quantity);
                if (!perUnitPrice) return;

                br.insertAdjacentHTML("afterend", `<span class="${LABEL_CLASS}" style="display:block;font-size:0.9em;font-weight:normal;color:#666;">${perUnitPrice} ${unitLabel}</span>`);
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