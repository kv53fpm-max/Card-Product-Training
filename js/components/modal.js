(function (App) {
  with (App) {
    function openLoginModal() {
      loginModal.innerHTML = `
        <div class="login-modal__panel" role="dialog" aria-modal="true" aria-labelledby="loginModalTitle">
          <h2 id="loginModalTitle">${t().login}</h2>
          <label>
            ${t().email}
            <input type="email" autocomplete="email" />
          </label>
          <label>
            ${t().password}
            <input type="password" autocomplete="current-password" />
          </label>
          <div class="login-modal__actions">
            <button class="button" type="button" id="signInButton">${t().signIn}</button>
            <button class="button button--secondary" type="button" id="closeLoginButton">
              ${t().close}
            </button>
          </div>
        </div>
      `;

      loginModal.classList.add("is-open");
      document.getElementById("signInButton").addEventListener("click", handleMockLogin);
      document.getElementById("closeLoginButton").addEventListener("click", closeLoginModal);
    }

    function closeLoginModal() {
      loginModal.classList.remove("is-open");
      loginModal.innerHTML = "";
    }

    function renderCheckoutPreview(productId) {
      const product = getProductById(productId);

      if (!product) {
        return;
      }

      const isPromoApplied = appliedPromoProducts.has(Number(productId));
      const productSavings = product.oldPrice - product.price;
      const promoSavings = isPromoApplied ? product.price - getPromoPrice(product) : 0;
      const finalPrice = isPromoApplied ? getPromoPrice(product) : product.price;

      checkoutModal.innerHTML = `
        <div
          class="checkout-modal__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkoutModalTitle"
          data-checkout-product-id="${product.id}"
        >
          <h2 id="checkoutModalTitle">${t().checkoutPreview}</h2>
          <h3>${localize(product.title)}</h3>

          <dl class="checkout-summary">
            <div>
              <dt>${t().quantityLabel}</dt>
              <dd>1</dd>
            </div>
            <div>
              <dt>${t().basePriceLabel}</dt>
              <dd>${formatPrice(product.oldPrice)}</dd>
            </div>
            <div>
              <dt>${t().productDiscountLabel}</dt>
              <dd>${formatPrice(productSavings)}</dd>
            </div>
            <div>
              <dt>${t().promoDiscountLabel}</dt>
              <dd>${isPromoApplied ? `${PROMO_CODE} - ${formatPrice(promoSavings)}` : t().noPromoLabel}</dd>
            </div>
            <div>
              <dt>${t().finalPriceLabel}</dt>
              <dd>${formatPrice(finalPrice)}</dd>
            </div>
          </dl>

          <button class="button button--secondary" type="button" id="closeCheckoutButton">
            ${t().close}
          </button>
        </div>
      `;

      checkoutModal.classList.add("is-open");
      document.getElementById("closeCheckoutButton").addEventListener("click", closeCheckoutPreview);
    }

    function renderCartCheckoutPreview() {
      updateCartTotals();

      if (!cartCount) {
        return;
      }

      checkoutModal.innerHTML = `
        <div class="checkout-modal__panel" role="dialog" aria-modal="true" aria-labelledby="checkoutModalTitle">
          <h2 id="checkoutModalTitle">${t().checkoutCart}</h2>
          <dl class="checkout-summary">
            ${Array.from(cartItems.entries())
              .map(([productId, quantity]) => {
                const product = getProductById(productId);

                if (!product) {
                  return "";
                }

                return `
                  <div>
                    <dt>${localize(product.title)} x ${quantity}</dt>
                    <dd>${formatPrice(getCartItemPrice(productId) * quantity)}</dd>
                  </div>
                `;
              })
              .join("")}
            <div>
              <dt>${t().finalPriceLabel}</dt>
              <dd>${formatPrice(cartTotal)}</dd>
            </div>
          </dl>
          <button class="button button--secondary" type="button" id="closeCheckoutButton">
            ${t().close}
          </button>
        </div>
      `;

      checkoutModal.classList.add("is-open");
      document.getElementById("closeCheckoutButton").addEventListener("click", closeCheckoutPreview);
    }

    function closeCheckoutPreview() {
      checkoutModal.classList.remove("is-open");
      checkoutModal.innerHTML = "";
    }

    function handleMockLogin() {
      isLoggedIn = true;
      isAccountMenuOpen = false;
      closeLoginModal();
      renderHeader();
    }

    function handleMockLogout() {
      isLoggedIn = false;
      isAccountMenuOpen = false;
      renderHeader();
    }

    App.openLoginModal = openLoginModal;
    App.closeLoginModal = closeLoginModal;
    App.renderCheckoutPreview = renderCheckoutPreview;
    App.renderCartCheckoutPreview = renderCartCheckoutPreview;
    App.closeCheckoutPreview = closeCheckoutPreview;
    App.handleMockLogin = handleMockLogin;
    App.handleMockLogout = handleMockLogout;
  }
})(window.App || (window.App = {}));
