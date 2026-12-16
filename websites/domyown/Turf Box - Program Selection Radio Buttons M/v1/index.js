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

    const OBSERVER_INSTANCE = page_initials + "URL_OBSERVER";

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

    const TEST_START_LOCATIONS = ["/subscriptions/lawn-box-program/signup"];
    const LAYOUT_LOCATIONS = ["/subscriptions/lawn-box-program/signup#/page/5/offers"];

    // Functions to get, set, and remove session storage values
    function getStorageValue(key) {
        try {
            return JSON.parse(window.sessionStorage.getItem(key));
        } catch (e) {
            return null;
        }
    }

    function setSessionStorageValue(key, value) {
        try {
            window.sessionStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            return;
        }
    }

    function handleBodyClick(e) {
        if (e.target.closest(".my-selector")) {
            console.log("Foo Bar..");
        }
    }

    async function addPestProductCardEventListener() {
        await waitForElementAsync(() => !!q('div[role="radiogroup"] div.border-2.block.cursor-pointer'));

        qq('div[role="radiogroup"] div.border-2.block.cursor-pointer').forEach((item) => {
            item.addEventListener("click", (e) => {
                const title = q(e.currentTarget, "p.no-underline.text-sm.font-bold.text-blue").textContent.trim();
                DATA["pest-box"].product = title;
                setSessionStorageValue(page_initials, DATA);
            });
        });
    }

    function addBodyEventListener() {
        q("body").addEventListener("click", handleBodyClick);
    }

    function removeBodyEventListener() {
        q("body").removeEventListener("click", handleBodyClick);
    }

    async function createLayout() {
        //
    }

    function handleLocationChanges() {
        console.log("==== handleLocationChanges =====");
        const locationHref = window.location.href;

        if (!LAYOUT_LOCATIONS.some((pathName) => locationHref.includes(pathName))) {
            removeTestInitials();
            removeBodyEventListener();
            return;
        }

        if (!window[page_initials] === true && LAYOUT_LOCATIONS.some((pathName) => locationHref.includes(pathName))) {
            initTest();
            return;
        }
    }

    async function urlObserver() {
        await waitForElementAsync(() => typeof window === "object");

        if (window[OBSERVER_INSTANCE] === true) return;
        addObserverInitials();

        console.log("==== urlObserver =====");

        const debouncedChanges = debounce(handleLocationChanges, 150);

        const originalPushState = history.pushState;
        history.pushState = function () {
            originalPushState.apply(history, arguments);
            window.dispatchEvent(new Event("pushstate"));
        };

        // Listen for back/forward button clicks
        window.addEventListener("popstate", function (event) {
            debouncedChanges();
        });

        window.addEventListener("pushstate", function () {
            debouncedChanges();
        });
    }

    function addObserverInitials() {
        window[OBSERVER_INSTANCE] = true;
    }

    function addTestInitials() {
        window[page_initials] = true;
        q("body").classList.add(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
    }

    function removeTestInitials() {
        window[page_initials] = false;
        q("body").classList.remove(page_initials, `${page_initials}--v${test_variation}`, `${page_initials}--version:${test_version}`);
    }

    function checkForItems() {
        return !!(q(`body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`) && true);
    }

    async function initTest() {
        try {
            await waitForElementAsync(checkForItems);
            if (window[page_initials] === true) return;
            console.log(TEST_CONFIG);
            addTestInitials();
            createLayout();
            addBodyEventListener();
        } catch (error) {
            console.warn(error);
        }
    }

    console.log("==== start =====");
    initTest();
    urlObserver();
})();
