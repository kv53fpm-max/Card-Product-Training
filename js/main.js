(function (App) {
  App.app = document.getElementById("app");
  App.siteHeader = document.getElementById("siteHeader");
  App.siteFooter = document.getElementById("siteFooter");
  App.loginModal = document.getElementById("loginModal");
  App.checkoutModal = document.getElementById("checkoutModal");

  App.PROMO_CODE = "FIRST25";
  App.PROMO_DISCOUNT = 0.25;
  App.PROMO_DURATION = 5 * 60 * 60 * 1000;
  App.PROMO_EXPIRES_KEY = "cardProductTrainingPromoExpiresAt";
  App.PROMO_BANNER_CLOSED_KEY = "cardProductTrainingPromoBannerClosed";

  App.cartCount = 0;
  App.cartTotal = 0;
  App.cartItems = new Map();
  App.openedProductId = null;
  App.activeCategory = "All";
  App.activeSort = "default";
  App.searchQuery = "";
  App.activeFilters = {
    inStockOnly: false,
    onSaleOnly: false,
    ratingFourPlus: false,
    priceRange: "all",
  };
  App.currentLanguage = "ru";
  App.isLoggedIn = false;
  App.isAccountMenuOpen = false;
  App.promoWasActive = false;
  App.promoState = {
    expiresAt: null,
    isActive: false,
    isExpired: false,
  };
  App.promoBannerClosed = false;
  App.activeProductImages = new Map();
  App.appliedPromoProducts = new Set();
  App.addButtonTimers = new Map();

  function getProductIdFromButton(button) {
    const card = button.closest("[data-product-id]");
    return card ? Number(card.dataset.productId) : null;
  }

  App.app.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) {
      return;
    }

    const productId = getProductIdFromButton(button);

    if (button.dataset.route) {
      App.goToRoute(button.dataset.route);
    }

    if (button.dataset.categoryRoute) {
      App.activeCategory = button.dataset.categoryRoute;
      App.goToRoute("#/products");
    }

    if (button.dataset.category) {
      App.handleFilterChange(button.dataset.category);
    }

    if (button.dataset.action === "details") {
      App.handleToggleDetails(productId);
    }

    if (button.dataset.action === "open-product") {
      App.goToProduct(productId);
    }

    if (button.dataset.action === "set-image") {
      App.setActiveProductImage(productId, button.dataset.imageIndex);
    }

    if (button.dataset.action === "copy-promo") {
      App.copyPromoCode(button);
    }

    if (button.dataset.action === "close-promo") {
      App.promoBannerClosed = true;
      localStorage.setItem(App.PROMO_BANNER_CLOSED_KEY, "true");
      const promoBanner = document.getElementById("promoBanner");

      if (promoBanner) {
        promoBanner.remove();
      }
    }

    if (button.dataset.action === "apply-promo") {
      App.applyPromoToProduct(productId);
    }

    if (button.dataset.action === "reset-filters") {
      App.resetFilters();
    }

    if (button.dataset.action === "cart") {
      App.handleAddToCart(productId, button);
    }

    if (button.dataset.action === "increase-cart") {
      App.changeCartQuantity(productId, 1);
    }

    if (button.dataset.action === "decrease-cart") {
      App.changeCartQuantity(productId, -1);
    }

    if (button.dataset.action === "remove-cart") {
      App.removeCartItem(productId);
    }

    if (button.dataset.action === "clear-cart") {
      App.clearCart();
    }

    if (button.dataset.action === "checkout-cart") {
      App.renderCartCheckoutPreview();
    }

    if (button.dataset.action === "buy-now") {
      App.renderCheckoutPreview(productId);
    }

    if (button.dataset.action === "back-products") {
      App.goToProducts();
    }
  });

  App.app.addEventListener("change", (event) => {
    if (event.target.id === "sortSelect") {
      App.handleSortChange(event.target.value);
    }

    if (event.target.id === "priceRangeSelect") {
      App.handleAdvancedFilterChange("priceRange", event.target.value);
    }

    if (event.target.dataset.filter) {
      App.handleAdvancedFilterChange(event.target.dataset.filter, event.target.checked);
    }
  });

  App.app.addEventListener("input", (event) => {
    if (event.target.id === "searchInput") {
      App.handleSearchChange(event.target.value);
    }
  });

  App.loginModal.addEventListener("click", (event) => {
    if (event.target === App.loginModal) {
      App.closeLoginModal();
    }
  });

  App.checkoutModal.addEventListener("click", (event) => {
    if (event.target === App.checkoutModal) {
      App.closeCheckoutPreview();
    }
  });

  App.initFirstVisitPromo();
  window.setInterval(App.renderPromoCountdown, 1000);
  window.addEventListener("scroll", App.handleHeaderScroll);
  window.addEventListener("hashchange", App.handleRouteChange);
  window.addEventListener("DOMContentLoaded", App.handleRouteChange);
  App.handleHeaderScroll();
})(window.App || (window.App = {}));
