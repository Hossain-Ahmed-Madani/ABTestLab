(async () => {
    const TEST_CONFIG = {
        client: "ROI Revolutions",
        project: "Brecks.com",
        site_url: "https://www.brecks.com",
        test_name: "PDP - Single Fertilizer Add-On [DTM]",
        page_initials: "AB-SINGLE-FERTILIZER",
        test_variation: 1,
        test_version: 0.0007,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    // data-lion-price-for-product-id

    const DATA = {
        iris: {
            productCategory: "Iris",
            plantFood: "Iris Food",
            sku: "77723",
            variantId: "49216239173947",
            "properties[_singleitemdetails]": "Ships Year-round",
            "properties[_restricted_states]": "AE AK GU HI ND PA PR VI",
            productId: "9687381999931" /* data-lion-price-for-product-id */,
            productPrice: "9.99",
            bulletPoint1: "Recommended for iris",
            bulletPoint2: "Stronger roots and bigger, brighter blooms",
            bulletPoint3: "One 1lb bag covers 20 sq ft",
            productUrl: "https://www.brecks.com/products/brecks-iris-lovers-all-natural-food?variant=49216239173947",
            imageUrl: "https://www.brecks.com/cdn/shop/files/77723.webp?v=1776109594&width=1200",
        },

        rose: {
            productCategory: "Rose Bushes",
            plantFood: "Roses Alive!™ All-Natural Fertilizer",
            sku: "79416",
            variantId: "53061161943406",
            "properties[_singleitemdetails]": "Ships Year-round",
            "properties[_restricted_states]": "E AK CA GU HI ID MI ND PA PR VI WI",
            productId: "14901738799470" /* data-lion-price-for-product-id */,
            productPrice: "29.99",
            bulletPoint1: "Recommended for roses",
            bulletPoint2: "Stronger roots and bigger, brighter blooms",
            bulletPoint3: "Apply twice yearly for thriving , healthy roses",
            productUrl: "https://www.brecks.com/products/roses-alive-all-natural-fertilizer",
            imageUrl: "https://www.brecks.com/cdn/shop/files/79416.webp?v=1776105711&width=1200",
        },

        daylily: {
            productCategory: "Daylily",
            plantFood: "Daylilies Food",
            sku: "77724",
            variantId: "49216238879035",
            "properties[_singleitemdetails]": "Ships Year-round",
            "properties[_restricted_states]": "AE AK GU HI ND PA PR VI",
            productId: "9687381705019" /* data-lion-price-for-product-id */,
            productPrice: "16.99",
            bulletPoint1: "Recommended for daylily",
            bulletPoint2: "Stronger roots and bigger, brighter blooms",
            bulletPoint3: "One 3lb bag covers 60 sq ft",
            productUrl: "https://www.brecks.com/products/breck-food-for-daylilies?variant=49216238879035",
            imageUrl: "https://www.brecks.com/cdn/shop/files/77724_3b237972-a82f-4068-b922-fc69e6c3066b.webp?v=1779978938&width=800",
        },

        all: {
            productCategory: "all",
            appliesTo: "All other products (plants)",
            plantFood: "Breck's® Food for Bulbs and Perennials",
            sku: "84749",
            variantId: "49216239698235",
            "properties[_singleitemdetails]": "Ships Year-round",
            "properties[_restricted_states]": "AE AK GU HI ND PA PR VI",
            productId: "9687382262075" /* data-lion-price-for-product-id */,
            productPrice: "8.99",
            bulletPoint1: "Recommended for",
            bulletPoint2: "Stronger roots and bigger, brighter blooms",
            bulletPoint3: "One 13oz bag covers 40 sq ft",
            productUrl: "https://www.brecks.com/products/brecks_food_for_bulbs_and_perennials?variant=49216239698235",
            imageUrl: "https://www.brecks.com/cdn/shop/files/84749.webp?v=1776107453&width=1200",
        },
    };

    const ANCHOR_SELECTOR = ".product__price-block.product__block.product__block--medium, .product__controls-group.product__variants-wrapper.product__block.product__block--medium";
    const CTA_TEXT_SELECTOR = "#AddToCart #addcarttext, .sticky-atc-bar__button button[name='add'] span[data-add-to-cart-text]";
    const CTA_BUTTON_SELECTOR = "#AddToCart, .sticky-atc-bar__button button[name='add']";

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

    function isSafari() {
        const userAgent = navigator.userAgent;
        return /Safari/.test(userAgent) && !/Chrome/.test(userAgent);
    }

    function isTouchEnabled() {
        return "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
    }

    /* ---------------------------------------------------------------------
     * State
     * ------------------------------------------------------------------- */
    let IS_CHECKED = false;
    let IS_BUSY = false; // add-on request in flight
    let BYPASS = false; // our own re-click, let the theme handle it
    let ADDED_IN_MEMORY = false; // fallback if sessionStorage is blocked

    // New key names on purpose: older versions of this test wrote AB_IS_ADDED / AB_IS_CHECKED
    // and a stale AB_IS_ADDED=true could lock the box for real visitors.
    const KEY_CHECKED = "AB_FERT_CHECKED";
    const KEY_ADDED = "AB_FERT_ADDED";

    function readStorage(key) {
        try {
            return sessionStorage.getItem(key);
        } catch (e) {
            return null;
        }
    }

    function writeStorage(key, value) {
        try {
            sessionStorage.setItem(key, value);
        } catch (e) {}
    }

    function isAdded() {
        return ADDED_IN_MEMORY || readStorage(KEY_ADDED) === "1";
    }

    // Once plant food has been added, the box always loads unchecked for the rest of the session.
    function getChecked() {
        return !isAdded() && readStorage(KEY_CHECKED) === "1";
    }

    function setChecked(val) {
        writeStorage(KEY_CHECKED, val ? "1" : "0");
    }

    function getFertilizerInfo() {
        const pathname = window.location.pathname;
        if (pathname.includes("iris")) {
            return DATA["iris"];
        } else if (pathname.includes("daylily")) {
            return DATA["daylily"];
        } else if (pathname.includes("rose")) {
            return DATA["rose"];
        } else {
            return DATA["all"] /* default */;
        }
    }
    
    function getCategoryName() {
        const { productCategory } = getFertilizerInfo();
        if (productCategory !== "all") return productCategory;
        const crumb = q(".breadcrumbs__list > .breadcrumbs__item:nth-child(3) .breadcrumbs__link");
        return ((crumb && crumb.textContent) || "").trim() || "plants";
    }

    function getMainPrice() {
        const el = q("button.selected [data-lion-price-for-product-id], .product__price-block.product__block.product__block--medium .product__price [data-lion-price-for-product-id]");
        const text = el ? el.textContent : "";
        const matches = text.match(/\$\s*[\d,]+(?:\.\d+)?/g);
        if (matches) return parseFloat(matches[matches.length - 1].replace(/[^\d.]/g, ""));
        return parseFloat((text.split(" ")[1] || text).replace(/[^\d.]/g, ""));
    }

    async function addToCart(variantId, productId, quantity = 1, formType = "product") {
        const body = new URLSearchParams({
            form_type: formType,
            utf8: "✓",
            id: variantId,
            "updates[]": quantity,
            quantity: quantity,
            "properties[_restricted_states]": "AE AK GU HI ND PA PR VI",
            "properties[_singleitemdetails]": "Ships Year-round",
            "product-id": productId,
            "section-id": "template--23455413895483__main",
            "attributes[__shopify_r]": "",
            "attributes[__shopify_b]": "",
        });

        const response = await fetch("/cart/add.js", {
            method: "POST",
            headers: {
                accept: "*/*",
                "content-type": "application/x-www-form-urlencoded",
                "x-requested-with": "XMLHttpRequest",
            },
            body: body.toString(),
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error(`Add to cart failed: ${response.status}`);
        }

        return await response.json();
    }

    function createLayout() {
        const { productCategory, plantFood, productPrice, bulletPoint2, bulletPoint3, productUrl, imageUrl } = getFertilizerInfo();
        const exactCategory = getCategoryName();

        q(ANCHOR_SELECTOR).insertAdjacentHTML(
            "afterend",
            /* HTML */ `
                <div id="abSingleFertilizer" class="ab-single-fertilizer">
                    <div class="ab-single-fertilizer__top">
                        <label for="ab_fertilizer" class="ab-single-fertilizer__label">
                            <input type="checkbox" id="ab_fertilizer" value="${productCategory}" class="ab-single-fertilizer__input" />
                            <span class="ab-single-fertilizer__label-text">Add plant food for bigger, brighter blooms</span>
                        </label>
                    </div>
                    <div class="ab-single-fertilizer__bottom">
                        <a href="${productUrl}" class="ab-single-fertilizer___img">
                            <img src="${imageUrl}" alt="${exactCategory}" />
                        </a>
                        <div class="ab-single-fertilizer___text-content">
                            <h3 class="ab-single-fertilizer__title">${plantFood} · $${productPrice}</h3>
                            <ul class="ab-single-fertilizer__benefit-lists">
                                <li class="ab-single-fertilizer__benefit-item">Recommended for ${exactCategory.toLowerCase()}</li>
                                <li class="ab-single-fertilizer__benefit-item">${bulletPoint2}</li>
                                <li class="ab-single-fertilizer__benefit-item">${bulletPoint3}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `,
        );

        const saved = getChecked();
        q("#ab_fertilizer").checked = saved;
        IS_CHECKED = saved;
    }

    function updateAddToCartButtonLayout() {
        const mainPrice = getMainPrice();
        if (!Number.isFinite(mainPrice)) return; // price not readable yet, leave the CTA as is

        const { plantFood, productPrice } = getFertilizerInfo();
        const quantity = parseInt((q(".product-form .quantity-input__input") || {}).value, 10) || 1;
        const total = (mainPrice * quantity + +productPrice).toFixed(2);
        const exactCategory = getCategoryName();

        qq(".ab-short-info, .ab-sticky-fertilizer").forEach((item) => item.remove());

        if (!IS_CHECKED) {
            qq(CTA_TEXT_SELECTOR).forEach((item) => {
                item.innerText = "Add to Cart";
            });
        } else {
            qq(CTA_TEXT_SELECTOR).forEach((item) => {
                item.innerText = `Add to Cart | $${total}`;
            });

            const controls = q(".product-form[data-has-quantity-selector] .product-form__controls-group");
            if (controls) {
                controls.insertAdjacentHTML(
                    "afterend",
                    `<span class="ab-short-info">Adds both items to your cart. Uncheck the box above to add only your ${exactCategory.toLowerCase()}.</span> `,
                );
            }

            const stickyPrice = q(".sticky-atc-bar__price");
            if (stickyPrice) {
                stickyPrice.insertAdjacentHTML(
                    "beforeend",
                    /* HTML */ `
                        <div class="ab-sticky-fertilizer">
                            <span class="ab-sticky-fertilizer-plus">+</span> <a class="ab-sticky-fertilizer-link" href="#abSingleFertilizer">${plantFood} ($${productPrice})</a>
                        </div>
                    `,
                );
            }
        }
    }

    // Re-read the saved state and repaint (used for bfcache restores)
    function syncFromStorage() {
        const saved = getChecked();
        const checkbox = q("#ab_fertilizer");
        if (checkbox) checkbox.checked = saved;
        IS_CHECKED = saved;
        updateAddToCartButtonLayout();
    }

    // Called after the add-on was successfully added to the cart
    function resetAfterAdd() {
        ADDED_IN_MEMORY = true;
        writeStorage(KEY_ADDED, "1");
        setChecked(false);
        IS_CHECKED = false;
        const checkbox = q("#ab_fertilizer");
        if (checkbox) checkbox.checked = false;
        updateAddToCartButtonLayout();
    }

    function handleFertilizerCheck() {
        q("#ab_fertilizer").addEventListener("change", (e) => {
            IS_CHECKED = e.target.checked;
            setChecked(IS_CHECKED);
            updateAddToCartButtonLayout();
        });
    }

    function handleProductQuantity() {
        const input = q(".product-form .quantity-input__input");
        if (!input) return;
        ["change", "input"].forEach((evt) => input.addEventListener(evt, () => updateAddToCartButtonLayout()));
    }

    function handleProductVariantSwitch() {
        // theme updates the selected variant / price right after the click, so wait a beat
        const refresh = debounce(updateAddToCartButtonLayout, 200);
        q(".dynamic-variant-input-wrap")?.addEventListener("click", refresh);
    }

    function handleAddToCartWithFertilizer() {
        qq(CTA_BUTTON_SELECTOR).forEach((btn) => {
            btn.addEventListener(
                "click",
                async (e) => {
                    if (BYPASS || !IS_CHECKED) return; // let the theme handle it

                    e.preventDefault();
                    e.stopImmediatePropagation();
                    if (IS_BUSY) return; // ignore double clicks while the add-on request is in flight
                    IS_BUSY = true;
                    btn.classList.add("loading");

                    let added = false;
                    try {
                        const { variantId, productId } = getFertilizerInfo();
                        await addToCart(variantId, productId, 1, "product");
                        added = true;
                    } catch (err) {
                        // add-on failed: still add the main product below
                    } finally {
                        if (added) {
                            resetAfterAdd();
                            try {
                                // GOAL ->  Fertilizer Add-ons | Adds fertilizer product | js
                                window._conv_q = window._conv_q || [];
                                window._conv_q.push(["triggerConversion", "1004129715"]);
                            } catch (err) {}
                        }
                        IS_BUSY = false;
                        btn.classList.remove("loading");

                        // second pass: theme adds the main product and refreshes the side cart
                        BYPASS = true;
                        try {
                            btn.click();
                        } finally {
                            BYPASS = false;
                        }
                    }
                },
                true,
            );
        });
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        const sku = q(".product__sku-block.product__block.product__block--medium");
        if (sku) q(ANCHOR_SELECTOR).insertAdjacentElement("beforebegin", sku);
        createLayout();
        updateAddToCartButtonLayout();
        handleFertilizerCheck();
        handleProductQuantity();
        handleProductVariantSwitch();
        handleAddToCartWithFertilizer();

        window.addEventListener("pageshow", (e) => {
            if (!e.persisted) return;
            syncFromStorage();
        });
    }

    function checkForItems() {
        return !!(
            q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) &&
            q('meta[property="og:price:amount"]') &&
            q(ANCHOR_SELECTOR) &&
            q("#AddToCart") &&
            q(".sticky-atc-bar__price")
        );
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
