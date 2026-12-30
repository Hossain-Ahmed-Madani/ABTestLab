// ============================================================
// Shopify Standard Event: null
// Publish Shopify Custom Event: fitting_booked, email_signup
// GA4 Event: fitting_booked, email_signup
// ============================================================

// <script>

(function () {
    if (window.__batchEventsRegistered) return;
    window.__batchEventsRegistered = true;

    function publish(name, data) {
        if (window.Shopify && Shopify.analytics && typeof Shopify.analytics.publish === "function") {
            Shopify.analytics.publish(name, data || {});
        }
    }
    var cleanUrl = window.location.origin + window.location.pathname;

    // email_signup
    var lastSignup = 0;
    function signup(formId) {
        var now = Date.now();
        if (now - lastSignup < 3000) return;
        lastSignup = now;
        publish("email_signup", { formId: formId || "unknown", url: cleanUrl });
    }

    document.addEventListener("bl:email-capture:subscribed", function (e) {
        var d = e.detail;
        signup(typeof d === "string" ? d : d && (d.source || d.location || d.formId));
    });

    window.addEventListener("klaviyoForms", function (e) {
        if (e.detail && e.detail.type === "submit") signup("klaviyo_" + e.detail.formId);
    });

    // fitting_booked
    var appointeddRegistered = false;
    function initAppointedd() {
        if (appointeddRegistered) return;
        appointeddRegistered = true;
        window.Appointedd.popovers.on("BOOKING_CREATED", function () {
            publish("fitting_booked", { url: cleanUrl });
        });
    }
    if (window.Appointedd) {
        initAppointedd();
    } else {
        window.addEventListener("appointedd-booking-tools-sdk-v1", function (event) {
            if (event.detail && event.detail.type === "sdk.ready") {
                initAppointedd();
            }
        });
    }
})();

// </script>
