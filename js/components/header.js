(function (App) {
  with (App) {
    function renderHeader() {
      siteHeader.innerHTML = `
        <div class="site-header__inner">
          <a class="site-brand" href="#/home" data-route="#/home">${t().brand}</a>

          <nav class="site-nav" aria-label="Main navigation">
            <a href="#/home" data-nav-route="#/home">${t().navHome}</a>
            <a href="#/products" data-nav-route="#/products">${t().navProducts}</a>
            <a href="#/cart" data-nav-route="#/cart">${t().navCart}</a>
            <a href="#/about" data-nav-route="#/about">${t().navAbout}</a>
          </nav>

          <div class="site-actions">
            <button class="cart-panel cart-link" type="button" data-route="#/cart" aria-label="Cart summary">
              <span id="cartCountText"></span>
              <span id="cartTotalText"></span>
            </button>

            <div class="language-switcher" aria-label="Language switcher">
              ${renderLanguageSwitcher()}
            </div>

            <div class="account-area" id="accountArea">
              ${isLoggedIn ? renderAccountDropdown() : renderLoginButton()}
            </div>
          </div>
        </div>
      `;

      siteHeader.querySelectorAll("[data-language]").forEach((button) => {
        button.addEventListener("click", () => setLanguage(button.dataset.language));
      });

      renderAccountState();
      renderCart();
      setActiveNavigation();
    }

    function renderLanguageSwitcher() {
      return ["ru", "en", "ua"]
        .map(
          (language) => `
            <button
              class="language-button ${currentLanguage === language ? "is-active" : ""}"
              type="button"
              data-language="${language}"
            >
              ${language.toUpperCase()}
            </button>
          `,
        )
        .join("");
    }

    function renderLoginButton() {
      return `
        <button class="account-button" type="button" id="loginButton">
          ${t().login}
        </button>
      `;
    }

    function renderAccountDropdown() {
      return `
        <button class="account-button" type="button" id="accountButton" aria-expanded="${isAccountMenuOpen}">
          ${t().account}
        </button>
        <span class="account-name">${t().guestUser}</span>
        <div class="account-dropdown ${isAccountMenuOpen ? "is-open" : ""}" id="accountDropdown">
          <strong>${t().guestUser}</strong>
          <a href="#">${t().profile}</a>
          <a href="#">${t().orders}</a>
          <button type="button" id="logoutButton">${t().logout}</button>
        </div>
      `;
    }

    function renderAccountState() {
      const loginButton = document.getElementById("loginButton");
      const accountButton = document.getElementById("accountButton");
      const logoutButton = document.getElementById("logoutButton");

      if (loginButton) {
        loginButton.addEventListener("click", openLoginModal);
      }

      if (accountButton) {
        accountButton.addEventListener("click", () => {
          isAccountMenuOpen = !isAccountMenuOpen;
          renderHeader();
        });
      }

      if (logoutButton) {
        logoutButton.addEventListener("click", handleMockLogout);
      }
    }

    function renderCart() {
      updateCartTotals();

      const cartCountText = document.getElementById("cartCountText");
      const cartTotalText = document.getElementById("cartTotalText");

      if (!cartCountText || !cartTotalText) {
        return;
      }

      cartCountText.textContent = `${t().cartLabel}: ${cartCount} ${t().itemsLabel}`;
      cartTotalText.textContent = `${t().totalLabel}: ${formatPrice(cartTotal)}`;
    }

    App.renderHeader = renderHeader;
    App.renderLanguageSwitcher = renderLanguageSwitcher;
    App.renderLoginButton = renderLoginButton;
    App.renderAccountDropdown = renderAccountDropdown;
    App.renderAccountState = renderAccountState;
    App.renderCart = renderCart;
  }
})(window.App || (window.App = {}));
