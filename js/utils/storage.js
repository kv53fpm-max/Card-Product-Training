(function (App) {
  with (App) {
    function initFirstVisitPromo() {
      let expiresAt = Number(localStorage.getItem(PROMO_EXPIRES_KEY));

      if (!expiresAt) {
        expiresAt = Date.now() + PROMO_DURATION;
        localStorage.setItem(PROMO_EXPIRES_KEY, String(expiresAt));
      }

      promoBannerClosed = localStorage.getItem(PROMO_BANNER_CLOSED_KEY) === "true";
      promoState = getPromoState();
      promoWasActive = promoState.isActive;
    }

    function getPromoState() {
      const expiresAt = Number(localStorage.getItem(PROMO_EXPIRES_KEY));
      const timeLeft = expiresAt - Date.now();
      const isActive = Boolean(expiresAt && timeLeft > 0);

      return {
        expiresAt,
        isActive,
        isExpired: Boolean(expiresAt && timeLeft <= 0),
        timeLeft: Math.max(0, timeLeft),
      };
    }

    App.initFirstVisitPromo = initFirstVisitPromo;
    App.getPromoState = getPromoState;
  }
})(window.App || (window.App = {}));
