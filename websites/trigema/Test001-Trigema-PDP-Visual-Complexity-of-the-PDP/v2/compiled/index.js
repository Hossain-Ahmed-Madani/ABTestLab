(async () => {
    const TEST_CONFIG = {
        client: "Netzproduzenten",
        project: "Trigema",
        site_url: "https://www.trigema.de",
        test_name: "Test001 [Trigema] - PDP - Visual Complexity of the PDP",
        page_initials: "AB-TEST001-ITERATION",
        test_variation: 2,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const ICONS = {
        ruler: `<svg class="ab-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.56 2.44a1.5 1.5 0 0 1 2.12 0l.88.88a1.5 1.5 0 0 1 0 2.12L5.44 15.56a1.5 1.5 0 0 1-2.12 0l-.88-.88a1.5 1.5 0 0 1 0-2.12L12.56 2.44Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 4.5 12 6M8.25 6.75 9.75 8.25M6 9l1.5 1.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>`,
        bag: `<svg class="ab-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 6.5h10l1 10.5H4L5 6.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.25 6.5V5a2.75 2.75 0 1 1 5.5 0v1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
        pen: `<svg class="ab-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.75 2.625a1.591 1.591 0 1 1 2.25 2.25L5.625 14.25 2.25 15.375l1.125-3.375L12.75 2.625Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        truck: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6.5h11v10H3v-10ZM14 9.5h4.2l2.8 3.2V16.5h-7v-7Z" stroke="#262228" stroke-width="1.5" stroke-linejoin="round"/><circle cx="7.25" cy="17.25" r="1.75" fill="#fff" stroke="#262228" stroke-width="1.5"/><circle cx="17.25" cy="17.25" r="1.75" fill="#fff" stroke="#262228" stroke-width="1.5"/></svg>`,
        retoure: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 10.5A7.5 7.5 0 0 1 18.2 7M19.5 13.5A7.5 7.5 0 0 1 5.8 17" stroke="#262228" stroke-width="1.5" stroke-linecap="round"/><path d="M15.5 7.25h3.25V4M8.5 16.75H5.25V20" stroke="#262228" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        pin: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 20.5s6-5.2 6-10.2a6 6 0 1 0-12 0c0 5 6 10.2 6 10.2Z" stroke="#262228" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="10.25" r="2.25" stroke="#262228" stroke-width="1.5"/></svg>`,
        shield: `<svg class="ab-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3.5 5.25 6.25v5.5c0 4.35 2.9 7.85 6.75 8.75 3.85-.9 6.75-4.4 6.75-8.75v-5.5L12 3.5Z" stroke="#262228" stroke-width="1.5" stroke-linejoin="round"/><path d="m9.25 12 2 2 3.75-3.75" stroke="#262228" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        plus: `<svg class="ab-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.25v9.5M3.25 8h9.5" stroke="#7D7A7E" stroke-width="1.5" stroke-linecap="round"/></svg>`,
        chevronRight: `<svg class="ab-icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m6.75 4.5 4.5 4.5-4.5 4.5" stroke="#262228" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
        heart: `<svg class="product-name__wishlist-icon" width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.2165 12.7167C20.8306 11.135 22.4665 9.23915 22.4665 6.75832C22.4665 5.17807 21.8387 3.66255 20.7213 2.54514C19.6039 1.42774 18.0884 0.799988 16.5081 0.799988C14.6015 0.799988 13.2581 1.34165 11.6331 2.96665C10.0081 1.34165 8.6648 0.799988 6.75814 0.799988C5.17789 0.799988 3.66236 1.42774 2.54496 2.54514C1.42756 3.66255 0.799805 5.17807 0.799805 6.75832C0.799805 9.24999 2.4248 11.1458 4.0498 12.7167L11.6331 20.3L19.2165 12.7167Z" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="#262228"/></svg>`,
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
        const ratingItems = qq(".rating-bars-item");
        if (ratingItems.length === 0) return null;

        let totalRating = 0;
        let totalReviews = 0;

        ratingItems.forEach((item) => {
            const rating = Number(item.querySelector(".rating-bars-star-number")?.dataset.commentFilter);
            const reviews = Number(item.querySelector("strong")?.textContent.trim());

            if (!Number.isNaN(rating) && !Number.isNaN(reviews)) {
                totalRating += rating * reviews;
                totalReviews += reviews;
            }
        });

        if (!totalReviews) return null;
        const averageRating = totalRating / totalReviews;
        return averageRating.toFixed(1).replace(".", ",");
    }

    function formatReviewCount(text) {
        const match = text.match(/(\d+)\s*(Bewertung\w*)/i);
        if (!match) return text.trim();
        const num = Number(match[1]).toLocaleString("de-DE");
        return `${num} ${match[2]}`;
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

        if (titleEl && heartForm && !q(".ab-title-row", productName)) {
            const titleRow = document.createElement("div");
            titleRow.className = "ab-title-row";
            titleEl.parentNode.insertBefore(titleRow, titleEl);
            titleRow.appendChild(titleEl);
            titleRow.appendChild(heartForm);
        }

        const ratingGroup = q(".product-name__group--items-center", productName);
        if (ratingGroup) {
            const paragraphs = qq(":scope > p", ratingGroup);

            paragraphs.forEach((p) => {
                const txt = p.textContent.trim();
                if (/Bewertung/i.test(txt)) {
                    p.classList.add("ab-review-count");
                    p.textContent = formatReviewCount(txt);
                } else if (/^\d+([.,]\d+)?$/.test(txt)) {
                    p.classList.add("ab-review-score");
                    const averageRating = calculateAverageRating();
                    const score = averageRating || txt.replace(".", ",");
                    p.textContent = `${score} / 5`;
                }
            });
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
            taxNote.textContent = "inkl. MwSt., zzgl. Versand · versandkostenfrei ab 150 €";
        }

        if (!priceRow.nextElementSibling?.classList.contains("ab-divider")) {
            const divider = document.createElement("div");
            divider.className = "ab-divider";
            priceRow.insertAdjacentElement("afterend", divider);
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

        const swatches = qq("a.product-color", selector);
        const MAX_VISIBLE = 9;
        const activeIndex = swatches.findIndex((el) => el.classList.contains("product-color--active"));

        if (swatches.length > MAX_VISIBLE) {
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
            sizeChartLink.insertAdjacentHTML("afterbegin", ICONS.ruler);
        }
    }

    function updatePurchaseArea(buyBox) {
        const addToCartForm = q('form[data-form-action="addToCart"]', buyBox);
        const addToCartBtn = q(".btn-add-to-cart", addToCartForm);
        if (addToCartBtn && !q(".ab-icon", addToCartBtn)) {
            addToCartBtn.insertAdjacentHTML("afterbegin", ICONS.bag);
        }

        const purchaseRow = addToCartForm?.closest(".product-detail-attribute-row");
        if (!purchaseRow) return;

        let purchaseArea = q(".ab-purchase-area", purchaseRow);
        if (!purchaseArea) {
            purchaseArea = document.createElement("div");
            purchaseArea.className = "ab-purchase-area";
            purchaseRow.appendChild(purchaseArea);
            purchaseArea.appendChild(addToCartForm);
        }

        const deliveryTimes = q(".delivery-times", buyBox);
        if (deliveryTimes) {
            deliveryTimes.classList.add("ab-availability");
            purchaseArea.appendChild(deliveryTimes);
        }

        const customBtn = q(".btn-product-customization", buyBox);
        if (customBtn) {
            customBtn.classList.add("ab-personalize-link");
            customBtn.innerHTML = `${ICONS.pen}<span>Mit Namen oder Motiv personalisieren</span>`;
            purchaseArea.appendChild(customBtn);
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
                    <p class="ab-trust-title">Versandkostenfrei ab 150 €</p>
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
            q(".product-name__name, .product-card-title", offcanvasCards[0])?.textContent.trim() ||
            q("h1.product-name__name", buyBox)?.textContent.trim() ||
            "Dieser Artikel";
        const secondTitle =
            q(".product-name__name, .product-card-title", offcanvasCards[1])?.textContent.trim() ||
            "trigema Geschenkbox";

        const firstImgSrc = setcardImages[0]?.getAttribute("src") || "";
        const secondImgSrc = setcardImages[1]?.getAttribute("src") || "";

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

        const ctaBtn = q(".ab-bundle-cta", bundleCard);
        ctaBtn?.addEventListener("click", () => {
            setcardTrigger?.click();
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
            }, 50)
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
        console.table(TEST_CONFIG);

        updateLayout();
    }

    function checkForItems() {
        return !!(
            q(`body.cl-details:not(.${page_initials})`) &&
            q(".product-detail-content-inner-wrap .product-detail-buy-box .product-name h1") &&
            q(".product-detail-content-inner-wrap .product-detail-buy-box .btn-add-to-cart")
        );
    }

    try {
        await waitForElementAsync(checkForItems);
        init();
    } catch (error) {
        console.warn(error);
        return false;
    }
})();
