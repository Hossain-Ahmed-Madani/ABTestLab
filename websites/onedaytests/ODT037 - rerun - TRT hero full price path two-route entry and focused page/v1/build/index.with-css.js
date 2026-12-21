(function () {
  var interval = setInterval(function () {
    if (document.head) {
      // Check if <head> exists
      clearInterval(interval); // Stop checking once found
      var style = document.createElement("style");
      style.innerHTML = `.ab-odt-037 .ab-hidden {
  display: none !important;
}

.ab-odt-037 .shopify-section.slideshow--section {
  display: none !important;
}

.ab-odt-037 .ODT037-hero {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 8px 16px 0 16px;
  background-color: #ffffff;
  color: #1d1d1d;
  font-family: "Nunito Sans", sans-serif;
  text-align: left;
  margin-bottom: 24px;
}

.ab-odt-037 .ODT037-hero *,
.ab-odt-037 .ODT037-hero *::before,
.ab-odt-037 .ODT037-hero *::after {
  box-sizing: border-box;
}

.ab-odt-037 .ODT037-hero :where(h1, p, ol, ul, li) {
  margin: 0;
  padding: 0;
  letter-spacing: normal;
}

.ab-odt-037 .ODT037-hero :where(ol, ul) {
  list-style: none;
}

.ab-odt-037 .ODT037-hero__top,
.ab-odt-037 .ODT037-hero__bottom {
  display: contents;
}

.ab-odt-037 .ODT037-hero__intro {
  order: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.ab-odt-037 .ODT037-hero__title {
  font-family: Montserrat, sans-serif;
  font-weight: 700;
  font-size: 1.5rem;
  line-height: 34px;
  text-transform: uppercase;
  color: #1d1d1d;
  text-align: left;
}

.ab-odt-037 .ODT037-hero__title-accent {
  color: #bd3332;
}

.ab-odt-037 .ODT037-hero__lead {
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 24px;
  color: #1d1d1d;
}

.ab-odt-037 .ODT037-hero__media {
  order: 5;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  flex-shrink: 0;
  width: clamp(249px, 60vw, 600px);
  max-width: 100%;
  height: auto;
  aspect-ratio: 624/356;
  overflow: hidden;
  gap: 2px;
}

.ab-odt-037 .ODT037-hero__person {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
}

.ab-odt-037 .ODT037-hero__person-img {
  display: block;
  width: 100%;
  height: 100%;
  -o-object-fit: cover;
  object-fit: cover;
  -o-object-position: top center;
  object-position: top center;
}

.ab-odt-037 .ODT037-hero__namecard {
  display: none;
}

.ab-odt-037 .ODT037-hero__names {
  order: 6;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 24px;
  color: #1d1d1d;
  text-align: center;
}

.ab-odt-037 .ODT037-hero__names-sep {
  color: #8b8b8b;
}

.ab-odt-037 .ODT037-hero__names-role {
  color: #4d4d4d;
}

.ab-odt-037 .ODT037-hero__path {
  order: 2;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.ab-odt-037 .ODT037-hero__steps {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ab-odt-037 .ODT037-hero__step {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr) auto;
  grid-template-rows: 1fr auto auto auto 1fr;
  -moz-column-gap: 10px;
  column-gap: 10px;
  align-items: center;
  position: relative;
  padding: 12px 16px;
  background-color: #e2eff4;
  border-radius: 8px;
}

.ab-odt-037 .ODT037-hero__step--2 {
  align-items: start;
}

.ab-odt-037 .ODT037-hero__step-body,
.ab-odt-037 .ODT037-hero__step-head,
.ab-odt-037 .ODT037-hero__price-row {
  display: contents;
}

.ab-odt-037 .ODT037-hero__step-label {
  display: none;
}

.ab-odt-037 .ODT037-hero__step-num {
  grid-column: 1;
  grid-row: 1/-1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: #ffffff;
  border-radius: 10000px;
  font-family: Montserrat, sans-serif;
  font-weight: 700;
  font-size: 1rem;
  line-height: 24px;
  color: #1d1d1d;
  text-align: center;
}

.ab-odt-037 .ODT037-hero__step-title {
  grid-column: 2;
  grid-row: 2;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 700;
  font-size: 1rem;
  line-height: 24px;
  color: #1d1d1d;
}

.ab-odt-037 .ODT037-hero__step-sub {
  grid-column: 2;
  grid-row: 3;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: 0.875rem;
  line-height: 20px;
  color: #1d1d1d;
}

.ab-odt-037 .ODT037-hero__step-price {
  grid-column: 3;
  grid-row: 1/-1;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 800;
  font-size: 1.125rem;
  line-height: 26px;
  color: #006eb3;
  text-align: right;
  white-space: nowrap;
}

.ab-odt-037 .ODT037-hero__price-d {
  display: none;
}

.ab-odt-037 .ODT037-hero__price-m,
.ab-odt-037 .ODT037-hero__price-line {
  display: block;
}

.ab-odt-037 .ODT037-hero__pill {
  grid-column: 2;
  grid-row: 3;
  margin-top: 2px;
  padding: 0;
  background: none;
  border-radius: 0;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 20px;
  color: #006eb3;
}

.ab-odt-037 .ODT037-hero__why-wrap {
  grid-column: 2;
  grid-row: 4;
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 2px;
}

.ab-odt-037 .ODT037-hero__why {
  display: flex;
  align-items: center;
  align-self: flex-start;
  gap: 8px;
  margin: 0;
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 700;
  font-size: 1rem;
  line-height: 24px;
  color: #006eb3;
  text-align: left;
  text-transform: none;
  letter-spacing: normal;
  cursor: pointer;
}

.ab-odt-037 .ODT037-hero__why:hover,
.ab-odt-037 .ODT037-hero__why:focus {
  background: none;
  color: #006eb3;
}

.ab-odt-037 .ODT037-hero__why-icon {
  display: flex;
}

.ab-odt-037 .ODT037-hero__why-icon svg {
  display: block;
  width: 11px;
  height: 16px;
  transition: transform 0.2s ease;
}

.ab-odt-037 .ODT037-hero__why[aria-expanded="true"] .ODT037-hero__why-icon svg {
  transform: scaleY(-1);
}

.ab-odt-037 .ODT037-hero__why-panel {
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 24px;
  color: #1d1d1d;
  text-align: left;
}

.ab-odt-037 .ODT037-hero__why-panel[hidden] {
  display: none;
}

.ab-odt-037 .ODT037-hero__note {
  display: block;
}

.ab-odt-037 .ODT037-hero__note-text {
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: 1rem;
  line-height: 24px;
  color: #1d1d1d;
}

.ab-odt-037 .ODT037-hero__ctas {
  order: 3;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  margin-top: 4px;
}

.ab-odt-037 .ODT037-hero__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 44px;
  padding: 10px 24px;
  border: 1px solid #006eb3;
  border-radius: 4px;
  font-family: "Nunito Sans", sans-serif !important;
  font-weight: 800;
  font-size: 0.875rem;
  line-height: 20px;
  text-align: center;
  text-transform: uppercase;
  text-decoration: none;
  letter-spacing: normal;
}

.ab-odt-037 .ODT037-hero__cta--primary {
  background-color: #006eb3;
  color: #ffffff;
  transition:
    width 125ms cubic-bezier(0.4, 0, 0.2, 1),
    height 125ms cubic-bezier(0.4, 0, 0.2, 1),
    border-color 125ms cubic-bezier(0.4, 0, 0.2, 1),
    background-color 125ms cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 125ms cubic-bezier(0.4, 0, 0.2, 1);
}

.ab-odt-037 .ODT037-hero__cta--primary:hover {
  background: rgb(26, 125, 187);
  border-color: rgb(26, 125, 187);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
}

.ab-odt-037 .ODT037-hero__cta--secondary {
  background-color: transparent;
  color: #006eb3;
}

.ab-odt-037 .ODT037-hero__cta--secondary:hover {
  color: #ffffff;
  background-color: #006eb3;
  border: 1px solid #006eb3;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.1);
}

.ab-odt-037 .ODT037-hero__trust {
  order: 4;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.ab-odt-037 .ODT037-hero__trust-divider {
  height: 1px;
  background-color: #e2eff4;
}

.ab-odt-037 .ODT037-hero__trust-list {
  display: block;
  font-family: "Nunito Sans", sans-serif;
  font-weight: 400;
  font-size: clamp(15px, 1.25vw, 16px);
  line-height: 24px;
  color: #1d1d1d;
  text-align: center;
}

.ab-odt-037 .ODT037-hero__trust-item {
  display: inline-block;
  white-space: nowrap;
}

.ab-odt-037 .ODT037-hero__trust-item svg {
  display: none;
}

.ab-odt-037 .ODT037-hero__trust-item:not(:last-child)::after {
  content: "|";
  margin: 0 0.3em;
  color: #8b8b8b;
}

.ab-odt-037 .ODT037-hero__trust-d {
  display: none;
}

.ab-odt-037 .ODT037-hero__trustpilot {
  width: 100%;
  min-height: 28px;
}

.ab-odt-037 .ODT037-hero__trustpilot .trustpilot-widget {
  min-height: 28px;
}

@media screen and (min-width: 1024px) {
  .ab-odt-037 .ODT037-hero {
    display: block;
    max-width: 1440px;
    margin: 0 auto;
    padding: 0;
    margin-bottom: 64px;
  }
  .ab-odt-037 .ODT037-hero__top {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 clamp(24px, 5.695vw, 82px);
  }
  .ab-odt-037 .ODT037-hero__bottom {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 16px clamp(24px, 5.695vw, 82px) 0;
  }
  .ab-odt-037 .ODT037-hero__intro {
    flex: 1 1 0;
    gap: 16px;
    min-width: 0;
    max-width: 574px;
  }
  .ab-odt-037 .ODT037-hero__title {
    font-size: clamp(2.25rem, 3.334vw, 3rem);
    line-height: 1.2084;
  }
  .ab-odt-037 .ODT037-hero__lead {
    font-size: 1.125rem;
    line-height: 26px;
  }
  .ab-odt-037 .ODT037-hero__media {
    gap: 4px;
    width: min(624px, 49%);
    height: auto;
    aspect-ratio: 624/356;
    margin-left: auto;
    margin-top: 10px;
    overflow: hidden;
  }
  .ab-odt-037 .ODT037-hero__namecard {
    position: absolute;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 88%;
    padding: 8px 12px;
    background-color: #ffffff;
    border: 1px solid #e2eff4;
    border-radius: 8px;
    font-size: 0.875rem;
    line-height: 20px;
    text-align: center;
    white-space: nowrap;
  }
  .ab-odt-037 .ODT037-hero__namecard-name {
    font-family: "Nunito Sans", sans-serif;
    font-weight: 700;
    color: #1d1d1d;
  }
  .ab-odt-037 .ODT037-hero__namecard-role {
    font-family: "Nunito Sans", sans-serif;
    font-weight: 400;
    color: #4d4d4d;
  }
  .ab-odt-037 .ODT037-hero__names {
    display: none;
  }
  .ab-odt-037 .ODT037-hero__path {
    gap: 16px;
  }
  .ab-odt-037 .ODT037-hero__steps {
    flex-direction: row;
    align-items: flex-start;
    gap: clamp(12px, 1.7vw, 24px);
  }
  .ab-odt-037 .ODT037-hero__step {
    flex: 1 0 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
    padding: clamp(14px, 1.8vw, 20px);
    overflow: visible;
  }
  .ab-odt-037 .ODT037-hero__step-num {
    display: none;
  }
  .ab-odt-037 .ODT037-hero__step-label {
    display: block;
    font-family: "Nunito Sans", sans-serif;
    font-weight: 400;
    font-size: 1rem;
    line-height: 24px;
    color: #1d1d1d;
  }
  .ab-odt-037 .ODT037-hero__step-body,
  .ab-odt-037 .ODT037-hero__step-head {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ab-odt-037 .ODT037-hero__price-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .ab-odt-037 .ODT037-hero__step-title {
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    line-height: 32px;
  }
  .ab-odt-037 .ODT037-hero__step-sub {
    font-size: 1rem;
    line-height: 24px;
  }
  .ab-odt-037 .ODT037-hero__step-price {
    font-size: clamp(1.5rem, 2.4vw, 2rem);
    line-height: 42px;
    text-align: left;
    white-space: nowrap;
  }
  .ab-odt-037 .ODT037-hero__price-d {
    display: inline;
  }
  .ab-odt-037 .ODT037-hero__price-m {
    display: none;
  }
  .ab-odt-037 .ODT037-hero__pill {
    margin-top: 0;
    padding: 4px 8px;
    background-color: #ffffff;
    border-radius: 4px;
    line-height: 24px;
    white-space: nowrap;
    font-size: clamp(0.8125rem, 1.2vw, 1rem);
  }
  .ab-odt-037 .ODT037-hero__why-wrap {
    position: relative;
    margin-top: 0;
  }
  .ab-odt-037 .ODT037-hero__note-text {
    font-size: 1.125rem;
    line-height: 26px;
  }
  .ab-odt-037 .ODT037-hero__ctas {
    flex-direction: row;
    align-items: center;
    gap: 16px;
    margin-top: 0;
  }
  .ab-odt-037 .ODT037-hero__cta {
    flex: 1 0 0;
    min-width: 0;
    height: 51px;
    font-size: 1.125rem;
    line-height: 26px;
  }
  .ab-odt-037 .ODT037-hero__cta--primary {
    border-width: 0;
  }
  .ab-odt-037 .ODT037-hero__trust {
    gap: 24px;
  }
  .ab-odt-037 .ODT037-hero__trust-list {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 12px;
    font-size: clamp(17px, 1.25vw, 18px);
    line-height: 26px;
    text-align: left;
  }
  .ab-odt-037 .ODT037-hero__trust-item {
    flex: 1 0 0;
    min-width: -moz-max-content;
    min-width: max-content;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-family: "Nunito Sans", sans-serif;
    font-weight: 400;
    line-height: 26px;
    color: #1d1d1d;
    white-space: nowrap;
  }
  .ab-odt-037 .ODT037-hero__trust-item svg {
    display: block;
    flex-shrink: 0;
    width: 20.4px;
    height: 20.4px;
  }
  .ab-odt-037 .ODT037-hero__trust-item:not(:last-child)::after {
    content: none;
  }
  .ab-odt-037 .ODT037-hero__trust-d {
    display: inline;
  }
  .ab-odt-037 .ODT037-hero__trust-m {
    display: none;
  }
}
`;
      document.head.appendChild(style);
      setTimeout(() => {
        clearInterval(interval); // Clear the interval after 5 seconds
      }, 5000);
    }
  }, 100); // Check every 100ms for <head>
})();
(function () {
  const globalVariables = {
    pageInitials: "ab-odt-037",
  };
  const content = {
    title: "Find out if you qualify for TRT.",
    titleAccent: "Test from £19.",
    lead: "One test at home or in clinic. If your level is low, a second test confirms it and a GP takes you through your options.",
    steps: [
      {
        num: 1,
        label: "STEP 1",
        title: "Testosterone test",
        price: "£19",
        sub: "At home or in 35+ clinics",
      },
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
      {
        type: "primary",
        text: "Check my testosterone - £19",
        href: "/products/testosterone-blood-test",
      },
      {
        type: "secondary",
        text: "Already on TRT? Transfer - £19.99",
        href: "/products/trt-programme-transfer-consultation",
      },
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
      setTimeout(
        () => waitForElem(predicate, callback, timer - frequency),
        frequency,
      );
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
    if (!step.priceMobile)
      return `<span class="ODT037-hero__step-price">${step.price}</span>`;
    const lines = step.priceMobile
      .map((line) => `<span class="ODT037-hero__price-line">${line}</span>`)
      .join("");
    return `<span class="ODT037-hero__step-price"><span class="ODT037-hero__price-d">${step.price}</span><span class="ODT037-hero__price-m">${lines}</span></span>`;
  };
  const getStepHTML = (step) => {
    const pill = step.pill
      ? `<span class="ODT037-hero__pill">${step.pill}</span>`
      : "";
    const after = step.why
      ? getWhyHTML(step.why)
      : `<p class="ODT037-hero__step-sub">${step.sub}</p>`;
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
    const links = content.ctas
      .map(
        (c) =>
          `<a class="ODT037-hero__cta ODT037-hero__cta--${c.type}" href="${c.href}">${c.text}</a>`,
      )
      .join("");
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
        const label = t.mobile
          ? `<span class="ODT037-hero__trust-d">${t.desktop}</span><span class="ODT037-hero__trust-m">${t.mobile}</span>`
          : t.desktop;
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
    const anchor = document.querySelector(
      "main#site-main > .shopify-section.slideshow--section",
    );
    if (!anchor || document.querySelector(".ODT037-hero")) return false;
    anchor.insertAdjacentHTML("beforebegin", getHeroHTML());
    return !!document.querySelector(".ODT037-hero");
  };

  const hideContent = () => {
    document.querySelectorAll(".shopify-section").forEach((item) => {
      const headingELement = item.querySelector(
        ".rte h2, h2[class*='ai-step-pictogram__title']",
      );
      if (!headingELement) return;
      const headingText = headingELement.textContent.trim();
      if (
        headingText.includes("EXPERT LEVEL CARE") ||
        headingText.includes("FROM DIAGNOSIS TO PLAN IN 4 SIMPLE STEPS")
      ) {
        item.classList.add("ab-hidden");
      }
    });
  };

  const initTrustpilot = () => {
    const widget = document.querySelector(
      ".ODT037-hero__trustpilot .trustpilot-widget",
    );
    if (!widget) return;

    const loadWidget = () => {
      if (
        !widget.querySelector("iframe") &&
        window.Trustpilot &&
        typeof window.Trustpilot.loadFromElement === "function"
      ) {
        window.Trustpilot.loadFromElement(widget, true);
      }
    };

    if (
      window.Trustpilot &&
      typeof window.Trustpilot.loadFromElement === "function"
    ) {
      loadWidget();
      return;
    }

    if (!document.querySelector('script[src*="tp.widget.bootstrap.min.js"]')) {
      const script = document.createElement("script");
      script.src =
        "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js";
      script.async = true;
      document.head.appendChild(script);
    }

    waitForElem(
      () =>
        !!(
          window.Trustpilot &&
          typeof window.Trustpilot.loadFromElement === "function"
        ),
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
    () =>
      document.querySelector(`body:not(.${globalVariables.pageInitials})`) &&
      document.querySelector(
        "main#site-main > .shopify-section.slideshow--section",
      ),
    () => {
      document
        .querySelector("body")
        .classList.add(globalVariables.pageInitials);
      init();
    },
  );
})();
