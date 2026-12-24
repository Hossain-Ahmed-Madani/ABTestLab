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

    function setSessionStorageValue(key, value) {
        sessionStorage.setItem(key, JSON.stringify(value));
    }

    function getSessionStorageValue(key, defaultValue = null) {
        const value = sessionStorage.getItem(key);

        if (value === null) return defaultValue;

        try {
            return JSON.parse(value);
        } catch (error) {
            return value;
        }
    }

    let IS_CHECKED = false;
    let IS_BUSY = false;

    // const storageKey = () => `AB_FERT_CHECKED_${window.location.pathname}`;
    const storageKey = () => `AB_FERT_CHECKED`;

    function getChecked() {
        try {
            return sessionStorage.getItem(storageKey()) === "1";
        } catch (e) {
            return false;
        }
    }
    function setChecked(val) {
        try {
            sessionStorage.setItem(storageKey(), val ? "1" : "0");
        } catch (e) {}
    }

    // Out-of-stock = theme has disabled the main ATC button.
    // Only the real `disabled` state is reliable: on variant switch the theme toggles `disabled`
    // but leaves aria-disabled / aria-label stale from the initially loaded variant.
    // Ignore the temporary disabled state while an add-to-cart request is in flight.
    function isOutOfStock() {
        const btn = q("#AddToCart");
        if (!btn) return true;
        if (IS_BUSY || btn.classList.contains("loading")) return false;
        return btn.disabled;
    }

    function isFertilizerActive() {
        return IS_CHECKED && !isOutOfStock();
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
    
    async function addToCart(variantId, productId, quantity = 1, formType = "product") {
        const body = new URLSearchParams({
            form_type: formType,
            utf8: "✓",
            id: variantId,
            "updates[]": quantity,
            quantity: quantity,
            "properties[_restricted_states]": "AE AK GU HI ND PA PR VI",
            "properties[_singleitemdetails]": " Ships Year-round",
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
        const exactCategory = productCategory !== "all" ? productCategory : q(".breadcrumbs__list > .breadcrumbs__item:nth-child(3) .breadcrumbs__link").textContent.toLowerCase();

        const STORAGE_IS_CHECKED = Boolean(getSessionStorageValue("AB_IS_CHECKED"));
        const STORAGE_IS_ADDED = Boolean(getSessionStorageValue("AB_IS_ADDED"));

        q(".product__price-block.product__block.product__block--medium, .product__controls-group.product__variants-wrapper.product__block.product__block--medium").insertAdjacentHTML(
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

        // q("#ab_fertilizer").checked = STORAGE_IS_CHECKED && !STORAGE_IS_ADDED;
        // IS_CHECKED = STORAGE_IS_CHECKED && !STORAGE_IS_ADDED;

        const saved = getChecked();
        q("#ab_fertilizer").checked = saved;
        IS_CHECKED = saved;
    }

    function updateAddToCartButtonLayout() {
        const targetNode = q("#AddToCart");
        const mainProductPriceText = q(
            "button.selected [data-lion-price-for-product-id],  .product__price-block.product__block.product__block--medium .product__price [data-lion-price-for-product-id]",
        ).textContent;
        const sellingPrice = mainProductPriceText.split(" ")[1] || mainProductPriceText;
        const formattedMainPrice = parseFloat(sellingPrice.replace("$", ""));

        const { plantFood, productPrice, productCategory, productUrl } = getFertilizerInfo();
        const total = (+formattedMainPrice * +q(".product-form .quantity-input__input").value + +productPrice).toFixed(2);
        const exactCategory = productCategory !== "all" ? productCategory : q(".breadcrumbs__list > .breadcrumbs__item:nth-child(3) .breadcrumbs__link").textContent;

        qq(".ab-short-info, .ab-sticky-fertilizer")?.forEach((item) => item.remove());

        const outOfStock = isOutOfStock();
        const block = q("#abSingleFertilizer");
        if (block) block.style.display = outOfStock ? "none" : "";

        const atcTextEls = qq("#AddToCart #addcarttext, .sticky-atc-bar__button button[name='add'] span[data-add-to-cart-text]");

        if (outOfStock) {
            // Leave the theme's own "Sold out" / "Unavailable" text alone; only undo our "Add to Cart | $X" text
            const btn = q("#AddToCart");
            const soldOutText = (btn && btn.dataset.langSoldOut) || "Sold out";
            atcTextEls.forEach((item) => {
                if (item.innerText.includes("|")) item.innerText = soldOutText;
            });
            return;
        }

        if (!isFertilizerActive()) {
            atcTextEls.forEach((item) => {
                item.innerText = (q("#AddToCart") && q("#AddToCart").dataset.langAvailable) || "Add to Cart";
            });
        } else {
            qq("#AddToCart #addcarttext, .sticky-atc-bar__button button[name='add'] span[data-add-to-cart-text]").forEach((item) => {
                item.innerText = `Add to Cart | $${total}`;
            });

            q(".product-form[data-has-quantity-selector] .product-form__controls-group").insertAdjacentHTML(
                "afterend",
                `<span class="ab-short-info">Adds both items to your cart. Uncheck the box above to add only your ${exactCategory.toLowerCase()}.</span> `,
            );

            q(".sticky-atc-bar__price").insertAdjacentHTML(
                "beforeend",
                /* HTML */ `
                    <div class="ab-sticky-fertilizer">
                        <span class="ab-sticky-fertilizer-plus">+</span> <a class="ab-sticky-fertilizer-link" href="#abSingleFertilizer">${plantFood} ($${productPrice})</a>
                    </div>
                `,
            );
        }
    }

    function handleFertilizerCheck() {
        q("#ab_fertilizer").addEventListener("change", (e) => {
            IS_CHECKED = e.target.checked;
            setChecked(IS_CHECKED);
            updateAddToCartButtonLayout();
        });
    }

    function handleProductQuantity() {
        q(".product-form .quantity-input__input").addEventListener("change", (e) => {
            updateAddToCartButtonLayout();
        });
    }

    function handleProductVariantSwitch() {
        q(".dynamic-variant-input-wrap")?.addEventListener("click", (e) => {
            // theme may update stock state asynchronously; the observer below also catches it
            setTimeout(updateAddToCartButtonLayout, 100);
        });
    }

    // Re-sync whenever the theme changes the ATC button's availability (variant switch, etc.)
    function observeStockChanges() {
        const btn = q("#AddToCart");
        if (!btn) return;
        const sync = debounce(() => {
            if (!IS_BUSY) updateAddToCartButtonLayout();
        }, 50);
        new MutationObserver(sync).observe(btn, {
            attributes: true,
            attributeFilter: ["disabled", "class"],
        });
    }

    function handleAddToCartWithFertilizer() {
        const buttonList = qq("#AddToCart, .sticky-atc-bar__button button[name='add']");
        buttonList.forEach((btn) => {
            btn.addEventListener(
                "click",
                async (e) => {
                    if (!isFertilizerActive() || IS_BUSY) return; // second pass / out of stock: let the theme handle it
                    btn.classList.add("loading");
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    IS_BUSY = true;
                    let added = false;

                    try {
                        const { variantId, productId } = getFertilizerInfo();
                        await addToCart(variantId, productId, 1, "product"); // your working function (A/B product)
                        added = true;
                    } catch (err) {
                        //
                    } finally {
                        if (added) {
                            q("#ab_fertilizer").checked = false;
                            q("#ab_fertilizer").dispatchEvent(new Event("change", { bubbles: true }));
                            // conversion trigger here
                            // GOAL ->  Fertilizer Add-ons | Adds fertilizer product | js
                            window._conv_q = window._conv_q || [];
                            window._conv_q.push(["triggerConversion", "1004129715"]);
                        }
                        IS_BUSY = false;
                        btn.click();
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

        createLayout();
        updateAddToCartButtonLayout();
        handleFertilizerCheck();
        handleProductQuantity();
        handleProductVariantSwitch();
        handleAddToCartWithFertilizer();
        observeStockChanges();

        window.addEventListener("pageshow", (e) => {
            if (!e.persisted) return;
            const saved = getChecked();
            q("#ab_fertilizer").checked = saved;
            IS_CHECKED = saved;
            updateAddToCartButtonLayout();
        });
    }

    function checkForItems() {
        return !!(
            q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) &&
            q('meta[property="og:price:amount"]') &&
            q(" .product__price-block.product__block.product__block--medium,   .product__controls-group.product__variants-wrapper.product__block.product__block--medium") &&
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