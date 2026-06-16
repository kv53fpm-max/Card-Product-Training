(function (App) {
  with (App) {
    function t() {
      return translations[currentLanguage];
    }

    function formatPrice(value) {
      return `$${Math.round(value)}`;
    }

    function localize(value) {
      return value[currentLanguage] || value.en;
    }

    function escapeAttribute(value) {
      return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll('"', "&quot;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
    }

    function formatCountdown(milliseconds) {
      const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
      const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
      const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
      const seconds = String(totalSeconds % 60).padStart(2, "0");

      return `${hours}:${minutes}:${seconds}`;
    }

    function createList(items) {
      return items.map((item) => `<li>${item}</li>`).join("");
    }

    function getProductById(productId) {
      return products.find((product) => product.id === Number(productId));
    }

    function getCartItemPrice(productId) {
      const product = getProductById(productId);

      if (!product) {
        return 0;
      }

      return appliedPromoProducts.has(Number(productId)) ? getPromoPrice(product) : product.price;
    }

    function updateCartTotals() {
      cartCount = 0;
      cartTotal = 0;

      cartItems.forEach((quantity, productId) => {
        cartCount += quantity;
        cartTotal += getCartItemPrice(productId) * quantity;
      });
    }

    function getProductDiscount(product) {
      return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    }

    function getPromoPrice(product) {
      return product.price * (1 - PROMO_DISCOUNT);
    }

    App.t = t;
    App.formatPrice = formatPrice;
    App.localize = localize;
    App.escapeAttribute = escapeAttribute;
    App.formatCountdown = formatCountdown;
    App.createList = createList;
    App.getProductById = getProductById;
    App.getCartItemPrice = getCartItemPrice;
    App.updateCartTotals = updateCartTotals;
    App.getProductDiscount = getProductDiscount;
    App.getPromoPrice = getPromoPrice;
  }
})(window.App || (window.App = {}));
