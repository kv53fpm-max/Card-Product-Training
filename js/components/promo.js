(function (App) {
  with (App) {
    function renderPromoBanner() {
      promoState = getPromoState();

      if (promoBannerClosed) {
        return "";
      }

      if (promoState.isExpired) {
        return `
          <section class="promo-banner is-expired" id="promoBanner">
            <div>
              <strong>${t().promoExpired}</strong>
            </div>
            <button class="button button--secondary" type="button" data-action="close-promo">
              ${t().close}
            </button>
          </section>
        `;
      }

      if (!promoState.isActive) {
        return "";
      }

      return `
        <section class="promo-banner" id="promoBanner">
          <div>
            <strong>${t().promoTitle}</strong>
            <p>${t().promoText}</p>
            <span>${t().promoCodeLabel}: <code>${PROMO_CODE}</code></span>
            <span>${t().promoCountdownLabel}: <span data-promo-countdown>${formatCountdown(promoState.timeLeft)}</span></span>
          </div>
          <div class="promo-banner__actions">
            <button class="button" type="button" data-action="copy-promo">${t().copyCode}</button>
            <button class="button button--secondary" type="button" data-action="close-promo">
              ${t().close}
            </button>
          </div>
        </section>
      `;
    }

    function renderPromoCountdown() {
      promoState = getPromoState();

      document.querySelectorAll("[data-promo-countdown]").forEach((element) => {
        element.textContent = promoState.isActive
          ? formatCountdown(promoState.timeLeft)
          : t().promoExpired;
      });

      if (promoState.isExpired) {
        document.querySelectorAll("[data-action='apply-promo']").forEach((button) => {
          button.disabled = true;
          button.textContent = t().promoExpired;
        });

        if (promoWasActive) {
          promoWasActive = false;
          renderApp();
        }
      }
    }

    function copyPromoCode(button) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(PROMO_CODE);
      }

      if (button) {
        button.textContent = t().codeCopied;

        window.setTimeout(() => {
          button.textContent = t().copyCode;
        }, 1400);
      }
    }

    function applyPromoToProduct(productId) {
      const product = getProductById(productId);
      promoState = getPromoState();

      if (!product || !promoState.isActive) {
        return;
      }

      appliedPromoProducts.add(Number(productId));
      updateCartTotals();
      renderCart();
      renderProductDetailPage(productId);
    }

    App.renderPromoBanner = renderPromoBanner;
    App.renderPromoCountdown = renderPromoCountdown;
    App.copyPromoCode = copyPromoCode;
    App.applyPromoToProduct = applyPromoToProduct;
  }
})(window.App || (window.App = {}));
