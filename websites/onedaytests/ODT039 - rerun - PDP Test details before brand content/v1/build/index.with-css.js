(function () {
  var interval = setInterval(function () {
    if (document.head) {
      // Check if <head> exists
      clearInterval(interval); // Stop checking once found
      var style = document.createElement("style");
      style.innerHTML = `.AB-ODT039-RERUN .site-footer-information {
  overflow: hidden;
}
.AB-ODT039-RERUN .ab-hidden {
  display: none !important;
}
.AB-ODT039-RERUN #biomarkers_anchor,
.AB-ODT039-RERUN .metafield-rich_text_field:has(#biomarkers_anchor) {
  display: none;
}
.AB-ODT039-RERUN .tiles-section:has(.trustpilot-widget) {
  padding-bottom: 40px !important;
}
.AB-ODT039-RERUN
  .custom-liquid--container:has(#biomarkers_anchor)
  .rich-text--container,
.AB-ODT039-RERUN .ab-full-width-card {
  padding-left: 0;
  padding-right: 0;
  max-width: none;
}
.AB-ODT039-RERUN
  .custom-liquid--container:has(#biomarkers_anchor)
  .rich-text--container
  .funky_list
  li,
.AB-ODT039-RERUN .ab-full-width-card .funky_list li {
  margin: 0;
  padding: 64px 16px 56px;
}
.AB-ODT039-RERUN .shopify-section:has(.glider-contain) > .tiles-section {
  padding-top: 56px !important;
}
.AB-ODT039-RERUN .rich-text--container {
  margin-top: 56px;
}
.AB-ODT039-RERUN .ab-overview-section .rich-text--container > div {
  padding: 56px 16px;
}
.AB-ODT039-RERUN .ab-overview-section .metafield-rich_text_field {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.AB-ODT039-RERUN .ab-overview-section h2 {
  margin-top: 0;
  margin-bottom: 24px;
}
.AB-ODT039-RERUN .ab-overview-section p {
  margin: 0;
  font-weight: 400;
  font-size: 17px;
  line-height: 24px;
  letter-spacing: 0px;
  color: #222222;
}
.AB-ODT039-RERUN .ab-overview-section b {
  font-weight: 800;
}
.AB-ODT039-RERUN .ab-health-dashboard-section .rte > h3:first-child {
  margin-top: 0;
}
.AB-ODT039-RERUN .ab-right-for-you li {
  margin: 0;
  padding: 64px 16px 56px;
}
.AB-ODT039-RERUN .ab-right-for-you h4 {
  font-weight: 700;
  font-size: 27px;
  line-height: 35px;
  letter-spacing: 0px;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.AB-ODT039-RERUN .ab-right-for-you p.ab-right-for-you-subtitle {
  margin-bottom: 24px;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0px;
  color: #222222;
}
.AB-ODT039-RERUN .ab-right-for-you-card-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.AB-ODT039-RERUN .ab-right-for-you-card {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
}
.AB-ODT039-RERUN .ab-right-for-you-card::before {
  content: "";
  background-image: url('data:image/svg+xml,<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.6568 2.34313C12.1458 0.832156 10.1369 0 8 0C5.86312 0 3.85413 0.832156 2.34313 2.34313C0.832156 3.85413 0 5.86312 0 8C0 10.1369 0.832156 12.1458 2.34313 13.6568C3.85409 15.1678 5.86312 16 8 16C10.1369 16 12.1458 15.1678 13.6568 13.6569C15.1678 12.1458 16 10.1369 16 8C16 5.86312 15.1678 3.85416 13.6568 2.34313ZM11.8221 6.09603L7.35128 10.5668C7.30781 10.6104 7.25614 10.645 7.19926 10.6686C7.14239 10.6921 7.08141 10.7042 7.01984 10.7041C6.95827 10.7042 6.89729 10.6921 6.84041 10.6686C6.78352 10.645 6.73185 10.6104 6.68837 10.5668L4.17794 8.05644C3.99487 7.87341 3.99487 7.57662 4.17794 7.39353C4.36097 7.21047 4.65778 7.21047 4.84084 7.39353L7.01984 9.5725L11.1592 5.43313C11.3422 5.25006 11.639 5.25006 11.8221 5.43313C12.0051 5.61619 12.0051 5.91297 11.8221 6.09603Z" fill="%23006EB3"/></svg>');
  background-repeat: no-repeat;
  background-size: contain;
  width: 16px;
  min-width: 16px;
  height: 16px;
  min-height: 16px;
  margin-top: 4px;
}
.AB-ODT039-RERUN .ab-right-for-you-card p {
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 0px;
  color: #222222;
}
.AB-ODT039-RERUN .custom-html--container,
.AB-ODT039-RERUN .custom-liquid--container {
  margin-top: 56px;
}
@media screen and (min-width: 768px) {
  .AB-ODT039-RERUN .ab-right-for-you h4 br {
    display: none;
  }
}
@media screen and (min-width: 860px) {
  .AB-ODT039-RERUN .rich-text--container {
    margin-top: 56px;
  }
  .AB-ODT039-RERUN .custom-liquid--container .rich-text-alignment-left {
    padding-left: 0;
    padding-right: 0;
  }
  .AB-ODT039-RERUN .ab-overview-section .rich-text--container > div {
    padding: 56px 16px;
  }
  .AB-ODT039-RERUN .ab-right-for-you h4 {
    font-weight: 700;
    font-size: 32px;
    line-height: 40px;
    margin-bottom: 8px;
  }
  .AB-ODT039-RERUN .ab-right-for-you-card-list {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }
  .AB-ODT039-RERUN .ab-right-for-you-card {
    flex: 1 1 calc(50% - 4px);
    background-color: #ffffff;
    border-radius: 8px;
    padding: 24px 23px;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 12px;
  }
  .AB-ODT039-RERUN .ab-right-for-you-card::before {
    background-repeat: no-repeat;
    background-size: contain;
    width: 16px;
    min-width: 16px;
    height: 16px;
    min-height: 16px;
    margin-top: 4px;
  }
  .AB-ODT039-RERUN .ab-right-for-you-card p {
    font-size: 16px;
    line-height: 24px;
  }
}
.AB-ODT039-RERUN .ab-biomarkers {
  scroll-margin-top: 120px;
}
.AB-ODT039-RERUN .ab-biomarkers .rich-text--container {
  margin-top: 56px;
  padding: 0;
}
.AB-ODT039-RERUN .ab-biomarkers .ab-container {
  border-top: 8px solid #006eb3;
  background-color: #e2eff4;
  border-radius: 8px;
  box-shadow: 0px 4px 8px 3px rgba(0, 0, 0, 0.1490196078);
  overflow: hidden;
  padding: 64px 16px 56px;
  margin: auto 16px;
}
.AB-ODT039-RERUN .ab-biomarkers h2 {
  font-weight: 700;
  font-size: 27px;
  line-height: 35px;
  letter-spacing: 0px;
  text-transform: uppercase;
  margin: 0 0 10px;
}
.AB-ODT039-RERUN .ab-biomarkers h2 span {
  color: #c0302e;
}
.AB-ODT039-RERUN .ab-biomarkers .item:first-child {
  border-top: 1px solid #5e5e5e;
}
.AB-ODT039-RERUN .ab-biomarkers .item {
  border-bottom: 1px solid #5e5e5e;
}
.AB-ODT039-RERUN .ab-biomarkers .item button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  gap: 10px;
  width: 100%;
  padding: 16px 12px;
  background: none;
  border: 0;
  font-family: inherit;
  font-weight: 700;
  font-size: 18px;
  line-height: 26px;
  letter-spacing: 0px;
  text-transform: capitalize;
  color: #1d1d1d;
  text-align: left;
}
.AB-ODT039-RERUN .ab-biomarkers .item button::after {
  content: "";
  width: 8px;
  height: 8px;
  margin: 0 6px 4px 16px;
  border: solid #000000;
  border-width: 0 2px 2px 0;
  transform: rotate(-45deg);
  transition: transform 0.2s;
}
.AB-ODT039-RERUN .ab-biomarkers .item button[aria-expanded="true"]::after {
  transform: rotate(45deg);
}
.AB-ODT039-RERUN .ab-biomarkers .panel {
  color: #444;
  font-size: 16px;
  line-height: 24px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 0;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
  will-change: height;
}
.AB-ODT039-RERUN .ab-biomarkers .panel:not([hidden]) {
  height: 100%;
  max-height: 1000px;
  margin-bottom: 16px;
}
.AB-ODT039-RERUN .ab-biomarkers .panel em {
  display: block;
}
.AB-ODT039-RERUN .ab-biomarkers .panel ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.AB-ODT039-RERUN .ab-biomarkers .panel li {
  margin: 0;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
}
.AB-ODT039-RERUN .ab-biomarkers .panel li::before {
  content: "";
  width: 4px;
  height: 4px;
  flex-shrink: 0;
  border-radius: 50%;
  background-color: #046e82;
}
.AB-ODT039-RERUN .ab-biomarkers .panel a {
  color: #0e6e8c;
  text-decoration: none;
}
.AB-ODT039-RERUN .ab-biomarkers .panel a:hover {
  text-decoration: none;
}
.AB-ODT039-RERUN .ab-biomarkers .panel p {
  margin: 0;
}
.AB-ODT039-RERUN .ab-biomarkers .panel > * {
  margin: 0;
}
@media screen and (min-width: 860px) {
  .AB-ODT039-RERUN .ab-biomarkers h2 {
    font-size: 27px;
    line-height: 38px;
  }
}
@media screen and (min-width: 1024px) {
  .AB-ODT039-RERUN .ab-biomarkers .ab-container {
    max-width: 1360px;
    width: calc(100% - 50px);
    margin: 0 auto 24px;
  }
  .AB-ODT039-RERUN .ab-biomarkers h2 {
    margin: 0;
    margin-bottom: 24px;
  }
  .AB-ODT039-RERUN .ab-biomarkers .item button {
    letter-spacing: 0px;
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
// https://onedaytests.com/products/ultimate-longevity-blood-test

(async () => {
  const TEST_CONFIG = {
    page_initials: "AB-ODT039-RERUN",
    test_variation: 1,
    test_version: 0.0001,
  };

  const { page_initials, test_variation, test_version } = TEST_CONFIG;

  const DATA = [
    {
      title: "Full Blood Count",
      description:
        "This part of the panel checks overall health by measuring red and white blood cells, <a href='/pages/haemoglobin-hgb-description-and-reference-ranges' title='Haemoglobin'>haemoglobin</a>, haematocrit, and <a href='/pages/platelets-plt-description-and-reference-ranges' title='Platelets'>platelets</a> to detect conditions like anaemia, infections, and blood disorders.",
      items: [
        [
          "White Blood Cell Count (WBC)",
          "/pages/white-blood-cell-count-wbc-description-and-reference-ranges",
        ],
        [
          "Red Blood Cell Count (RBC)",
          "/pages/red-blood-cell-count-rbc-description-and-reference-ranges",
        ],
        [
          "Haemoglobin (HGB)",
          "/pages/haemoglobin-hgb-description-and-reference-ranges",
        ],
        [
          "Hematocrit (HCT)",
          "/pages/hematocrit-hct-description-and-reference-ranges",
        ],
        [
          "Mean Corpuscular Volume (MCV)",
          "/pages/mean-corpuscular-volume-mcv-description-and-reference-ranges",
        ],
        [
          "Mean Corpuscular Haemoglobin (MCH)",
          "/pages/mean-corpuscular-haemoglobin-mch-description-and-reference-ranges",
        ],
        [
          "Mean Corpuscular Haemoglobin Concentration (MCHC)",
          "/pages/mean-corpuscular-haemoglobin-concentration-mchc-description-and-reference-ranges",
        ],
        [
          "Red Cell Distribution Width (RDW)",
          "/pages/red-cell-distribution-width-rdw-description-and-reference-ranges",
        ],
        [
          "Platelets (PLT)",
          "/pages/platelets-plt-description-and-reference-ranges",
        ],
        [
          "Mean Platelet Volume (MPV)",
          "/pages/mean-platelet-volume-mpv-description-and-reference-ranges",
        ],
        [
          "Lymphocytes (LYM)",
          "/pages/lymphocytes-lym-description-and-reference-ranges",
        ],
        [
          "Monocytes (MON)",
          "/pages/monocytes-mon-description-and-reference-ranges",
        ],
        [
          "Neutrophils (NEU)",
          "/pages/neutrophils-neu-description-and-reference-ranges",
        ],
        [
          "Eosinophils (EOS)",
          "/pages/eosinophils-eos-description-and-reference-ranges",
        ],
        [
          "Basophils (BAS)",
          "/pages/basophils-bas-description-and-reference-ranges",
        ],
      ],
    },
    {
      title: "Thyroid Function and Antibodies",
      description:
        "A thyroid function part of this blood test that checks levels of <a href='/pages/triiodothyronine-t3-description-and-reference-ranges' title='Triiodothyronine'>triiodothyronine</a> (<a href='/pages/triiodothyronine-t3-description-and-reference-ranges' title='T3'>T3</a>), <a href='/pages/thyroxine-t4-description-and-reference-ranges' title='Thyroxine'>thyroxine</a> (<a href='/pages/thyroxine-t4-description-and-reference-ranges' title='T4'>T4</a>), and thyroid-stimulating hormone (<a href='/pages/thyroid-stimulating-hormone-tsh-description-and-reference-ranges' title='TSH'>TSH</a>), as well as antibodies, to diagnose thyroid disorders like hypothyroidism or hyperthyroidism.",
      items: [
        ["Unbound thyroxine (Free T4)", ""],
        ["Unbound triiodothyronine (Free T3)", ""],
        [
          "Thyroid Stimulating Hormone (TSH)",
          "/pages/thyroid-stimulating-hormone-tsh-description-and-reference-ranges",
        ],
        [
          "Thyroglobulin antibodies (TG Ab)",
          "/pages/thyroglobulin-tga-description-and-reference-ranges",
        ],
        [
          "Thyroid peroxidase antibodies (TPO Ab)",
          "/pages/thyroid-peroxidase-description-and-reference-ranges",
        ],
      ],
    },
    {
      title: "Micronutrients and Vitamins",
      description:
        "Here we measure a range of vitamins and minerals to detect deficiencies that can impact energy, immunity, and overall health.",
      items: [
        [
          "Active Vitamin B12",
          "/pages/vitamin-b12-description-and-reference-ranges",
        ],
        ["Total Vitamin B12", ""],
        ["Vitamin D", "/pages/vitamin-d-description-and-reference-ranges"],
        [
          "Vitamin B9 (Folate serum)",
          "/pages/vitamin-b9-folate-description-and-reference-ranges",
        ],
        ["Ferritin", "/pages/ferritin-description-and-reference-ranges"],
        ["Iron", "/pages/iron-description-and-reference-ranges"],
        ["Transferrin", ""],
        ["Zinc", ""],
        [
          "Total Iron Binding Capacity (TIBC)",
          "/pages/total-iron-binding-capacity-tibc-description-and-reference-ranges",
        ],
      ],
    },
    {
      title: "Amino Acids",
      description:
        "This vital amino acid assesses the risk of heart disease, stroke, B12, and folate deficiencies.",
      items: [["Homocysteine", ""]],
    },
    {
      title: "Diabetes",
      description:
        "This measures your average blood sugar levels over the past 2-3 months to help diagnose and monitor diabetes or pre-diabetes.",
      items: [
        [
          "HbA1c",
          "/pages/haemoglobin-a1c-hba1c-description-and-reference-ranges",
        ],
      ],
    },
    {
      title: "Hormones",
      description:
        "The backbone of the test - this measures levels of key hormones to assess hormonal balance and diagnose conditions related to fertility, metabolism, stress, and more.",
      items: [
        [
          "Oestradiol/estrogen",
          "/pages/oestradiol-description-and-reference-ranges",
        ],
        [
          "Luteinizing Hormone (LH)",
          "/pages/luteinising-hormone-lh-description-and-reference-ranges",
        ],
        [
          "Follicle Stimulating Hormone (FSH)",
          "/pages/follicle-stimulating-hormone-fsh-description-and-reference-ranges",
        ],
        [
          "Sex Hormone Binding Globulin (SHBG)",
          "/pages/sex-hormone-binding-globulin-shbg-description-and-reference-ranges",
        ],
        [
          "Total Testosterone",
          "/pages/testosterone-description-and-reference-ranges",
        ],
        [
          "Free Testosterone",
          "/pages/free-testosterone-description-and-reference-ranges",
        ],
        ["Testosterone to Free Testosterone Ratio", ""],
        [
          "Testosterone to Cortisol Ratio",
          "/pages/testosterone-to-cortisol-ratio-description-and-reference-ranges",
        ],
        ["Prolactin", "/pages/prolactin-description-and-reference-ranges"],
        ["Cortisol", "/pages/cortisol-description-and-reference-ranges"],
        [
          "Free Androgen Index (FAI)",
          "/pages/free-androgen-index-fai-description-and-reference-ranges",
        ],
        ["DHEA Sulphate", ""],
      ],
    },
    {
      title: "Kidney Function",
      description:
        "This checks how well your kidneys are working and to detect kidney disease or monitor existing conditions.",
      items: [
        ["Creatinine", "/pages/creatinine-description-and-reference-ranges"],
        [
          "eGFR (CKD-EPI 2009 formula)",
          "/pages/egfr-description-and-reference-ranges",
        ],
        ["Urea", "/pages/urea-description-and-reference-ranges"],
        ["Uric acid", "/pages/uric-acid-description-and-reference-ranges"],
      ],
    },
    {
      title: "Liver Function",
      description:
        "This measures enzymes, proteins, and <a href='/pages/bilirubin-description-and-reference-ranges' title='Bilirubin'>bilirubin</a> levels to assess liver health and detect conditions like hepatitis, liver damage, or inflammation.",
      items: [
        [
          "Globulin calculation",
          "/pages/globulin-description-and-reference-ranges",
        ],
        ["Albumin", "/pages/albumin-description-and-reference-ranges"],
        [
          "Total protein",
          "/pages/total-protein-description-and-reference-ranges",
        ],
        ["Total Bilirubin", ""],
        [
          "Alanine Aminotransferase (ALT)",
          "/pages/alt-description-and-reference-ranges",
        ],
        [
          "Gamma-Glutamyl Transferase (GGT)",
          "/pages/ggt-description-and-reference-ranges",
        ],
        [
          "Alkaline Phosphatase (ALP)",
          "/pages/alp-description-and-reference-ranges",
        ],
        [
          "Aspartate Aminotransferase (AST)",
          "/pages/ast-description-and-reference-ranges",
        ],
      ],
    },
    {
      title: "Basic Cholesterol",
      description:
        "Also known as a lipid panel, this measures key markers to assess heart disease risk and monitor cardiovascular health.",
      items: [
        [
          "LDL cholesterol",
          "/pages/low-density-lipoprotein-hdl-description-and-reference-ranges",
        ],
        [
          "Non-HDL cholesterol",
          "/pages/non-hdl-cholesterol-description-and-reference-ranges",
        ],
        [
          "HDL cholesterol",
          "/pages/high-density-lipoprotein-hdl-description-and-reference-ranges",
        ],
        [
          "Total cholesterol",
          "/pages/total-cholesterol-description-and-reference-ranges",
        ],
        ["Total cholesterol/HDL ratio", ""],
        [
          "Triglycerides",
          "/pages/triglycerides-description-and-reference-ranges",
        ],
      ],
    },
    {
      title: "Advanced Cholesterol",
      description:
        "Together with the basic lipid function above we also measure the ultimate Apos/Lipos for a complete picture of your cholesterol status.",
      items: [
        ["Apolipoprotein A1 (Apo A)", ""],
        ["Apolipoprotein B (Apo B)", ""],
        ["Apo B to Apo A1 Ratio", ""],
        ["Lipoprotein (a) (Lipo A)", ""],
      ],
    },
    {
      title: "Inflammation",
      description:
        "Training hard? These are the markers for your performance, as well as detection and monitoring inflammation in the body caused by infections, autoimmune disorders, or chronic diseases.",
      items: [
        ["C-Reactive protein", ""],
        ["Creatine Kinase (CK)", "/pages/ck-description-and-reference-ranges"],
      ],
    },
    {
      title: "Advanced Electrolytes",
      description:
        "This assesses hydration, muscle function, nerve signaling, and overall electrolyte balance.",
      items: [
        ["Magnesium", "/pages/magnesium-description-and-reference-ranges"],
        ["Potassium", "/pages/potassium-description-and-reference-ranges"],
        ["Total Calcium", "/pages/calcium-description-and-reference-ranges"],
        ["Corrected Calcium", ""],
        ["Sodium", "/pages/sodium-description-and-reference-ranges"],
        ["Chloride", ""],
      ],
    },
    {
      title: "Immunoglobulins",
      description:
        "Biomarker to assess immune function and help detect <a href='/pages/immunoglobulin-a-iga-description-and-reference-ranges' title='IgA'>IgA</a> deficiency or immune-related conditions.",
      items: [["Total IgA", ""]],
    },
    {
      title: "You Should Also Consider Adding",
      notes: [
        'If your investigation covers nutrition and supplementation, then you can add the <a href="/products/ultimate-omega-3-and-6-fatty-acids-blood-test" title="Omega 3 and Omega 6 Fatty Acids Investigation blood test">Omega 3 and 6 Fatty Acids</a> investigation to this test. This is frequently added to this test.',
      ],
    },
  ];

  const RIGHT_FOR_YOU_CARDS = [
    "Get our most detailed health check - 74 biomarkers in one test",
    "Understand heart health risk, including advanced markers like ApoB",
    "Check a full hormone profile, for men and women",
    "Track how training, diet or lifestyle changes affect your health",
  ];

  async function waitForElementAsync(
    predicate,
    timeout = 20000,
    frequency = 150,
  ) {
    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      if (typeof predicate === "function" && predicate()) {
        return resolve(true);
      }

      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;

        if (elapsed >= timeout) {
          clearInterval(interval);
          return reject(
            new Error(
              `Timeout of ${timeout}ms reached while waiting for condition: ${predicate.toString()}`,
            ),
          );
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

  function findSectionByHeading(headingSelector, text) {
    return qq(".shopify-section").find((section) => {
      const heading = q(section, headingSelector);
      return (
        heading &&
        heading.textContent.trim().toUpperCase() === text.toUpperCase()
      );
    });
  }

  function getLinkLayout([label, href]) {
    return `<li>${href ? `<a href="${href}">${label}</a>` : `<p>${label}</p>`}</li>`;
  }

  function getBiomarkersLayout() {
    return /* HTML */ `
      <section id="ab_biomarkers" class="ab-section ab-biomarkers">
        <div class="rich-text--container rich-text-full-width rich-text-block">
          <div class="ab-container">
            <h2 id="title"><span>74</span> Biomarkers in 13 Groups</h2>
            <div id="accordion">
              ${DATA.map(
                ({ title, description, items = [], notes = [] }) => /* HTML */ `
                  <div class="item">
                    <button type="button" aria-expanded="false">
                      ${title}${items.length ? ` (${items.length})` : ""}
                    </button>
                    <div class="panel" hidden>
                      ${description ? `<em>${description}</em>` : ""}
                      ${items.length
                        ? `<ul>${items.map(getLinkLayout).join("")}</ul>`
                        : ""}
                      ${notes.map((n) => `<p>${n}</p>`).join("")}
                    </div>
                  </div>
                `,
              ).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function getIsThisTestRightForYouLayout() {
    return /* HTML */ `
      <section class="ab-section ab-right-for-you">
        <div
          class="rich-text--container rich-text-full-width rich-text-block rich-text-alignment-left"
        >
          <div class="rich-text-content rte" data-rte="">
            <div class="funky_list">
              <ol role="list" style="--length: 1;">
                <li style="--i: 1;">
                  <h4>
                    IS THIS TEST RIGHT <br /><span style="color: #BD3332;"
                      >FOR YOU</span
                    >?
                  </h4>
                  <p class="ab-right-for-you-subtitle">
                    This test is a good fit if you want to:
                  </p>
                  <div class="ab-right-for-you-card-list">
                    ${RIGHT_FOR_YOU_CARDS.map(
                      (text) => /* HTML */ `
                        <div class="ab-right-for-you-card">
                          <p>${text}</p>
                        </div>
                      `,
                    ).join("")}
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function getOverviewInnerLayout() {
    return /* HTML */ `
      <p>
        Longevity starts with knowing your numbers. This is our most extensive
        health check, covering <b>74 biomarkers in 13 groups</b> - from your
        hormones and heart health to organ function, inflammation and nutrition
        - so you can look after your long-term health, not just how you feel
        today.
      </p>
      <p>
        Go beyond a standard cholesterol test with advanced heart markers such
        as <b>ApoB and Lipoprotein (a)</b>. See how your liver, kidneys and
        thyroid are working, and check your vitamin, mineral and blood sugar
        (HbA1c) levels - all in one test.
      </p>
      <p>
        Some of these biomarkers are delicate and must reach the lab quickly, so
        this test is <b>clinic only</b>. Your sample goes from our own clinics
        straight to our own UK-based laboratory, with results usually in
        <b>1-2 working days</b>, explained in your
        <b>free online Health Dashboard</b>. Ideal for regular health monitoring
        - check out our subscription plans to see how you could save.
      </p>
      <p>Know where you stand - and track it over time.</p>
    `;
  }

  function updateBiomarkersAnchor() {
    const anchorLink = q("a[href='#biomarkers_anchor']");
    if (anchorLink) {
      anchorLink.href = "#ab_biomarkers";
    }
  }

  function updateOverviewSection() {
    const overviewSection = findSectionByHeading(
      "h2",
      "ULTIMATE LONGEVITY BLOOD TEST OVERVIEW",
    );
    if (!overviewSection) return;

    overviewSection.classList.add("ab-overview-section");
    const contentField = q(overviewSection, ".metafield-rich_text_field");
    if (contentField) {
      contentField.innerHTML = getOverviewInnerLayout();
    }

    if (!q("#ab_biomarkers")) {
      overviewSection.insertAdjacentHTML("afterend", getBiomarkersLayout());
    }
  }

  function replaceLegacyTextAndBiomarkers() {
    const legacyTextContainer = qq(
      ".custom-liquid--section .rich-text--container",
    ).find(
      (container) =>
        q(container, "#biomarkers_anchor") ||
        (q(container, "h2") &&
          q(container, "h2").textContent.trim().toUpperCase() ===
            "ULTIMATE LONGEVITY BLOOD TEST"),
    );
    if (!legacyTextContainer) return;

    if (!q(".ab-right-for-you")) {
      legacyTextContainer.insertAdjacentHTML(
        "beforebegin",
        getIsThisTestRightForYouLayout(),
      );
    }
    legacyTextContainer.classList.add("ab-hidden");

    const customLiquidContainer = legacyTextContainer.parentElement;
    if (!customLiquidContainer) return;

    qq(customLiquidContainer, ":scope > .rich-text--container").forEach(
      (container) => {
        if (container === legacyTextContainer) return;
        container.classList.remove("rich-text-wide");
        container.classList.add("rich-text-full-width", "ab-full-width-card");
      },
    );
  }

  function relocateShareYourStoryAndDashboard() {
    const gpViewSection = findSectionByHeading(
      "h2",
      "DR. ADAM STATEN - GP VIEW AND RED FLAG SYMPTOMS",
    );
    const shareYourStorySection = q(".shopify-section:has(.glider-contain)");
    if (!gpViewSection || !shareYourStorySection) return;

    gpViewSection.insertAdjacentElement("afterend", shareYourStorySection);

    const rte = q(gpViewSection, ".rte");
    const dashboardHeading =
      rte &&
      qq(rte, "h3").find(
        (h) => h.textContent.trim() === "Your Results and Health Dashboard",
      );
    if (!dashboardHeading || q(".ab-health-dashboard-section")) return;

    const existingBox = q(gpViewSection, "[class^='odt-rich-text-box-']");
    const boxClass = existingBox
      ? existingBox.className
      : "ab-health-dashboard-box";

    shareYourStorySection.insertAdjacentHTML(
      "afterend",
      /* HTML */ `
        <div class="shopify-section ab-health-dashboard-section">
          <section
            class="rich-text--container rich-text-full-width"
            style="padding-block: clamp(0px, 0vw, 0px) clamp(0px, 0vw, 0px);"
          >
            <div class="${boxClass}">
              <div class="rte"></div>
            </div>
          </section>
        </div>
      `,
    );

    const dashboardRte = q(".ab-health-dashboard-section .rte");
    if (!dashboardRte) return;

    const nodesToMove = [];
    let cursor = dashboardHeading;
    while (cursor) {
      const next = cursor.nextElementSibling;
      nodesToMove.push(cursor);
      cursor = next;
    }
    nodesToMove.forEach((node) => dashboardRte.appendChild(node));
  }

  function initAccordionEvents() {
    const accordion = q(".ab-biomarkers #accordion");
    if (!accordion || accordion.dataset.abBound === "true") return;
    accordion.dataset.abBound = "true";

    accordion.addEventListener("click", ({ target }) => {
      const btn = target.closest("button");
      if (!btn) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      btn.nextElementSibling.hidden = open;
    });
  }

  function updateLayout() {
    updateBiomarkersAnchor();
    updateOverviewSection();
    replaceLegacyTextAndBiomarkers();
    relocateShareYourStoryAndDashboard();
    initAccordionEvents();
  }

  function init() {
    if (window[page_initials] === true) return;
    q("body").classList.add(
      page_initials,
      `${page_initials}--v${test_variation}`,
      `${page_initials}--version:${test_version}`,
    );
    window[page_initials] = true;

    updateLayout();
  }

  function checkForItems() {
    return !!(
      q(
        `body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`,
      ) && findSectionByHeading("h2", "ULTIMATE LONGEVITY BLOOD TEST OVERVIEW")
    );
  }

  try {
    await waitForElementAsync(checkForItems);
    init();
  } catch (error) {
    return false;
  }
})();
