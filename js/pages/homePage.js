(function (App) {
  with (App) {
    function renderHomePage() {
      const featuredProducts = products.slice(0, 4);
      const categories = ["Smartphones", "Laptops", "Audio", "Accessories", "Monitors", "Wearables"];

      app.innerHTML = `
        <section class="home-page">
          ${renderPromoBanner()}
          <div class="home-hero">
            <div>
              <h1>${t().homeTitle}</h1>
              <p>${t().homeDescription}</p>
              <button class="button home-cta" type="button" data-route="#/products">
                ${t().homeCta}
              </button>
            </div>
          </div>

          <section class="home-benefits" aria-label="Store benefits">
            <div>${t().fastDelivery}</div>
            <div>${t().warrantyIncluded}</div>
            <div>${t().firstOrderPromo}</div>
          </section>

          <section class="home-section">
            <h2>${t().featuredProducts}</h2>
            <div class="products-grid">
              ${renderProducts(featuredProducts)}
            </div>
          </section>

          <section class="home-section">
            <h2>${t().browseCategories}</h2>
            <div class="category-grid">
              ${categories
                .map(
                  (category) => `
                    <button class="category-tile" type="button" data-category-route="${category}">
                      ${t().categories[category]}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </section>
        </section>
      `;
    }

    function renderAboutPage() {
      app.innerHTML = `
        <section class="content-shell">
          <div class="cart-page">
            <h1>${t().navAbout}</h1>
            <p>${t().footerDescription}</p>
            <button class="button" type="button" data-route="#/products">
              ${t().viewProducts}
            </button>
          </div>
        </section>
      `;
    }

    App.renderHomePage = renderHomePage;
    App.renderAboutPage = renderAboutPage;
  }
})(window.App || (window.App = {}));
