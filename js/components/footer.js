(function (App) {
  with (App) {
    function renderFooter() {
      siteFooter.innerHTML = `
        <div class="site-footer__inner">
          <div>
            <h2>${t().footerTitle}</h2>
            <p>${t().footerDescription}</p>
          </div>

          <nav class="footer-links" aria-label="Footer navigation">
            <a href="#">${t().privacy}</a>
            <a href="#">${t().terms}</a>
            <a href="#">${t().support}</a>
          </nav>

          <p class="copyright">${t().copyright}</p>
        </div>
      `;
    }

    App.renderFooter = renderFooter;
  }
})(window.App || (window.App = {}));
