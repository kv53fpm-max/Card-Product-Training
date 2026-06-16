(function (App) {
  with (App) {
    function renderCartPage() {
      updateCartTotals();
      const items = Array.from(cartItems.entries())
        .map(([productId, quantity]) => ({
          product: getProductById(productId),
          quantity,
          itemPrice: getCartItemPrice(productId),
        }))
        .filter((item) => item.product);

      app.innerHTML = `
        <section class="content-shell">
          <div class="cart-page">
            <h1>${t().cartTitle}</h1>
            ${
              items.length
                ? `
                  <div class="cart-layout">
                    <div class="cart-items">
                      ${items
                        .map(
                          ({ product, quantity, itemPrice }) => `
                            <article class="cart-item" data-product-id="${product.id}">
                              <img src="${product.images[0]}" alt="${localize(product.title)}" onerror="this.remove()" />
                              <div>
                                <h2>${localize(product.title)}</h2>
                                <p>${product.brand}</p>
                                <p>${formatPrice(itemPrice)} x ${quantity}</p>
                              </div>
                              <div class="quantity-controls">
                                <button type="button" data-action="decrease-cart">-</button>
                                <span>${quantity}</span>
                                <button type="button" data-action="increase-cart">+</button>
                              </div>
                              <button class="button button--secondary" type="button" data-action="remove-cart">
                                ${t().removeItem}
                              </button>
                            </article>
                          `,
                        )
                        .join("")}
                    </div>
                    <aside class="cart-summary">
                      <h2>${t().cartSummary}</h2>
                      <p>${t().cartLabel}: ${cartCount} ${t().itemsLabel}</p>
                      <p>${t().totalLabel}: ${formatPrice(cartTotal)}</p>
                      <button class="button" type="button" data-action="checkout-cart">
                        ${t().checkoutCart}
                      </button>
                      <button class="button button--secondary" type="button" data-action="clear-cart">
                        ${t().clearCart}
                      </button>
                    </aside>
                  </div>
                `
                : `
                  <p>${t().cartEmpty}</p>
                  <button class="button" type="button" data-route="#/products">
                    ${t().viewProducts}
                  </button>
                `
            }
          </div>
        </section>
      `;
    }

    function handleAddToCart(productId, button) {
      const product = getProductById(productId);

      if (!product) {
        return;
      }

      cartItems.set(Number(productId), (cartItems.get(Number(productId)) || 0) + 1);
      updateCartTotals();
      renderCart();

      const restoreText = button.dataset.action === "buy-now" ? t().buyNow : t().addToCart;

      button.textContent = t().added;

      window.clearTimeout(addButtonTimers.get(productId));

      const timerId = window.setTimeout(() => {
        button.textContent = restoreText;
        addButtonTimers.delete(productId);
      }, 1400);

      addButtonTimers.set(productId, timerId);
    }

    function changeCartQuantity(productId, change) {
      const nextQuantity = (cartItems.get(Number(productId)) || 0) + change;

      if (nextQuantity <= 0) {
        cartItems.delete(Number(productId));
      } else {
        cartItems.set(Number(productId), nextQuantity);
      }

      updateCartTotals();
      renderCart();
      renderCartPage();
    }

    function removeCartItem(productId) {
      cartItems.delete(Number(productId));
      updateCartTotals();
      renderCart();
      renderCartPage();
    }

    function clearCart() {
      cartItems.clear();
      updateCartTotals();
      renderCart();
      renderCartPage();
    }

    App.renderCartPage = renderCartPage;
    App.handleAddToCart = handleAddToCart;
    App.changeCartQuantity = changeCartQuantity;
    App.removeCartItem = removeCartItem;
    App.clearCart = clearCart;
  }
})(window.App || (window.App = {}));
