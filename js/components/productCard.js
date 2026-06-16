(function (App) {
  with (App) {
    function getActiveProductImage(productId) {
      return activeProductImages.get(Number(productId)) || 0;
    }

    function renderProductGallery(product) {
      const activeImageIndex = getActiveProductImage(product.id);
      const activeImage = product.images[activeImageIndex];

      return `
        <div class="product-gallery">
          <div class="product-detail__image">
            <img
              src="${activeImage}"
              alt="${localize(product.title)}"
              onerror="this.remove()"
            />
            <span class="product-card__badge">${product.badge}</span>
          </div>

          <div class="product-thumbnails" aria-label="Product image thumbnails">
            ${product.images
              .map(
                (image, imageIndex) => `
                  <button
                    class="product-thumbnail ${activeImageIndex === imageIndex ? "is-active" : ""}"
                    type="button"
                    data-action="set-image"
                    data-image-index="${imageIndex}"
                    aria-label="${localize(product.title)} image ${imageIndex + 1}"
                  >
                    <img src="${image}" alt="" onerror="this.remove()" />
                  </button>
                `,
              )
              .join("")}
          </div>
        </div>
      `;
    }

    function setActiveProductImage(productId, imageIndex) {
      activeProductImages.set(Number(productId), Number(imageIndex));
      renderProductDetailPage(productId);
    }

    function renderProducts(productsToRender) {
      if (productsToRender.length === 0) {
        return `
          <div class="empty-state">
            <p>${t().emptyState}</p>
            <button class="button" type="button" data-action="reset-filters">
              ${t().resetFilters}
            </button>
          </div>
        `;
      }

      return productsToRender
        .map((product) => {
          const isOpen = openedProductId === product.id;

          return `
            <article
              class="product-card ${isOpen ? "is-open" : ""}"
              data-product-id="${product.id}"
            >
              <div class="product-card__image">
                <img
                  src="${product.images[0]}"
                  alt="${localize(product.title)}"
                  loading="lazy"
                  onerror="this.remove()"
                />
                <span class="product-card__badge">${product.badge}</span>
              </div>

              <div class="product-card__body">
                <p class="product-card__category">${t().categories[product.category]}</p>
                <h3>${localize(product.title)}</h3>
                <p class="product-card__brand">${product.brand}</p>
                <p class="product-card__rating">${product.rating} / 5 - ${product.reviewsCount} ${t().reviewsLabel}</p>
                <p class="product-card__description">${localize(product.description)}</p>

                <div class="product-card__price-row">
                  <span class="product-card__price">${formatPrice(product.price)}</span>
                  <span class="product-card__old-price">${formatPrice(product.oldPrice)}</span>
                </div>

                <div class="product-card__actions">
                  <button
                    class="button button--secondary"
                    type="button"
                    aria-expanded="${isOpen}"
                    data-action="details"
                  >
                    ${isOpen ? t().hideDetails : t().viewDetails}
                  </button>
                  <button class="button button--secondary" type="button" data-action="open-product">
                    ${t().openProduct}
                  </button>
                  <button class="button" type="button" data-action="cart">
                    ${t().addToCart}
                  </button>
                </div>

                <div class="product-card__details ${isOpen ? "is-visible" : ""}" data-details>
                  <h4>${t().detailsTitle}</h4>
                  <p>${localize(product.details)}</p>

                  <h4>${t().specsTitle}</h4>
                  <ul>${createList(localize(product.specs))}</ul>

                  <h4>${t().benefitsTitle}</h4>
                  <ul>${createList(localize(product.benefits))}</ul>

                  <h4>${t().deliveryTitle}</h4>
                  <p>${localize(product.delivery)}</p>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    function closeProductCard(card) {
      const details = card.querySelector("[data-details]");
      const detailsButton = card.querySelector('[data-action="details"]');

      card.classList.remove("is-open");
      details.classList.remove("is-visible");
      detailsButton.textContent = t().viewDetails;
      detailsButton.setAttribute("aria-expanded", "false");
    }

    function openProductCard(card) {
      const details = card.querySelector("[data-details]");
      const detailsButton = card.querySelector('[data-action="details"]');

      card.classList.add("is-open");
      details.classList.add("is-visible");
      detailsButton.textContent = t().hideDetails;
      detailsButton.setAttribute("aria-expanded", "true");
    }

    function handleToggleDetails(productId) {
      const productsGrid = document.getElementById("productsGrid");
      const selectedCard = productsGrid.querySelector(`[data-product-id="${productId}"]`);
      const allCards = productsGrid.querySelectorAll(".product-card");
      const shouldCloseCurrentCard = openedProductId === productId;

      allCards.forEach((card) => closeProductCard(card));

      if (shouldCloseCurrentCard) {
        openedProductId = null;
        return;
      }

      openProductCard(selectedCard);
      openedProductId = productId;
    }

    App.getActiveProductImage = getActiveProductImage;
    App.renderProductGallery = renderProductGallery;
    App.setActiveProductImage = setActiveProductImage;
    App.renderProducts = renderProducts;
    App.closeProductCard = closeProductCard;
    App.openProductCard = openProductCard;
    App.handleToggleDetails = handleToggleDetails;
  }
})(window.App || (window.App = {}));
