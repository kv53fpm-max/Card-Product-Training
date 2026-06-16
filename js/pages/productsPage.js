(function (App) {
  with (App) {
    function getVisibleProducts() {
      let visibleProducts = [...products];

      visibleProducts = applySearch(visibleProducts);

      if (activeCategory !== "All") {
        visibleProducts = visibleProducts.filter((product) => product.category === activeCategory);
      }

      visibleProducts = applyFilters(visibleProducts);
      visibleProducts = applySorting(visibleProducts);

      return visibleProducts;
    }

    function applySearch(productsToSearch) {
      const normalizedQuery = searchQuery.trim().toLowerCase();

      if (!normalizedQuery) {
        return productsToSearch;
      }

      return productsToSearch.filter((product) => {
        const searchableText = [
          localize(product.title),
          product.category,
          t().categories[product.category],
          product.brand,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(normalizedQuery);
      });
    }

    function applyFilters(productsToFilter) {
      return productsToFilter.filter((product) => {
        if (activeFilters.inStockOnly && product.stock <= 0) {
          return false;
        }

        if (activeFilters.onSaleOnly && product.oldPrice <= product.price) {
          return false;
        }

        if (activeFilters.ratingFourPlus && product.rating < 4) {
          return false;
        }

        if (activeFilters.priceRange === "under-100" && product.price >= 100) {
          return false;
        }

        if (
          activeFilters.priceRange === "100-500" &&
          (product.price < 100 || product.price > 500)
        ) {
          return false;
        }

        if (activeFilters.priceRange === "500-plus" && product.price < 500) {
          return false;
        }

        return true;
      });
    }

    function applySorting(productsToSort) {
      const sortedProducts = [...productsToSort];

      if (activeSort === "price-asc") {
        return sortedProducts.sort((firstProduct, secondProduct) => firstProduct.price - secondProduct.price);
      }

      if (activeSort === "price-desc") {
        return sortedProducts.sort((firstProduct, secondProduct) => secondProduct.price - firstProduct.price);
      }

      if (activeSort === "rating-desc") {
        return sortedProducts.sort((firstProduct, secondProduct) => secondProduct.rating - firstProduct.rating);
      }

      if (activeSort === "newest") {
        return sortedProducts.sort((firstProduct, secondProduct) => secondProduct.id - firstProduct.id);
      }

      if (activeSort === "discount-desc") {
        return sortedProducts.sort((firstProduct, secondProduct) => {
          return getProductDiscount(secondProduct) - getProductDiscount(firstProduct);
        });
      }

      if (activeSort === "name-asc") {
        return sortedProducts.sort((firstProduct, secondProduct) => {
          return localize(firstProduct.title).localeCompare(localize(secondProduct.title));
        });
      }

      if (activeSort === "name-desc") {
        return sortedProducts.sort((firstProduct, secondProduct) => {
          return localize(secondProduct.title).localeCompare(localize(firstProduct.title));
        });
      }

      if (activeSort === "stock-desc") {
        return sortedProducts.sort((firstProduct, secondProduct) => secondProduct.stock - firstProduct.stock);
      }

      return sortedProducts;
    }

    function resetFilters() {
      searchQuery = "";
      activeCategory = "All";
      activeSort = "default";
      activeFilters = {
        inStockOnly: false,
        onSaleOnly: false,
        ratingFourPlus: false,
        priceRange: "all",
      };
      openedProductId = null;
      renderProductsPage();
    }

    function renderProductsPage() {
      app.innerHTML = `
        ${renderPromoBanner()}

        <section class="page-header">
          <div>
            <h1>${t().pageTitle}</h1>
            <p>${t().pageDescription}</p>
          </div>
        </section>

        <section class="content-shell">
          <section class="controls-panel" aria-label="Product controls">
            ${renderSearch()}
            ${renderCategoryFilters()}
            ${renderAdvancedFilters()}
            ${renderSortSelect()}
          </section>

          <section class="products-section" aria-label="Products">
            <div class="products-grid" id="productsGrid">
              ${renderProducts(getVisibleProducts())}
            </div>
          </section>

          <section class="demo-notes" aria-labelledby="demoNotesTitle">
            <h2 id="demoNotesTitle">${t().notesTitle}</h2>
            <ul>${createList(t().notes)}</ul>
          </section>
        </section>
      `;
    }

    function renderSearch() {
      return `
        <label class="search-control" for="searchInput">
          <span class="control-label">${t().searchLabel}</span>
          <input
            id="searchInput"
            type="search"
            value="${escapeAttribute(searchQuery)}"
            placeholder="${t().searchPlaceholder}"
            autocomplete="off"
          />
        </label>
      `;
    }

    function renderCategoryFilters() {
      return `
        <div class="filter-group" id="filterControls" aria-label="Filter products by category">
          <span class="control-label">${t().filterLabel}</span>
          ${["All", "Smartphones", "Laptops", "Audio", "Accessories", "Monitors", "Wearables"]
            .map(
              (category) => `
                <button
                  class="filter-button ${activeCategory === category ? "is-active" : ""}"
                  type="button"
                  data-category="${category}"
                >
                  ${t().categories[category]}
                </button>
              `,
            )
            .join("")}
        </div>
      `;
    }

    function renderFilterButtons() {
      return renderCategoryFilters();
    }

    function renderAdvancedFilters() {
      return `
        <div class="advanced-filters" aria-label="Advanced product filters">
          <span class="control-label">${t().advancedFiltersLabel}</span>
          <label>
            <input type="checkbox" data-filter="inStockOnly" ${activeFilters.inStockOnly ? "checked" : ""} />
            ${t().inStockOnly}
          </label>
          <label>
            <input type="checkbox" data-filter="onSaleOnly" ${activeFilters.onSaleOnly ? "checked" : ""} />
            ${t().onSaleOnly}
          </label>
          <label>
            <input type="checkbox" data-filter="ratingFourPlus" ${activeFilters.ratingFourPlus ? "checked" : ""} />
            ${t().ratingFourPlus}
          </label>
          <label class="price-range-control" for="priceRangeSelect">
            <span>${t().priceRangeLabel}</span>
            <select id="priceRangeSelect">
              <option value="all" ${activeFilters.priceRange === "all" ? "selected" : ""}>${t().priceAll}</option>
              <option value="under-100" ${activeFilters.priceRange === "under-100" ? "selected" : ""}>${t().priceUnder100}</option>
              <option value="100-500" ${activeFilters.priceRange === "100-500" ? "selected" : ""}>${t().price100To500}</option>
              <option value="500-plus" ${activeFilters.priceRange === "500-plus" ? "selected" : ""}>${t().price500Plus}</option>
            </select>
          </label>
        </div>
      `;
    }

    function renderSortSelect() {
      const sortOptions = [
        ["default", t().sortDefault],
        ["price-asc", t().sortLowHigh],
        ["price-desc", t().sortHighLow],
        ["rating-desc", t().sortRatingHighLow],
        ["newest", t().sortNewestFirst],
        ["discount-desc", t().sortDiscountHighLow],
        ["name-asc", t().sortNameAZ],
        ["name-desc", t().sortNameZA],
        ["stock-desc", t().sortStockFirst],
      ];

      return `
        <label class="sort-control" for="sortSelect">
          <span class="control-label">${t().sortLabel}</span>
          <select id="sortSelect">
            ${sortOptions
              .map(
                ([value, label]) => `
                  <option value="${value}" ${activeSort === value ? "selected" : ""}>${label}</option>
                `,
              )
              .join("")}
          </select>
        </label>
      `;
    }

    function handleFilterChange(category) {
      activeCategory = category;
      openedProductId = null;
      renderProductsPage();
    }

    function handleSortChange(sortValue) {
      activeSort = sortValue;
      openedProductId = null;
      renderProductsPage();
    }

    function handleSearchChange(value) {
      searchQuery = value;
      openedProductId = null;
      const productsGrid = document.getElementById("productsGrid");

      if (productsGrid) {
        productsGrid.innerHTML = renderProducts(getVisibleProducts());
      }
    }

    function handleAdvancedFilterChange(filterName, value) {
      activeFilters = {
        ...activeFilters,
        [filterName]: value,
      };
      openedProductId = null;
      renderProductsPage();
    }

    App.getVisibleProducts = getVisibleProducts;
    App.applySearch = applySearch;
    App.applyFilters = applyFilters;
    App.applySorting = applySorting;
    App.resetFilters = resetFilters;
    App.renderProductsPage = renderProductsPage;
    App.renderSearch = renderSearch;
    App.renderCategoryFilters = renderCategoryFilters;
    App.renderFilterButtons = renderFilterButtons;
    App.renderAdvancedFilters = renderAdvancedFilters;
    App.renderSortSelect = renderSortSelect;
    App.handleFilterChange = handleFilterChange;
    App.handleSortChange = handleSortChange;
    App.handleSearchChange = handleSearchChange;
    App.handleAdvancedFilterChange = handleAdvancedFilterChange;
  }
})(window.App || (window.App = {}));
