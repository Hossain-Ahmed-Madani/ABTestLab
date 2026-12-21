(function () {
    const globalVariables = {
        testName: "ODT037",
        pageInitials: "ab-odt-037",
        testVariation: 1,
		testVersion: 0.0003
    };
    const content = {
        title: "Find out if you qualify for TRT.",
        titleAccent: "Test from £19.",
        lead: "One test at home or in clinic. If your level is low, a second test confirms it and a GP takes you through your options.",
        steps: [
            { num: 1, label: "STEP 1", title: "Testosterone test", price: "£19", sub: "At home or in 35+ clinics" },
            {
                num: 2,
                label: "STEP 2",
                title: "Confirmation test",
                price: "£69",
                pill: "Only if result is low",
                why: {
                    label: "Why £69?",
                    text: "UK guidelines need two tests to confirm low testosterone. This 42-marker clinic test confirms your level, checks for other causes of similar symptoms, and looks at your blood count, prostate (PSA), liver and cholesterol before any treatment.",
                },
            },
            {
                num: 3,
                label: "STEP 3",
                title: "Treatment plan",
                price: "from £79 a month",
                priceMobile: ["from", "£79/mo"],
                sub: "All-inclusive monthly plan",
            },
        ],
        note: "If your level isn't low, you stop at step 1. Your Health Dashboard explains your result.",
        ctas: [
            { type: "primary", text: "Check my testosterone - £19", href: "/products/testosterone-blood-test" },
            { type: "secondary", text: "Already on TRT? Transfer - £19.99", href: "/products/trt-programme-transfer-consultation" },
        ],
        trust: [
            { desktop: "CQC regulated" },
            { desktop: "UKAS-accredited lab", mobile: "UKAS lab" },
            { desktop: "GPhC pharmacy" },
            { desktop: "Endocrinologist-led" },
            // { desktop: "Trustpilot widget" },
        ],

        clinicians: [
            {
                key: "paul",
                name: "Paul Scott-Harris",
                role: "Clinical Pharmacist",
                img: "https://cdn-3.convertexperiments.com/uf/10018141/10018430/paul_6b06d6cc9d0d4.png",
            },
            {
                key: "rob",
                name: "Dr Robert Moisey",
                role: "Endocrinologist",
                img: "https://cdn-3.convertexperiments.com/uf/10018141/10018430/robert_6b06d71fbf061.png",
            },
        ],
        mobileNamesOrder: ["rob", "paul"],
    };
    const chevronIcon = `<svg aria-hidden="true" focusable="false" width="11" height="16" viewBox="0 0 11 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 10L9.625 6" stroke-width="1.25" stroke-linecap="square" stroke="#006EB3"/><path d="M5.5 10L1.375 6" stroke-width="1.25" stroke-linecap="square" stroke="#006EB3"/></svg>`;
    const checkIcon = `<svg aria-hidden="true" focusable="false" width="20.4" height="20.4" viewBox="0 0 20.4 20.4" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17 5.09981L7.64998 14.4498L3.39998 10.1998" stroke-width="2.55" stroke-linecap="round" stroke-linejoin="round" stroke="#3C9342"/></svg>`;
    function waitForElem(predicate, callback, timer = 5e3, frequency = 100) {
        if (timer <= 0) return;
        if (typeof predicate === "function" && predicate()) {
            callback();
        } else {
            setTimeout(() => waitForElem(predicate, callback, timer - frequency), frequency);
        }
    }
    const getIntroHTML = () => `
        <div class="ODT037-hero__intro">
            <h1 class="ODT037-hero__title" id="ODT037-hero-title">${content.title} <span class="ODT037-hero__title-accent">${content.titleAccent}</span></h1>
            <p class="ODT037-hero__lead">${content.lead}</p>
        </div>`;
    const getMediaHTML = () => {
        const people = content.clinicians
            .map(
                (c) => `
            <div class="ODT037-hero__person ODT037-hero__person--${c.key}">
                <img class="ODT037-hero__person-img" src="${c.img}" alt="${c.name}" loading="eager" decoding="async">
                <div class="ODT037-hero__namecard ODT037-hero__namecard--${c.key}">
                    <span class="ODT037-hero__namecard-name">${c.name}</span>
                    <span class="ODT037-hero__namecard-role">${c.role}</span>
                </div>
            </div>`,
            )
            .join("");
        return `<div class="ODT037-hero__media">${people}</div>`;
    };
    const getWhyHTML = (why) => `
        <div class="ODT037-hero__why-wrap">
            <button type="button" class="ODT037-hero__why" aria-expanded="false" aria-controls="ODT037-why-panel">
                <span class="ODT037-hero__why-text">${why.label}</span>
                <span class="ODT037-hero__why-icon">${chevronIcon}</span>
            </button>
            <p class="ODT037-hero__why-panel" id="ODT037-why-panel" hidden>${why.text}</p>
        </div>`;
    const getPriceHTML = (step) => {
        if (!step.priceMobile) return `<span class="ODT037-hero__step-price">${step.price}</span>`;
        const lines = step.priceMobile.map((line) => `<span class="ODT037-hero__price-line">${line}</span>`).join("");
        return `<span class="ODT037-hero__step-price"><span class="ODT037-hero__price-d">${step.price}</span><span class="ODT037-hero__price-m">${lines}</span></span>`;
    };
    const getStepHTML = (step) => {
        const pill = step.pill ? `<span class="ODT037-hero__pill">${step.pill}</span>` : "";
        const after = step.why ? getWhyHTML(step.why) : `<p class="ODT037-hero__step-sub">${step.sub}</p>`;
        return `
        <li class="ODT037-hero__step ODT037-hero__step--${step.num}">
            <span class="ODT037-hero__step-num" aria-hidden="true">${step.num}</span>
            <span class="ODT037-hero__step-label">${step.label}</span>
            <div class="ODT037-hero__step-body">
                <div class="ODT037-hero__step-head">
                    <p class="ODT037-hero__step-title">${step.title}</p>
                    <div class="ODT037-hero__price-row">${getPriceHTML(step)}${pill}</div>
                </div>
                ${after}
            </div>
        </li>`;
    };
    const getPathHTML = () => `
        <div class="ODT037-hero__path">
            <ol class="ODT037-hero__steps">${content.steps.map(getStepHTML).join("")}</ol>
            <div class="ODT037-hero__note">
                <p class="ODT037-hero__note-text">${content.note}</p>
            </div>
        </div>`;
    const getCtasHTML = () => {
        const links = content.ctas.map((c) => `<a class="ODT037-hero__cta ODT037-hero__cta--${c.type}" href="${c.href}">${c.text}</a>`).join("");
        return `<div class="ODT037-hero__ctas">${links}</div>`;
    };
    const getTrustpilotHTML = () => `
        <div class="ODT037-hero__trustpilot">
            <div class="trustpilot-widget" data-locale="en-GB" data-template-id="5406e65db0d04a09e042d5fc" data-businessunit-id="6408a96ee44f16602bb4dbf0" data-style-height="28px" data-style-width="100%" data-token="f70cb868-e9ac-492b-91a7-97e853161e10">
                <a href="https://uk.trustpilot.com/review/onedaytests.com" target="_blank" rel="noopener">Trustpilot</a>
            </div>
        </div>`;
    const getTrustHTML = () => {
        const items = content.trust
            .map((t) => {
                const label = t.mobile ? `<span class="ODT037-hero__trust-d">${t.desktop}</span><span class="ODT037-hero__trust-m">${t.mobile}</span>` : t.desktop;
                return `<li class="ODT037-hero__trust-item">${checkIcon}<span class="ODT037-hero__trust-text">${label}</span></li>`;
            })
            .join("");
        return `
        <div class="ODT037-hero__trust">
            <div class="ODT037-hero__trust-divider" aria-hidden="true"></div>
            <ul class="ODT037-hero__trust-list">${items}</ul>
            ${getTrustpilotHTML()}
        </div>`;
    };
    const getNamesHTML = () => {
        const lines = content.mobileNamesOrder
            .map((key) => {
                const c = content.clinicians.find((x) => x.key === key);
                return `<p class="ODT037-hero__names-line"><span class="ODT037-hero__names-name">${c.name}</span> <span class="ODT037-hero__names-sep" aria-hidden="true">|</span> <span class="ODT037-hero__names-role">${c.role}</span></p>`;
            })
            .join("");
        return `<div class="ODT037-hero__names">${lines}</div>`;
    };
    const getHeroHTML = () => `
        <section class="ODT037-hero" aria-labelledby="ODT037-hero-title">
            <div class="ODT037-hero__top">${getIntroHTML()}${getMediaHTML()}</div>
            <div class="ODT037-hero__bottom">${getPathHTML()}${getCtasHTML()}${getTrustHTML()}${getNamesHTML()}</div>
        </section>`;
    const toggleWhy = (button) => {
        const panel = document.getElementById(button.getAttribute("aria-controls"));
        if (!panel) return;
        const isOpen = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
    };
    const onHeroClick = (event) => {
        const button = event.target.closest(".ODT037-hero__why");
        if (button) toggleWhy(button);
    };
    const bindEvents = (hero) => {
        hero.addEventListener("click", onHeroClick);
    };
    const renderHero = () => {
        const anchor = document.querySelector("main#site-main > .shopify-section.slideshow--section");
        if (!anchor || document.querySelector(".ODT037-hero")) return false;
        anchor.insertAdjacentHTML("beforebegin", getHeroHTML());
        return !!document.querySelector(".ODT037-hero");
    };

	const hideContent = () => {
		document.querySelectorAll('.shopify-section').forEach(item => {
			const headingELement = item.querySelector(".rte h2, h2[class*='ai-step-pictogram__title']");
			if(!headingELement) return;
			const headingText = headingELement.textContent.trim();
			if(headingText.includes('EXPERT LEVEL CARE') ||headingText.includes('FROM DIAGNOSIS TO PLAN IN 4 SIMPLE STEPS')) {
				item.classList.add('ab-hidden')
			}
		})
	}
	
    const initTrustpilot = () => {
        const widget = document.querySelector(".ODT037-hero__trustpilot .trustpilot-widget");
        if (!widget) return;

        const loadWidget = () => {
            if (!widget.querySelector("iframe") && window.Trustpilot && typeof window.Trustpilot.loadFromElement === "function") {
                window.Trustpilot.loadFromElement(widget, true);
            }
        };

        if (window.Trustpilot && typeof window.Trustpilot.loadFromElement === "function") {
            loadWidget();
            return;
        }

        if (!document.querySelector('script[src*="tp.widget.bootstrap.min.js"]')) {
            const script = document.createElement("script");
            script.src = "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
            script.async = true;
            document.head.appendChild(script);
        }

        waitForElem(
            () => !!(window.Trustpilot && typeof window.Trustpilot.loadFromElement === "function"),
            loadWidget,
            1e4,
        );
    };

    const init = () => {
        if (!renderHero()) return;
		hideContent();
        initTrustpilot();
        bindEvents(document.querySelector(".ODT037-hero"));
    };
    waitForElem(
        () => document.querySelector(`body:not(.${globalVariables.pageInitials})`) && document.querySelector("main#site-main > .shopify-section.slideshow--section"),
        () => {
            document.querySelector("body").classList.add(globalVariables.pageInitials);
            init();
        },
    );
})();