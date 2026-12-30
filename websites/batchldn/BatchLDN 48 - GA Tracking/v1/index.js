console.log("=========== BatchLDN 48 - GA Tracking | Custom Working Tree =================");

// ============================================================
// Publish Shopify Custom Event: select_size
// Triggered by observing changes to the hidden variant id input
// inside the installment form (#product-form-installment-*)
// ============================================================

(function () {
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

    function getProductData() {
        const script = document.querySelector("script[data-product-json]");
        if (!script) return null;
        try {
            return JSON.parse(script.textContent);
        } catch (e) {
            return null;
        }
    }

    function getCurrencyCode() {
        return (window.Shopify && Shopify.currency && Shopify.currency.active) || (window.ShopifyAnalytics && ShopifyAnalytics.meta && ShopifyAnalytics.meta.currency) || "GBP";
    }

    function findVariantById(product, variantId) {
        if (!product || !product.variants || !variantId) return null;
        return (
            product.variants.find(function (variant) {
                return String(variant.id) === String(variantId);
            }) || null
        );
    }

    function publishSelectSizeEvent(product, variant) {
        if (!product || !variant) return;

        const data = {
            url: window.location.href,
            currency: getCurrencyCode(),
            value: variant.price / 100,
            items: [
                {
                    item_id: String(variant.id),
                    item_sku: variant.sku ? String(variant.sku) : "",
                    item_name: product.title,
                    item_brand: product.vendor,
                    item_category: product.type,
                    item_variant: variant.title,
                    price: variant.price / 100,
                    quantity: 1,
                },
            ],
        };

        Shopify.analytics.publish("select_size", data);
    }

    function watchVariantIdInput(product, inputEl) {
        if (!inputEl || inputEl.dataset.selectSizeWatched === "true") return;
        inputEl.dataset.selectSizeWatched = "true";

        let lastValue = inputEl.value;

        const debouncedPublishSelectSizeEvent = debounce(publishSelectSizeEvent, 100);

        const handleChange = function () {
            const currentValue = inputEl.value;
            if (currentValue === lastValue) return;
            lastValue = currentValue;

            const variant = findVariantById(product, currentValue);
            debouncedPublishSelectSizeEvent(product, variant);
        };

        // Catch native events (change/input) in case the value is set via a real form control
        inputEl.addEventListener("change", handleChange);
        inputEl.addEventListener("input", handleChange);

        // Catch attribute-based updates (setAttribute('value', ...))
        const attributeObserver = new MutationObserver(handleChange);
        attributeObserver.observe(inputEl, { attributes: true, attributeFilter: ["value"] });

        // Catch programmatic property updates (input.value = '...'), which do NOT
        // trigger attribute mutations or native events — override the value setter.
        const proto = Object.getPrototypeOf(inputEl);
        const nativeDescriptor = Object.getOwnPropertyDescriptor(proto, "value");
        if (nativeDescriptor && nativeDescriptor.configurable) {
            Object.defineProperty(inputEl, "value", {
                get: function () {
                    return nativeDescriptor.get.call(this);
                },
                set: function (val) {
                    nativeDescriptor.set.call(this, val);
                    handleChange();
                },
                configurable: true,
            });
        }
    }

    function initSelectSizeTracking() {
        const product = getProductData();
        if (!product) return;

        const formSelector = 'form[action="/cart/add"][data-product-form-installment]';
        const inputSelector = 'form[action="/cart/add"][data-product-form-installment] input[name="id"]';

        // Attach to any matching input already present
        document.querySelectorAll(inputSelector).forEach(function (input) {
            watchVariantIdInput(product, input);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSelectSizeTracking);
    } else {
        initSelectSizeTracking();
    }
})();

// ============================================================
// Shopify Standard Event: null
// Publish Shopify Custom Event: login
// GA4 Event: login
// ============================================================

(function () {
    const currentCustomerId = window.gaLoginCustomerId;

    if (!currentCustomerId) {
        // Logged out / not logged in — clear all tracking state
        // so the next login (same or different account) fires fresh
        sessionStorage.removeItem("ga_login_sent");
        localStorage.removeItem("ga_login_customer_id");
        return;
    }

    const storedCustomerId = localStorage.getItem("ga_login_customer_id");
    const loginSent = sessionStorage.getItem("ga_login_sent");

    // Already published during this session
    if (loginSent === "1") return;

    // Customer was already tracked in a previous session (and hasn't logged out since)
    if (storedCustomerId === currentCustomerId) {
        sessionStorage.setItem("ga_login_sent", "1");
        return;
    }

    // Publish the Shopify custom login event
    const data = {
        customerId: currentCustomerId,
    };

    Shopify.analytics.publish("login", data);
    sessionStorage.setItem("ga_login_sent", "1");
    localStorage.setItem("ga_login_customer_id", currentCustomerId);
})();

// ======================================================================

/* 
TODO
    fitting_booked 
    - Confirmed fitting booking. If bookings run through Appointedd on another domain, set up cross-domain tracking or fire the event on confirmation. 

    email_signup 
    - Klaviyo sign-up form submissions (footer, pop-up, checkout opt-in) 

*/

// ============================================================
// Shopify Standard Event: input_changed
// GA4 Event: null
// Objective : to check input input checkout for email signup
// ============================================================

analytics.subscribe("input_changed", async (event) => {
    if (event.data?.element?.id !== "contact_marketing_opt_in") return;
    await browser.localStorage.setItem("bl_optin_touched", "1");
});


// ============================================================
// Shopify Standard Event: checkout_completed
// GA4 Event: select_promotion + email_signup
// ============================================================

// email_signup
async function pushEmailSignUp(checkout) {
    const touched = await browser.localStorage.getItem("bl_optin_touched");
    await browser.localStorage.removeItem("bl_optin_touched");
    if (!touched) return;
    if (checkout?.buyerAcceptsEmailMarketing !== true) return;

    window.dataLayer.push({
        event: "email_signup",
        url : "https://batchldn.com/checkouts"
    });

}

// select_promotion
function pushSelectPromotion(checkout) {

    if (checkout.discountApplications.length === 0) return;

    const discount = checkout.discountApplications[0];

    const items = checkout?.lineItems?.map((item) => {
        return {
            item_id: item.variant.product.id,
            item_name: item.variant.product.title,
            price: item.variant.price.amount,
            quantity: item.quantity,
        };
    });

    dataLayer.push({ ecommerce: null });
    dataLayer.push({
        event: "select_promotion",
        ecommerce: {
            currency: checkout.currencyCode,
            creative_name: discount.title,
            creative_slot: discount.targetType,
            promotion_id: discount.title,
            promotion_name: discount.title,
            items: items,
        },
    });
}


// checkout_completed -> select_promotion + email_signup
analytics.subscribe("checkout_completed", (event) => {
    const checkout = event.data.checkout;
    pushEmailSignUp(checkout);
    pushSelectPromotion(checkout);
});


// ============================================================
// Shopify Standard Event: null
// Shopify Custom Event: fitting_booked
// GA4 Event: fitting_booked
// ============================================================

analytics.subscribe("fitting_booked", (event) => {
    window.dataLayer.push({
        event: "fitting_booked",
    });
});


// ============================================================
// Shopify Standard Event: null
// Shopify Custom Event: email_signup
// GA4 Event: email_signup
// ============================================================

analytics.subscribe("email_signup", (event) => {
    window.dataLayer.push({
        event: "email_signup",
    });
});



/* 
    Push the custom-pixel.js  -> add consoles  for select_promotion + email_signup
    Provide shopify dev the booking-and-signup-event.js

*/

const emailSingUpEventData = {
    "name": "email_signup",
    "customData": {
        "formId": "Footer",
        "url": "https://batchldn.com/products/mens-petrol-cotton-suit"
    },
    "type": "custom",
    "timestamp": "2026-12-30T10:58:14.752Z",
    "context": {
        "document": {
            "location": {
                "href": "https://batchldn.com/products/mens-petrol-cotton-suit",
                "hash": "",
                "host": "batchldn.com",
                "hostname": "batchldn.com",
                "origin": "https://batchldn.com",
                "pathname": "/products/mens-petrol-cotton-suit",
                "port": "",
                "protocol": "https:",
                "search": ""
            },
            "referrer": "https://batchldn.com/",
            "characterSet": "UTF-8",
            "title": "Petrol Cotton Suit, Made-to-Order | Batch London"
        },
        "navigator": {
            "language": "en-US",
            "cookieEnabled": true,
            "languages": [
                "en-US",
                "en"
            ],
            "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
        },
        "window": {
            "innerHeight": 1262,
            "innerWidth": 1138,
            "outerHeight": 1447,
            "outerWidth": 1734,
            "pageXOffset": 0,
            "pageYOffset": 8611,
            "location": {
                "href": "https://batchldn.com/products/mens-petrol-cotton-suit",
                "hash": "",
                "host": "batchldn.com",
                "hostname": "batchldn.com",
                "origin": "https://batchldn.com",
                "pathname": "/products/mens-petrol-cotton-suit",
                "port": "",
                "protocol": "https:",
                "search": ""
            },
            "origin": "https://batchldn.com",
            "screen": {
                "height": 1440,
                "width": 3440
            },
            "screenX": 1913,
            "screenY": 0,
            "scrollX": 0,
            "scrollY": 8611
        }
    },
    "id": "c8376db5-adbc-4bf0-bf98-a6894682bb73",
    "seq": 1,
    "clientId": "a32f8620-56ec-4d18-8e51-b5b5db0dea6d"
}

const fittingBookedEventData = {
    "name": "fitting_booked",
    "customData": {
        "url": "https://batchldn.com/products/mens-petrol-cotton-suit"
    },
    "type": "custom",
    "timestamp": "2026-12-30T10:46:47.739Z",
    "context": {
        "document": {
            "location": {
                "href": "https://batchldn.com/products/mens-petrol-cotton-suit",
                "hash": "",
                "host": "batchldn.com",
                "hostname": "batchldn.com",
                "origin": "https://batchldn.com",
                "pathname": "/products/mens-petrol-cotton-suit",
                "port": "",
                "protocol": "https:",
                "search": ""
            },
            "referrer": "https://batchldn.com/",
            "characterSet": "UTF-8",
            "title": "Petrol Cotton Suit, Made-to-Order | Batch London"
        },
        "navigator": {
            "language": "en-US",
            "cookieEnabled": true,
            "languages": [
                "en-US",
                "en"
            ],
            "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
        },
        "window": {
            "innerHeight": 1255,
            "innerWidth": 1138,
            "outerHeight": 1440,
            "outerWidth": 1734,
            "pageXOffset": 0,
            "pageYOffset": 0,
            "location": {
                "href": "https://batchldn.com/products/mens-petrol-cotton-suit",
                "hash": "",
                "host": "batchldn.com",
                "hostname": "batchldn.com",
                "origin": "https://batchldn.com",
                "pathname": "/products/mens-petrol-cotton-suit",
                "port": "",
                "protocol": "https:",
                "search": ""
            },
            "origin": "https://batchldn.com",
            "screen": {
                "height": 1440,
                "width": 3440
            },
            "screenX": 1920,
            "screenY": 0,
            "scrollX": 0,
            "scrollY": 0
        }
    },
    "id": "285aa8fb-8c33-4539-bb8e-0217ed8807ab",
    "seq": 1,
    "clientId": "a32f8620-56ec-4d18-8e51-b5b5db0dea6d"
}