(function (App) {
  with (App) {
    function renderProductDetailPage(productId) {
      const product = getProductById(productId);

      if (!product) {
        app.innerHTML = `
          <section class="content-shell">
            <div class="not-found-state">
              <h1>${t().productNotFound}</h1>
              <button class="button" type="button" data-action="back-products">
                ${t().backToProducts}
              </button>
            </div>
          </section>
        `;
        return;
      }

      const discount = getProductDiscount(product);
      const savedAmount = product.oldPrice - product.price;
      const isPromoApplied = appliedPromoProducts.has(product.id);
      const promoPrice = getPromoPrice(product);
      const displayedPrice = isPromoApplied ? promoPrice : product.price;
      const promoSavings = product.price - promoPrice;
      promoState = getPromoState();

      app.innerHTML = `
        <section class="content-shell">
          ${renderPromoBanner()}

          <button class="button button--secondary back-button" type="button" data-action="back-products">
            ${t().backToProducts}
          </button>

          <article class="product-detail" data-product-id="${product.id}">
            ${renderProductGallery(product)}

            <div class="product-detail__content">
              <p class="product-card__category">${t().categories[product.category]}</p>
              <h1>${localize(product.title)}</h1>
              <div class="product-detail__meta">
                <span>${t().brandLabel}: ${product.brand}</span>
                <span>${t().ratingLabel}: ${product.rating} / 5</span>
                <span>${product.reviewsCount} ${t().reviewsLabel}</span>
                <span>${t().stockLabel}: ${product.stock}</span>
              </div>

              <div class="product-card__price-row">
                <span class="product-card__price">${formatPrice(displayedPrice)}</span>
                <span class="product-card__old-price">${formatPrice(product.oldPrice)}</span>
              </div>

              <div class="product-detail__deal">
                <span>${t().discountLabel}: ${discount}%</span>
                <span>${t().saveLabel} ${formatPrice(savedAmount)}</span>
              </div>

              <div class="promo-detail ${promoState.isExpired ? "is-expired" : ""}">
                <h2>${promoState.isExpired ? t().promoExpired : t().promoActive}</h2>
                ${
                  promoState.isActive
                    ? `
                      <p>${t().promoExtraDiscount}</p>
                      <p>${t().promoCountdownLabel}: <span data-promo-countdown>${formatCountdown(promoState.timeLeft)}</span></p>
                      <p>${t().finalPriceLabel}: ${formatPrice(promoPrice)}</p>
                      <p>${t().saveLabel} ${formatPrice(promoSavings)}</p>
                      <button
                        class="button"
                        type="button"
                        data-action="apply-promo"
                        ${isPromoApplied ? "disabled" : ""}
                      >
                        ${isPromoApplied ? t().promoApplied : t().applyPromo}
                      </button>
                    `
                    : ""
                }
              </div>

              <div class="detail-block">
                <h2>${t().shortDescriptionTitle}</h2>
                <p>${localize(product.description)}</p>
              </div>

              <div class="detail-block">
                <h2>${t().detailsTitle}</h2>
                <p>${localize(product.details)}</p>
              </div>

              <div class="detail-block">
                <h2>${t().specsTitle}</h2>
                <ul>${createList(localize(product.specs))}</ul>
              </div>

              <div class="detail-block">
                <h2>${t().benefitsTitle}</h2>
                <ul>${createList(localize(product.benefits))}</ul>
              </div>

              <div class="detail-block">
                <h2>${t().deliveryTitle}</h2>
                <p>${localize(product.delivery)}</p>
              </div>

              <div class="detail-block">
                <h2>${t().warrantyTitle}</h2>
                <p>${localize(product.warranty)}</p>
              </div>

              <div class="product-detail__actions">
                <button class="button" type="button" data-action="cart">
                  ${t().addToCart}
                </button>
                <button class="button" type="button" data-action="buy-now">
                  ${t().buyNow}
                </button>
                <button class="button button--secondary" type="button" data-action="back-products">
                  ${t().viewProducts}
                </button>
              </div>
            </div>
          </article>
        </section>
      `;
    }

    App.renderProductDetailPage = renderProductDetailPage;
  }
})(window.App || (window.App = {}));
