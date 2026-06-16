(function (App) {
  with (App) {
    function renderApp() {
      document.documentElement.lang = currentLanguage === "ua" ? "uk" : currentLanguage;
      renderHeader();
      renderFooter();

      const hash = window.location.hash || "#/home";
      const productMatch = hash.match(/^#\/product\/(\d+)$/);

      if (productMatch) {
        renderProductDetailPage(Number(productMatch[1]));
        return;
      }

      if (hash === "#/home") {
        renderHomePage();
        setActiveNavigation();
        return;
      }

      if (hash === "#/cart") {
        renderCartPage();
        setActiveNavigation();
        return;
      }

      if (hash === "#/about") {
        renderAboutPage();
        setActiveNavigation();
        return;
      }

      renderProductsPage();
      setActiveNavigation();
    }

    function handleRouteChange() {
      if (!window.location.hash) {
        window.location.hash = "#/home";
        return;
      }

      renderApp();
    }

    function goToRoute(route) {
      window.location.hash = route;
    }

    function goToProduct(productId) {
      goToRoute(`#/product/${productId}`);
    }

    function goToProducts() {
      goToRoute("#/products");
    }

    function setActiveNavigation() {
      const hash = window.location.hash || "#/home";
      const activeRoute = hash.startsWith("#/product/") ? "#/products" : hash;

      siteHeader.querySelectorAll("[data-nav-route]").forEach((link) => {
        link.classList.toggle("is-active", link.dataset.navRoute === activeRoute);
      });
    }

    function handleHeaderScroll() {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 10);
    }

    function setLanguage(language) {
      const shouldRestoreLoginModal = loginModal.classList.contains("is-open");
      const checkoutProduct = checkoutModal.querySelector("[data-checkout-product-id]");
      const checkoutProductId = checkoutProduct ? Number(checkoutProduct.dataset.checkoutProductId) : null;

      currentLanguage = language;
      isAccountMenuOpen = false;
      renderApp();

      if (shouldRestoreLoginModal) {
        openLoginModal();
      }

      if (checkoutProductId) {
        renderCheckoutPreview(checkoutProductId);
      }
    }

    App.renderApp = renderApp;
    App.handleRouteChange = handleRouteChange;
    App.goToRoute = goToRoute;
    App.goToProduct = goToProduct;
    App.goToProducts = goToProducts;
    App.setActiveNavigation = setActiveNavigation;
    App.handleHeaderScroll = handleHeaderScroll;
    App.setLanguage = setLanguage;
  }
})(window.App || (window.App = {}));
