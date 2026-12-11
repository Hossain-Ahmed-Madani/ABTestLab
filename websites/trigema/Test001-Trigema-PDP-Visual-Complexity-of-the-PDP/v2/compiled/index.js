(async () => {
    const TEST_CONFIG = {
        client: "Netzproduzenten",
        project: "Trigema",
        site_url: "https://www.trigema.de",
        test_name: "Test001 [Trigema] - PDP - Visual Complexity of the PDP",
        page_initials: "AB-TEST001-ITERATION",
        test_variation: 1,
        test_version: 0.0002,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const ICONS = {
        ruler: `<svg class="ab-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.56 2.44a1.5 1.5 0 0 1 2.12 0l.88.88a1.5 1.5 0 0 1 0 2.12L5.44 15.56a1.5 1.5 0 0 1-2.12 0l-.88-.88a1.5 1.5 0 0 1 0-2.12L12.56 2.44Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 4.5 12 6M8.25 6.75 9.75 8.25M6 9l1.5 1.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
        bag: `<svg class="ab-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 1.66669L2.5 5.00002V16.6667C2.5 17.1087 2.67559 17.5326 2.98816 17.8452C3.30072 18.1578 3.72464 18.3334 4.16667 18.3334H15.8333C16.2754 18.3334 16.6993 18.1578 17.0118 17.8452C17.3244 17.5326 17.5 17.1087 17.5 16.6667V5.00002L15 1.66669H5Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="white"/><path d="M2.5 5H17.5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="white"/><path d="M13.3337 8.33331C13.3337 9.21737 12.9825 10.0652 12.3573 10.6903C11.7322 11.3155 10.8844 11.6666 10.0003 11.6666C9.11627 11.6666 8.26842 11.3155 7.6433 10.6903C7.01818 10.0652 6.66699 9.21737 6.66699 8.33331" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="white"/></svg>`,
        pen: `<svg class="ab-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 15H15.75" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="#1B509F"/><path d="M12.375 2.62499C12.6734 2.32662 13.078 2.159 13.5 2.159C13.7089 2.159 13.9158 2.20015 14.1088 2.2801C14.3019 2.36006 14.4773 2.47725 14.625 2.62499C14.7727 2.77272 14.8899 2.94811 14.9699 3.14114C15.0498 3.33417 15.091 3.54105 15.091 3.74999C15.091 3.95892 15.0498 4.1658 14.9699 4.35883C14.8899 4.55186 14.7727 4.72725 14.625 4.87499L5.25 14.25L2.25 15L3 12L12.375 2.62499Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="#1B509F"/></svg>`,
        truck: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6.5h11v10H3v-10ZM14 9.5h4.2l2.8 3.2V16.5h-7v-7Z" stroke="#262228" stroke-width="1.5" stroke-linejoin="round"/><circle cx="7.25" cy="17.25" r="1.75" fill="#fff" stroke="#262228" stroke-width="1.5"/><circle cx="17.25" cy="17.25" r="1.75" fill="#fff" stroke="#262228" stroke-width="1.5"/></svg>`,
        retoure: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 10.5A7.5 7.5 0 0 1 18.2 7M19.5 13.5A7.5 7.5 0 0 1 5.8 17" stroke="#262228" stroke-width="1.5" stroke-linecap="round"/><path d="M15.5 7.25h3.25V4M8.5 16.75H5.25V20" stroke="#262228" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        pin: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 20.5s6-5.2 6-10.2a6 6 0 1 0-12 0c0 5 6 10.2 6 10.2Z" stroke="#262228" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10.25" r="2.25" stroke="#262228" stroke-width="1.5"/></svg>`,
        shield: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3.5 5.25 6.25v5.5c0 4.35 2.9 7.85 6.75 8.75 3.85-.9 6.75-4.4 6.75-8.75v-5.5L12 3.5Z" stroke="#262228" stroke-width="1.5" stroke-linejoin="round"/><path d="m9.25 12 2 2 3.75-3.75" stroke="#262228" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        plus: `<svg class="ab-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.25v9.5M3.25 8h9.5" stroke="#7D7A7E" stroke-width="1.5" stroke-linecap="round"/></svg>`,
        chevronRight: `<svg class="ab-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m6.75 4.5 4.5 4.5-4.5 4.5" stroke="#262228" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        heart: `<svg class="product-name__wishlist-icon" width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.2165 12.7167C20.8306 11.135 22.4665 9.23915 22.4665 6.75832C22.4665 5.17807 21.8387 3.66255 20.7213 2.54514C19.6039 1.42774 18.0884 0.799988 16.5081 0.799988C14.6015 0.799988 13.2581 1.34165 11.6331 2.96665C10.0081 1.34165 8.6648 0.799988 6.75814 0.799988C5.17789 0.799988 3.66236 1.42774 2.54496 2.54514C1.42756 3.66255 0.799805 5.17807 0.799805 6.75832C0.799805 9.24999 2.4248 11.1458 4.0498 12.7167L11.6331 20.3L19.2165 12.7167Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="#262228"/></svg>`,
        deliveryTruck: `<svg class="ab-t007-delivery__icon" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_306_3)"><path d="M14.6665 2.75H0.916504V14.6667H14.6665V2.75Z" stroke="#1B509F" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.6665 7.33325H18.3332L21.0832 10.0833V14.6666H14.6665V7.33325Z" stroke="#1B509F" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.04167 19.2501C6.30732 19.2501 7.33333 18.2241 7.33333 16.9584C7.33333 15.6928 6.30732 14.6667 5.04167 14.6667C3.77601 14.6667 2.75 15.6928 2.75 16.9584C2.75 18.2241 3.77601 19.2501 5.04167 19.2501Z" stroke="#1B509F" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9582 19.2501C18.2238 19.2501 19.2498 18.2241 19.2498 16.9584C19.2498 15.6928 18.2238 14.6667 16.9582 14.6667C15.6925 14.6667 14.6665 15.6928 14.6665 16.9584C14.6665 18.2241 15.6925 19.2501 16.9582 19.2501Z" stroke="#1B509F" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_306_3"><rect width="22" height="22" fill="white"/></clipPath></defs></svg>`,
    };

    const DELIVERY_CONFIG = {
        minDays: 2,
        maxDays: 4,
        timeZone: "Europe/Berlin",
        weekdays: ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."],
        notAvailable: /nicht|not/i,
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
                    return reject(new Error(`Timeout of ${timeout}ms reached while waiting for condition`));
                }

                if (typeof predicate === "function" && predicate()) {
                    clearInterval(interval);
                    return resolve(true);
                }
            }, frequency);
        });
    }

    function q(s, o) {
        return o ? o.querySelector(s) : document.querySelector(s);
    }

    function qq(s, o) {
        return o ? [...o.querySelectorAll(s)] : [...document.querySelectorAll(s)];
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

    function calculateAverageRating() {
        const ratingItems = qq(".product-detail-buy-box .rating-bars-item");

        if (ratingItems.length === 0) return null;

        let totalRating = 0;
        let totalReviews = 0;

        ratingItems.forEach((item) => {
            const rating = Number(
                item.querySelector(".rating-bars-star-number")?.dataset.commentFilter
            );

            const reviews = Number(
                item.querySelector("strong")?.textContent.trim()
            );

            if (!Number.isNaN(rating) && !Number.isNaN(reviews)) {
                totalRating += rating * reviews;
                totalReviews += reviews;
            }
        });

        const averageRating = totalReviews ? totalRating / totalReviews : 0;

        return Number.isInteger(averageRating)
            ? averageRating
            : averageRating.toFixed(1);
    }

    function scrollToReviewsSection() {
        const reviewsSection =
            q("main section:has(.rating-overview)") ||
            qq("main h2")
                .find((h) => /Kundenrezensionen|Bewertungen/i.test(h.textContent))
                ?.closest("section") ||
            q(".rating-overview")?.closest("section, .section, .container");

        if (!reviewsSection) return;
        const top = reviewsSection.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }

    function updateProductHeader(buyBox) {
        const productName = q(".product-name", buyBox);
        if (!productName) return "";

        const titleEl = q("h1.product-name__name", productName);
        const topGroup = q(".product-name__group--justify-between", productName);
        const heartForm = q("form.heart", productName);

        let articleNumber = "";
        if (topGroup) {
            const skuEl = q("p", topGroup);
            if (skuEl) {
                const match = skuEl.textContent.match(/Art\.\s*Nr\.:\s*(.+)/i);
                articleNumber = match ? match[1].trim() : skuEl.textContent.trim();
                skuEl.classList.add("ab-hidden-sku");
            }
        }

        if (heartForm) {
            const heartDefault = q(".heart-default", heartForm);
            if (heartDefault) {
                heartDefault.innerHTML = ICONS.heart;
            }
        }

        if (titleEl && !q(".ab-title-row", productName)) {
            const titleRow = document.createElement("div");
            titleRow.className = "ab-title-row";
            titleEl.parentNode.insertBefore(titleRow, titleEl);
            titleRow.appendChild(titleEl);
            if (heartForm) {
                titleRow.appendChild(heartForm);
            }
        }

        const applyReviewFormatting = () => {
            const reviewSection = q(".product-name__group.product-name__group--items-center", productName);
            if (!reviewSection) return;

            qq("p.p--small--medium", reviewSection)?.forEach((item) => {
                const txt = item.textContent.trim();

                if (item.classList.contains("ab-review-value") || (+txt >= 0 && +txt <= 5)) {
                    if (!item.dataset.abRawRating) {
                        item.dataset.abRawRating = txt;
                    }
                    item.classList.add("ab-review-value");
                    const newTxt = item.dataset.abRawRating.replace(/\./g, ",");
                    const averageRating = calculateAverageRating();
                    const formattedRating = averageRating ? String(averageRating).replace(/\./g, ",") : newTxt;
                    item.innerText = formattedRating + " / 5";
                }

                if (!item.classList.contains("ab-review-total") && txt.includes("Bewertungen")) {
                    item.classList.add("ab-review-total");
                    item.innerText = txt;
                    if (item.dataset.abReviewBound !== "true") {
                        item.dataset.abReviewBound = "true";
                        item.setAttribute("role", "button");
                        item.setAttribute("tabindex", "0");
                        item.addEventListener("click", scrollToReviewsSection);
                        item.addEventListener("keydown", (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                scrollToReviewsSection();
                            }
                        });
                    }
                }
            });
        };

        applyReviewFormatting();
        if (!q(".product-detail-buy-box .rating-bars-item")) {
            waitForElementAsync(() => !!q(".product-detail-buy-box .rating-bars-item"), 5000)
                .then(applyReviewFormatting)
                .catch(() => {});
        }

        return articleNumber;
    }

    function updatePriceBlock(buyBox) {
        const priceEl = q("[data-product-price]", buyBox);
        const priceRow = priceEl?.closest(".product-detail-attribute-row");
        if (!priceRow) return;

        priceRow.classList.add("ab-price-row");
        const taxNote = q(".tax-include", priceRow);
        if (taxNote) {
            taxNote.textContent = "inkl. MwSt., zzgl. Versand · versandkostenfrei ab 150\u00a0€";
        }

        if (!priceRow.nextElementSibling?.classList.contains("ab-divider")) {
            const divider = document.createElement("div");
            divider.className = "ab-divider";
            priceRow.insertAdjacentElement("afterend", divider);
        }
    }

    function syncColorSwatchesState(selector, isDesktop) {
        const swatches = qq("a.product-color", selector);
        const existingBtn = q(".ab-more-colors-btn", selector);

        if (!isDesktop) {
            swatches.forEach((swatch) => swatch.classList.remove("ab-color-collapsed"));
            selector.classList.remove("ab-colors-expanded");
            existingBtn?.remove();
            return;
        }

        const MAX_VISIBLE = 9;
        if (swatches.length <= MAX_VISIBLE || existingBtn) return;

        const activeIndex = swatches.findIndex((el) => el.classList.contains("product-color--active"));
        const visibleLimit = activeIndex >= MAX_VISIBLE ? MAX_VISIBLE - 1 : MAX_VISIBLE;
        let hiddenCount = 0;

        swatches.forEach((swatch, idx) => {
            const isActive = idx === activeIndex;
            if (idx >= visibleLimit && !isActive) {
                swatch.classList.add("ab-color-collapsed");
                hiddenCount += 1;
            }
        });

        if (hiddenCount > 0) {
            const moreBtn = document.createElement("button");
            moreBtn.type = "button";
            moreBtn.className = "ab-more-colors-btn";
            moreBtn.textContent = `+${hiddenCount} Farben`;
            moreBtn.addEventListener("click", () => {
                const isExpanded = selector.classList.toggle("ab-colors-expanded");
                moreBtn.textContent = isExpanded ? "Weniger Farben" : `+${hiddenCount} Farben`;
            });
            selector.appendChild(moreBtn);
        }
    }

    function updateColorSwatches(buyBox) {
        const colorInfo = q(".product-variant__info--color", buyBox);
        if (colorInfo) {
            const label = q(".product-variant__label", colorInfo);
            const colorName = q(".product-variant__color-name", colorInfo);
            if (label && !label.textContent.trim().endsWith(":")) {
                label.textContent = `${label.textContent.trim()}:`;
            }
            if (colorName) {
                const cleaned = colorName.textContent.replace(/\s*-\s*\d+\s*$/, "").trim();
                if (cleaned) {
                    colorName.textContent = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
                }
            }
        }

        const selector = q(".product-variant__selector--color", buyBox);
        if (!selector || selector.dataset.abEnhanced === "true") return;
        selector.dataset.abEnhanced = "true";

        const desktopMq = window.matchMedia("(min-width: 760px)");
        syncColorSwatchesState(selector, desktopMq.matches);
        desktopMq.addEventListener("change", (event) => {
            syncColorSwatchesState(selector, event.matches);
        });
    }

    function updateSizeSelector(buyBox) {
        const sizeInfo = q(".product-variant__info--size", buyBox);
        const sizeSelector = q(".product-variant__selector--size", buyBox);
        if (!sizeInfo || !sizeSelector) return;

        const label = q(".product-variant__label", sizeInfo);
        const activeSizeEl = q(".product-size--active", sizeSelector);
        const activeSizeText = activeSizeEl ? activeSizeEl.textContent.trim() : "";

        if (label && !q(".ab-size-label-wrap", sizeInfo)) {
            const wrap = document.createElement("div");
            wrap.className = "ab-size-label-wrap";
            label.textContent = `${label.textContent.replace(/:$/, "").trim()}:`;
            const valSpan = document.createElement("span");
            valSpan.className = "ab-size-selected-value";
            valSpan.textContent = activeSizeText;

            label.parentNode.insertBefore(wrap, label);
            wrap.appendChild(label);
            wrap.appendChild(valSpan);
        }

        const sizeChartLink = q(".product-variant__size-chart", sizeInfo);
        if (sizeChartLink && !q(".ab-icon", sizeChartLink)) {
            sizeChartLink.innerHTML = `${ICONS.ruler}<span class="ab-size-chart-desktop">Größentabelle &amp; Größenberater</span><span class="ab-size-chart-mobile">Größenberater</span>`;
        }
    }

    function getDeliveryToday() {
        try {
            return new Date(new Date().toLocaleString("en-US", { timeZone: DELIVERY_CONFIG.timeZone }));
        } catch (e) {
            return new Date();
        }
    }

    function addBusinessDays(start, days) {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        let added = 0;

        while (added < days) {
            date.setDate(date.getDate() + 1);
            const day = date.getDay();
            if (day !== 0 && day !== 6) added++;
        }

        return date;
    }

    function formatDeliveryDate(date) {
        const dd = String(date.getDate()).padStart(2, "0");
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        return `${DELIVERY_CONFIG.weekdays[date.getDay()]}, ${dd}.${mm}.`;
    }

    function getDeliveryText() {
        const today = getDeliveryToday();
        const from = addBusinessDays(today, DELIVERY_CONFIG.minDays);
        const to = addBusinessDays(today, DELIVERY_CONFIG.maxDays);
        return `${formatDeliveryDate(from)} – ${formatDeliveryDate(to)}`;
    }

    function isAvailableNow(buyBox) {
        const icon = q(".delivery-times .available-icon", buyBox);
        if (!icon) return false;
        const label = q(".delivery-times", buyBox);
        return !DELIVERY_CONFIG.notAvailable.test(label ? label.textContent : "");
    }

    function renderDeliveryNote(buyBox) {
        const purchaseArea = q(".ab-purchase-area", buyBox);
        const primaryAnchor =
            q('form[data-form-action="addToCart"]', purchaseArea || buyBox) ||
            q(".ab-personalize-cta", purchaseArea || buyBox);
        const existing = q(".ab-t007-delivery", buyBox);

        if (!purchaseArea || !primaryAnchor || !isAvailableNow(buyBox)) {
            existing?.remove();
            return;
        }

        const text = `Lieferung: <strong>${getDeliveryText()}</strong>`;

        if (existing && existing.previousElementSibling === primaryAnchor) {
            const textEl = q(".ab-t007-delivery__text", existing);
            if (textEl && textEl.innerHTML !== text) {
                textEl.innerHTML = text;
            }
            return;
        }

        existing?.remove();
        primaryAnchor.insertAdjacentHTML(
            "afterend",
            `<div class="ab-t007-delivery">${ICONS.deliveryTruck}<span class="ab-t007-delivery__text">${text}</span></div>`
        );
    }

    function updatePurchaseArea(buyBox) {
        const addToCartForm = q('form[data-form-action="addToCart"]', buyBox);
        const addToCartBtn = q(".btn-add-to-cart", addToCartForm);
        if (addToCartBtn && !q(".ab-icon", addToCartBtn)) {
            addToCartBtn.insertAdjacentHTML("afterbegin", ICONS.bag);
        }

        const deliveryTimes = q(".delivery-times", buyBox);
        const customBtn = q(".btn-product-customization", buyBox);
        const purchaseRow =
            addToCartForm?.closest(".product-detail-attribute-row") ||
            customBtn?.closest(".product-detail-attribute-row") ||
            deliveryTimes?.closest(".product-detail-attribute-row");
        if (!purchaseRow) return;

        let purchaseArea = q(".ab-purchase-area", purchaseRow);
        if (!purchaseArea) {
            purchaseArea = document.createElement("div");
            purchaseArea.className = "ab-purchase-area";
            purchaseRow.appendChild(purchaseArea);
        }

        if (addToCartForm) {
            purchaseArea.appendChild(addToCartForm);
        } else if (customBtn) {
            customBtn.classList.add("ab-personalize-cta");
            const labelText = customBtn.textContent.trim() || "Jetzt Personalisieren";
            customBtn.innerHTML = `${ICONS.pen}<span>${labelText}</span>`;
            purchaseArea.appendChild(customBtn);
        }

        if (deliveryTimes) {
            deliveryTimes.classList.add("ab-availability");
            const contentEl = q(".content", deliveryTimes);
            if (contentEl && /sofort\s+verfügbar/i.test(contentEl.textContent)) {
                contentEl.textContent = "Sofort lieferbar";
            }
            purchaseArea.appendChild(deliveryTimes);
        }

        renderDeliveryNote(buyBox);

        if (addToCartForm && customBtn) {
            customBtn.classList.add("ab-personalize-link");
            customBtn.innerHTML = `${ICONS.pen}<span>Mit Namen oder Motiv personalisieren</span>`;
            purchaseArea.appendChild(customBtn);
        }

        if (buyBox.dataset.abDeliveryObserved !== "true") {
            buyBox.dataset.abDeliveryObserved = "true";
            let scheduled = false;
            const observer = new MutationObserver(() => {
                if (scheduled) return;
                scheduled = true;
                requestAnimationFrame(() => {
                    scheduled = false;
                    observer.disconnect();
                    renderDeliveryNote(buyBox);
                    observer.observe(buyBox, { childList: true, subtree: true });
                });
            });
            observer.observe(buyBox, { childList: true, subtree: true });
        }
    }

    function insertTrustBox(buyBox) {
        const oldCommitment = q(".product-detail-shipping-commitment", buyBox);
        if (oldCommitment) {
            oldCommitment.closest(".product-detail-attribute-row")?.classList.add("ab-hidden-commitment");
        }

        if (q(".ab-trust-box", buyBox)) return;

        const trustBox = document.createElement("div");
        trustBox.className = "ab-trust-box";
        trustBox.innerHTML = `
            <div class="ab-trust-item">
                ${ICONS.truck}
                <div class="ab-trust-text">
                    <p class="ab-trust-title">Versandkostenfrei ab 150&nbsp;€</p>
                    <p class="ab-trust-sub">Versand mit DHL &amp; DPD</p>
                </div>
            </div>
            <div class="ab-trust-item">
                ${ICONS.retoure}
                <div class="ab-trust-text">
                    <p class="ab-trust-title">14 Tage Rückgaberecht</p>
                    <p class="ab-trust-sub">Ab Erhalt deines Pakets</p>
                </div>
            </div>
            <div class="ab-trust-item">
                ${ICONS.pin}
                <div class="ab-trust-text">
                    <p class="ab-trust-title">100 % Made in Burladingen</p>
                    <p class="ab-trust-sub">Familienunternehmen seit 1919</p>
                </div>
            </div>
            <div class="ab-trust-item">
                ${ICONS.shield}
                <div class="ab-trust-text">
                    <p class="ab-trust-title">Sicher einkaufen</p>
                    <p class="ab-trust-sub">Geprüft mit eKomi-Gold-Siegel</p>
                </div>
            </div>
        `;

        buyBox.appendChild(trustBox);
    }

    function relocateAndRebuildBundle(buyBox) {
        const setcardWrapper = q(".setcard-wrapper", buyBox);
        if (!setcardWrapper || q(".ab-bundle-card", buyBox)) return;

        setcardWrapper.classList.add("ab-hidden-setcard");
        const setcardTrigger = q('.setcard[data-offcanvas-anchor="set"]', setcardWrapper);
        const setcardImages = qq(".setcard-image img", setcardWrapper);

        const offcanvas = q('[data-offcanvas="set"]');
        const offcanvasCards = offcanvas ? qq(".product-card", offcanvas) : [];

        const firstTitle =
            setcardImages[0]?.getAttribute("alt")?.trim() ||
            q(".product-name__name, .product-card-title", offcanvasCards[0])?.textContent.trim() ||
            q("h1.product-name__name", buyBox)?.textContent.trim() ||
            "Dieser Artikel";
        const secondTitle =
            setcardImages[1]?.getAttribute("alt")?.trim() ||
            q(".product-name__name, .product-card-title", offcanvasCards[1])?.textContent.trim() ||
            "Passend zu deinem Artikel";

        const firstImgSrc = setcardImages[0]?.getAttribute("src") || setcardImages[0]?.getAttribute("data-src") || "";
        const secondImgSrc = setcardImages[1]?.getAttribute("src") || setcardImages[1]?.getAttribute("data-src") || "";

        const bundleCard = document.createElement("div");
        bundleCard.className = "ab-bundle-card";
        bundleCard.innerHTML = `
            <p class="ab-bundle-heading">Jetzt zusammen kaufen</p>
            <p class="ab-bundle-sub">Größe und Farbe wählst du im nächsten Schritt.</p>
            <div class="ab-bundle-items">
                <div class="ab-bundle-item">
                    ${firstImgSrc ? `<img class="ab-bundle-thumb" src="${firstImgSrc}" alt="${firstTitle}">` : ""}
                    <div class="ab-bundle-meta">
                        <p class="ab-bundle-name">${firstTitle}</p>
                        <p class="ab-bundle-role">Dieser Artikel</p>
                    </div>
                </div>
                <div class="ab-bundle-plus">${ICONS.plus}</div>
                <div class="ab-bundle-item">
                    ${secondImgSrc ? `<img class="ab-bundle-thumb" src="${secondImgSrc}" alt="${secondTitle}">` : ""}
                    <div class="ab-bundle-meta">
                        <p class="ab-bundle-name">${secondTitle}</p>
                        <p class="ab-bundle-role">Passend zu deinem Artikel</p>
                    </div>
                </div>
            </div>
            <div class="ab-divider"></div>
            <button type="button" class="ab-bundle-cta">
                <span>Beide Artikel auswählen</span>
                ${ICONS.chevronRight}
            </button>
        `;

        const openBundleDrawer = () => {
            setcardTrigger?.click();
        };

        const ctaBtn = q(".ab-bundle-cta", bundleCard);
        ctaBtn?.addEventListener("click", openBundleDrawer);

        qq(
            ".ab-bundle-item .ab-bundle-thumb, .ab-bundle-item .ab-bundle-name, .ab-bundle-item .ab-bundle-role",
            bundleCard,
        ).forEach((el) => {
            el.addEventListener("click", openBundleDrawer);
        });

        buyBox.appendChild(bundleCard);
    }

    function appendArticleNumberRow(descBlock, articleNumber) {
        if (!articleNumber) return;
        const tbody = q(".product-description-parameters table tbody", descBlock);
        if (!tbody || q("tr[data-ab-sku-row]", tbody)) return;

        const row = document.createElement("tr");
        row.setAttribute("data-ab-sku-row", "true");
        row.innerHTML = `
            <td>Artikelnummer</td>
            <td>${articleNumber}</td>
        `;
        tbody.appendChild(row);
    }

    function enhanceDescriptionAndSpecs(innerWrap, articleNumber) {
        const descBlock = q(".product-description-block", innerWrap);
        if (!descBlock) return;

        appendArticleNumberRow(descBlock, articleNumber);

        const observer = new MutationObserver(
            debounce(() => {
                appendArticleNumberRow(descBlock, articleNumber);
            }, 50),
        );
        observer.observe(descBlock, { childList: true });
    }

    function updateLayout() {
        const innerWrap = q(".product-detail-content-inner-wrap");
        const buyBox = q(".product-detail-buy-box", innerWrap);
        if (!innerWrap || !buyBox) return;

        const articleNumber = updateProductHeader(buyBox);
        updatePriceBlock(buyBox);
        updateColorSwatches(buyBox);
        updateSizeSelector(buyBox);
        updatePurchaseArea(buyBox);
        insertTrustBox(buyBox);
        relocateAndRebuildBundle(buyBox);
        enhanceDescriptionAndSpecs(innerWrap, articleNumber);
    }

    function init() {
        if (window[page_initials] === true) return;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        window[page_initials] = true;

        updateLayout();
    }

    function checkForItems() {
        return !!(
            q(`body.cl-details:not(.${page_initials})`) &&
            q(".product-detail-content-inner-wrap .product-detail-buy-box .product-name h1") &&
            q(".product-detail-content-inner-wrap .product-detail-buy-box .price-compare, .product-detail-content-inner-wrap .product-detail-buy-box .btn-add-to-cart, .product-detail-content-inner-wrap .product-detail-buy-box .btn-product-customization")
        );
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        return false;
    }
})();
