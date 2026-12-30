(function () {
  var interval = setInterval(function () {
    if (document.head) {
      // Check if <head> exists
      clearInterval(interval); // Stop checking once found
      var style = document.createElement("style");
      style.innerHTML = `.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .custom-discount-form:has(+ .ab-estimated-points) {
  margin-bottom: 0;
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .ab-estimated-points--flyout {
  padding: 9px 0 9px;
  margin-bottom: 16px;
  border-bottom: 1px solid #ccc;
  font-family: var(--font-body, "DM Sans", sans-serif);
  font-size: 14px;
  line-height: 20px;
  color: var(--color-text-popups-drawers, #393939);
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .ab-estimated-points--flyout:first-child {
  padding-top: 0;
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .ab-estimated-points--flyout
  .ab-estimated-points__text,
.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .ab-estimated-points--flyout
  .ab-estimated-points__subtext {
  margin: 0;
  font-weight: 400;
  white-space: normal;
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .ab-estimated-points--flyout
  .ab-estimated-points__value {
  font-weight: 700;
  color: var(--color-accent, #598900);
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .quick-cart__footer
  .ab-estimated-points--flyout
  .ab-estimated-points__link {
  color: var(--color-accent, #598900);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.AB-CART-SHOW-ESTIMATED-POINTS .cart__footer-inner .ab-estimated-points--cart {
  padding: 6px 0 0;
  font-family: var(--font-body, "DM Sans", sans-serif);
  font-size: 13.32px;
  line-height: 20px;
  color: var(--color-text, #393939);
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .cart__footer-inner
  .ab-estimated-points--cart
  .ab-estimated-points__text,
.AB-CART-SHOW-ESTIMATED-POINTS
  .cart__footer-inner
  .ab-estimated-points--cart
  .ab-estimated-points__subtext {
  margin: 0;
  font-weight: 400;
  white-space: normal;
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .cart__footer-inner
  .ab-estimated-points--cart
  .ab-estimated-points__value {
  font-weight: 400;
  color: var(--color-text, #393939);
}
.AB-CART-SHOW-ESTIMATED-POINTS
  .cart__footer-inner
  .ab-estimated-points--cart
  .ab-estimated-points__link {
  color: var(--color-accent, #598900);
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 2px;
}
`;
      document.head.appendChild(style);
      setTimeout(() => {
        clearInterval(interval); // Clear the interval after 5 seconds
      }, 5000);
    }
  }, 100); // Check every 100ms for <head>
})();
(async () => {
  const TEST_CONFIG = {
    page_initials: "AB-CART-SHOW-ESTIMATED-POINTS",
    test_variation: 1,
    test_version: 0.0002,
  };

  const { page_initials, test_variation, test_version } = TEST_CONFIG;

  const BLOCK_CLASS = "ab-estimated-points";
  const LINKS = {
    register: "/account/register",
    login: "/account/login",
  };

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

  function isLoggedIn() {
    const accountLabel = q(
      ".header__icon-with-label-touch--account .header__icon-with-label-touch-label",
    );
    if (accountLabel) {
      const labelText = accountLabel.textContent.trim().toLowerCase();
      if (labelText === "account") return true;
      if (labelText === "log in") return false;
    }

    return Boolean(
      window.ShopifyAnalytics?.meta?.page?.customerId || window.__st?.cid,
    );
  }

  function parseCurrency(text) {
    if (!text) return NaN;
    const cleaned = text.replace(/,/g, "");
    const match = cleaned.match(/\$?\s*(\d+(?:\.\d+)?)/);
    return match ? parseFloat(match[1]) : NaN;
  }

  function getCleanPriceText(el) {
    if (!el) return "";
    const clone = el.cloneNode(true);
    qq(clone, "s, del, .textred").forEach((node) => node.remove());
    return clone.textContent.trim();
  }

  function getFlyoutSubtotal() {
    const priceEl = q(
      ".quick-cart__footer .quick-cart__footer-subtotal .ff-product-price",
    );
    return parseCurrency(getCleanPriceText(priceEl));
  }

  function getCartPageSubtotal() {
    const priceEls = qq(
      ".cart__footer-inner > .cart__footer-subtotal .ff-product-price",
    );
    const targetEl = priceEls[priceEls.length - 1];
    return parseCurrency(getCleanPriceText(targetEl));
  }

  function getTotalPoints(subtotal) {
    if (!Number.isFinite(subtotal) || subtotal <= 0) return 0;
    const cents = Math.round(subtotal * 100);
    return Math.round((cents * 5) / 100);
  }

  function getHTMLLayout(points, loggedIn, variantModifier) {
    const guestLine = loggedIn
      ? ""
      : /* HTML */ `
          <p class="${BLOCK_CLASS}__subtext">
            <a class="${BLOCK_CLASS}__link" href="${LINKS.register}"
              >Join today</a
            >
            for 200 bonus points, or
            <a class="${BLOCK_CLASS}__link" href="${LINKS.login}">sign in</a>.
          </p>
        `;

    return /* HTML */ `
      <div
        class="${BLOCK_CLASS} ${BLOCK_CLASS}--${variantModifier}"
        data-points="${points}"
        data-logged-in="${loggedIn}"
      >
        <p class="${BLOCK_CLASS}__text">
          Earn an estimated
          <span class="${BLOCK_CLASS}__value">${points}</span> points on this
          order.
        </p>
        ${guestLine}
      </div>
    `;
  }

  function syncPointsBlock(
    container,
    anchorEl,
    position,
    subtotal,
    variantModifier,
  ) {
    if (!container || !anchorEl) return;

    const existingBlocks = qq(container, `.${BLOCK_CLASS}`);
    if (!Number.isFinite(subtotal) || subtotal <= 0) {
      existingBlocks.forEach((el) => el.remove());
      return;
    }

    const points = getTotalPoints(subtotal);
    const loggedIn = isLoggedIn();

    if (existingBlocks.length > 1) {
      existingBlocks.slice(1).forEach((el) => el.remove());
    }

    const existing = existingBlocks[0];
    if (existing) {
      if (
        existing.dataset.points === String(points) &&
        existing.dataset.loggedIn === String(loggedIn)
      ) {
        return;
      }

      const valueEl = q(existing, `.${BLOCK_CLASS}__value`);
      if (existing.dataset.loggedIn === String(loggedIn) && valueEl) {
        valueEl.textContent = String(points);
        existing.dataset.points = String(points);
        return;
      }

      existing.remove();
    }

    anchorEl.insertAdjacentHTML(
      position,
      getHTMLLayout(points, loggedIn, variantModifier),
    );
  }

  function updateFlyoutLayout() {
    const footer = q(".quick-cart__footer");
    if (!footer) return;

    const discountForm = q(footer, ".custom-discount-form");
    const subtotalRow = q(footer, ".quick-cart__footer-subtotal");
    const anchorEl = discountForm || subtotalRow;
    const position = discountForm ? "afterend" : "beforebegin";

    syncPointsBlock(footer, anchorEl, position, getFlyoutSubtotal(), "flyout");
  }

  function updateCartPageLayout() {
    const footerInner = q(".cart__footer-inner");
    if (!footerInner) return;

    const discountForm = q(footerInner, ".custom-discount-form");
    const checkoutButtons = q(footerInner, ":scope > .cart__input-buttons");
    const anchorEl = discountForm || checkoutButtons;
    if (!anchorEl) return;

    syncPointsBlock(
      footerInner,
      anchorEl,
      "beforebegin",
      getCartPageSubtotal(),
      "cart",
    );
  }

  function updateLayout() {
    updateFlyoutLayout();
    updateCartPageLayout();
  }

  function mutationObserverFunction() {
    let isUpdating = false;

    const handleMutation = () => {
      if (isUpdating) return;
      isUpdating = true;
      try {
        updateLayout();
      } finally {
        isUpdating = false;
      }
    };
    const targets = [q(".quick-cart__container"), q(".cart-section")].filter(
      Boolean,
    );

    targets.forEach((targetNode) => {
      if (targetNode.dataset.abPointsObserved === "true") return;
      targetNode.dataset.abPointsObserved = "true";
      new MutationObserver(handleMutation).observe(targetNode, {
        childList: true,
        subtree: true,
      });
    });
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
    mutationObserverFunction();
  }

  function checkForItems() {
    const isCartPage = window.location.pathname.includes("/cart");
    const readyOnCart = !isCartPage || !!q(".cart-section");
    return !!(
      q(
        `body:not(.${page_initials}):not(.${page_initials}--v${test_variation})`,
      ) &&
      (q(".quick-cart__container") || q(".cart__footer-inner")) &&
      readyOnCart
    );
  }

  try {
    await waitForElementAsync(checkForItems);
    init();
  } catch (error) {
    return false;
  }
})();
