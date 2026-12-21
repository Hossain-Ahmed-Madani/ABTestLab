(async () => {
    const TEST_CONFIG = {
        client: "ROI Revolutions",
        project: "Do My Own",
        site_url: "https://www.domyown.com",
        test_name: "Turf Box - Program Selection Radio Buttons [M]",
        page_initials: "AB-TURF-BOX-PROGRAM-SELECTION",
        test_variation: 1,
        test_version: 0.0001,
    };

    const { page_initials, test_variation, test_version } = TEST_CONFIG;

    const OBSERVER_INSTANCE = `${page_initials}_URL_OBSERVER`;
    const CARD_CLASS = `${page_initials}--card`;
    const SHOW_CLASS = `${page_initials}--show`;
    const SIGNUP_PATH = "/subscriptions/lawn-box-program/signup";
    const OFFERS_HASH = "#/page/5/offers";

    const PLAN_BOX_SELECTOR = "#offers .md\\:w-1\\/3.mb-4.md\\:mb-0.pb-1.md\\:pb-0.px-2.md\\:px-0.w-full.md\\:w-auto";

    const GOALS = {
        radio_clicks: {
            name: "Turf Box Radio Or View program details Clicks (Card Expands) | JS",
            id: 100164699,
        },
    };

    const ASSETS = {
        radioSvg: /* HTML */ `
            <svg class="ab-radio__icon" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle class="ab-radio__ring" cx="9" cy="9" r="8" fill="#ffffff" stroke-width="2" />
                <circle class="ab-radio__dot" cx="9" cy="9" r="4" />
            </svg>
        `,
        chevronDownSvg: /* HTML */ `
            <svg class="ab-view-details__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M4 6L8 10L12 6" stroke="#315CAA" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        `,
    };

    let isInitializing = false;
    let offersObserver = null;
    let debouncedSync = null;
    let boundOffersEl = null;
    let syncedPriceMap = new WeakMap();

    function q(s, o) {
        return o ? s.querySelector(o) : document.querySelector(s);
    }

    function qq(s, o) {
        return o ? [...s.querySelectorAll(o)] : [...document.querySelectorAll(s)];
    }

    function debounce(func, wait) {
        let timeout;
        function executedFunction(...args) {
            const later = () => {
                timeout = null;
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        }
        executedFunction.cancel = () => {
            clearTimeout(timeout);
            timeout = null;
        };
        return executedFunction;
    }

    function getStorageValue(key) {
        try {
            const raw = window.sessionStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (error) {
            return null;
        }
    }

    function setSessionStorageValue(key, value) {
        try {
            window.sessionStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            return;
        }
    }

    function triggerGoal(goal) {
        if (!goal || !goal.id) return;
        window._conv_q = window._conv_q || [];
        window._conv_q.push(["triggerConversion", String(goal.id)]);
    }

    function isTargetRoute() {
        return window.location.pathname.includes(SIGNUP_PATH) && window.location.hash.includes(OFFERS_HASH);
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

    function getPlanCards() {
        return qq(PLAN_BOX_SELECTOR);
    }

    function getCardTitleEl(card) {
        return q(card, ".offer-card-header > p");
    }

    function getCardTitleText(card) {
        const titleEl = getCardTitleEl(card);
        return titleEl ? titleEl.textContent.trim() : "";
    }

    function getCardPriceRowEl(card) {
        const headerEl = q(card, ".offer-card-header");
        const priceWrapper = headerEl ? headerEl.nextElementSibling : null;
        return priceWrapper ? q(priceWrapper, "p.font-bold.whitespace-no-wrap") : null;
    }

    function getNativeDetailsTrigger(card) {
        return q(card, ".border-t-2.cursor-pointer");
    }

    function getStoredSelection() {
        const stored = getStorageValue(page_initials);
        return stored && typeof stored.selectedTitle === "string" ? stored.selectedTitle : null;
    }

    function saveSelection(card) {
        const selectedTitle = getCardTitleText(card);
        if (!selectedTitle) return;
        setSessionStorageValue(page_initials, { selectedTitle });
    }

    function getDefaultCard(cards) {
        return cards.find((card) => card.classList.contains("most-popular-box")) || cards[0] || null;
    }

    function resolveInitialSelectedCard(cards) {
        const savedTitle = getStoredSelection();
        if (savedTitle) {
            const matched = cards.find((card) => getCardTitleText(card) === savedTitle);
            if (matched) return matched;
        }
        return getDefaultCard(cards);
    }

    function syncCollapsedSummary(card) {
        const summaryEl = q(card, ".ab-collapsed-summary");
        const nativePriceEl = getCardPriceRowEl(card);
        const summaryPriceEl = summaryEl ? q(summaryEl, ".ab-collapsed-summary__price") : null;

        if (!summaryPriceEl || !nativePriceEl) return;

        const nextHtml = nativePriceEl.innerHTML;
        if (syncedPriceMap.get(card) !== nextHtml && summaryPriceEl.innerHTML !== nextHtml) {
            summaryPriceEl.innerHTML = nextHtml;
        }
        syncedPriceMap.set(card, nextHtml);
    }

    function enhanceCard(card) {
        const headerEl = q(card, ".offer-card-header");
        const titleEl = getCardTitleEl(card);
        const innerCardEl = q(card, ".border-2.bg-white");
        if (!headerEl || !titleEl || !innerCardEl) return;

        card.classList.add(CARD_CLASS);

        if (!q(headerEl, ".ab-radio")) {
            headerEl.insertAdjacentHTML(
                "afterbegin",
                /* HTML */ ` <span class="ab-radio" role="radio" tabindex="0" aria-checked="false" aria-label="${getCardTitleText(card)}"> ${ASSETS.radioSvg} </span> `,
            );
        } else {
            const radioEl = q(headerEl, ".ab-radio");
            const titleText = getCardTitleText(card);
            if (radioEl && radioEl.getAttribute("aria-label") !== titleText) {
                radioEl.setAttribute("aria-label", titleText);
            }
        }

        if (!q(headerEl, ".ab-collapsed-summary")) {
            titleEl.insertAdjacentHTML(
                "afterend",
                /* HTML */ `
                    <div class="ab-collapsed-summary">
                        <p class="ab-collapsed-summary__price font-bold whitespace-no-wrap"></p>
                        <button type="button" class="ab-view-details">
                            <span class="ab-view-details__text">View program details</span>
                            ${ASSETS.chevronDownSvg}
                        </button>
                    </div>
                `,
            );
        }

        syncCollapsedSummary(card);
    }

    function selectCard(targetCard, persist = true) {
        const cards = getPlanCards();
        if (!cards.length || !targetCard) return;

        const radioEl = persist ? q(targetCard, ".ab-radio") || targetCard : null;
        const prevTop = radioEl ? radioEl.getBoundingClientRect().top : null;

        cards.forEach((card) => {
            const isSelected = card === targetCard;
            card.classList.toggle(SHOW_CLASS, isSelected);
            const cardRadioEl = q(card, ".ab-radio");
            if (cardRadioEl) {
                cardRadioEl.setAttribute("aria-checked", isSelected ? "true" : "false");
            }
        });

        if (persist) {
            saveSelection(targetCard);
            if (radioEl && typeof prevTop === "number") {
                const targetTop = Math.max(16, prevTop);
                const nextTop = radioEl.getBoundingClientRect().top;
                const delta = nextTop - targetTop;
                if (Math.abs(delta) > 1) {
                    const nextScrollY = Math.max(0, window.scrollY + delta);
                    try {
                        window.scrollTo({ top: nextScrollY, behavior: "instant" });
                    } catch (error) {
                        window.scrollTo(0, nextScrollY);
                    }
                }
            }
        }
    }

    function applyLayout() {
        const cards = getPlanCards();
        if (!cards.length) return;

        cards.forEach(enhanceCard);

        const existingSelected = cards.find((card) => card.classList.contains(SHOW_CLASS));
        const activeCard = existingSelected || resolveInitialSelectedCard(cards);
        if (activeCard && !activeCard.classList.contains(SHOW_CLASS)) {
            selectCard(activeCard, false);
        } else if (activeCard) {
            cards.forEach((card) => {
                const radioEl = q(card, ".ab-radio");
                if (radioEl) {
                    const expected = card === activeCard ? "true" : "false";
                    if (radioEl.getAttribute("aria-checked") !== expected) {
                        radioEl.setAttribute("aria-checked", expected);
                    }
                }
            });
        }
    }

    function handleOffersClick(event) {
        if (!isTargetRoute() || window[page_initials] !== true) return;

        const target = event.target;
        if (target.closest(".modal-panel")) return;

        const card = target.closest(`.${CARD_CLASS}`);
        if (!card) return;

        const nativeDetailsTrigger = getNativeDetailsTrigger(card);
        if (nativeDetailsTrigger && nativeDetailsTrigger.contains(target)) {
            return;
        }

        if (!card.classList.contains(SHOW_CLASS)) {
            event.preventDefault();
            if (target.closest(".ab-view-details")) {
                event.stopPropagation();
            }
            selectCard(card, true);
            triggerGoal(GOALS.radio_clicks);
        }
    }

    function handleOffersKeydown(event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        const radioEl = event.target.closest(".ab-radio");
        if (!radioEl) return;

        const card = radioEl.closest(`.${CARD_CLASS}`);
        if (!card) return;

        event.preventDefault();
        if (!card.classList.contains(SHOW_CLASS)) {
            selectCard(card, true);
            triggerGoal(GOALS.radio_clicks);
        }
    }

    function addOffersEventListeners() {
        const offersEl = q("#offers");
        if (!offersEl || boundOffersEl === offersEl) return;

        removeOffersEventListeners();
        offersEl.addEventListener("click", handleOffersClick);
        offersEl.addEventListener("keydown", handleOffersKeydown);
        boundOffersEl = offersEl;
    }

    function removeOffersEventListeners() {
        if (!boundOffersEl) return;
        boundOffersEl.removeEventListener("click", handleOffersClick);
        boundOffersEl.removeEventListener("keydown", handleOffersKeydown);
        boundOffersEl = null;
    }

    function startOffersObserver() {
        const offersEl = q("#offers");
        if (!offersEl) return;

        stopOffersObserver();

        debouncedSync = debounce(() => {
            if (!isTargetRoute() || window[page_initials] !== true) return;
            applyLayout();
        }, 100);

        offersObserver = new MutationObserver(() => {
            if (!isTargetRoute() || window[page_initials] !== true) return;
            debouncedSync();
        });

        offersObserver.observe(offersEl, { childList: true, subtree: true });
    }

    function stopOffersObserver() {
        if (debouncedSync) {
            debouncedSync.cancel();
            debouncedSync = null;
        }
        if (offersObserver) {
            offersObserver.disconnect();
            offersObserver = null;
        }
    }

    function addTestInitials() {
        window[page_initials] = true;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
    }

    function removeTestInitials() {
        delete window[page_initials];
        const bodyEl = q("body");
        if (bodyEl) {
            bodyEl.classList.remove(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
        }
    }

    function cleanupDOM() {
        qq("#offers .ab-radio, #offers .ab-collapsed-summary").forEach((el) => el.remove());
        qq(`.${CARD_CLASS}, .${SHOW_CLASS}`).forEach((card) => {
            card.classList.remove(CARD_CLASS, SHOW_CLASS);
        });
    }

    function cleanupTest() {
        isInitializing = false;
        syncedPriceMap = new WeakMap();
        stopOffersObserver();
        removeOffersEventListeners();
        cleanupDOM();
        removeTestInitials();
    }

    function checkForItems() {
        if (!isTargetRoute()) return false;
        const bodyEl = q(`body#mobile:not(.${page_initials}):not(.${page_initials}--v${test_variation})`);
        const cards = getPlanCards();
        const cardsReady = cards.length > 0 && cards.every((card) => getCardTitleText(card).length > 0 && getCardPriceRowEl(card));
        return !!(bodyEl && cardsReady);
    }

    async function initTest() {
        if (isInitializing || window[page_initials] === true) return;
        isInitializing = true;

        try {
            await waitForElementAsync(checkForItems);
            if (!isTargetRoute() || window[page_initials] === true) {
                return;
            }
            addTestInitials();
            applyLayout();
            addOffersEventListeners();
            startOffersObserver();
        } catch (error) {
            return;
        } finally {
            isInitializing = false;
        }
    }

    function handleLocationChanges() {
        if (!isTargetRoute()) {
            cleanupTest();
            return;
        }

        if (window[page_initials] !== true) {
            initTest();
        }
    }

    function urlObserver() {
        if (window[OBSERVER_INSTANCE] === true) return;
        window[OBSERVER_INSTANCE] = true;

        // let lastHref = window.location.href;
        const debouncedChanges = debounce(handleLocationChanges, 100);

        const originalPushState = history.pushState;
        history.pushState = function () {
            originalPushState.apply(history, arguments);
            window.dispatchEvent(new Event("pushstate"));
        };

        const originalReplaceState = history.replaceState;
        history.replaceState = function () {
            originalReplaceState.apply(history, arguments);
            window.dispatchEvent(new Event("replacestate"));
        };

        const notifyRouteChange = () => {
            // lastHref = window.location.href;
            debouncedChanges();
        };

        window.addEventListener("hashchange", notifyRouteChange);
        window.addEventListener("popstate", notifyRouteChange);
        window.addEventListener("pushstate", notifyRouteChange);
        window.addEventListener("replacestate", notifyRouteChange);

        // Fallback if the app changes the URL without firing route events:
        // setInterval(() => {
        //     if (window.location.href !== lastHref) {
        //         notifyRouteChange();
        //     }
        // }, 200);
    }

    urlObserver();
    handleLocationChanges();
})();
