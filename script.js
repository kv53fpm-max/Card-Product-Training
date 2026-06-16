const products = [
  {
    id: 1,
    title: "Gaming Chair",
    category: "Furniture",
    price: 189,
    oldPrice: 239,
    badge: "HOT",
    description: "A firm training card example for layout, pricing, and action buttons.",
    details: "High-back chair with solid support for long desk sessions.",
    specs: ["Steel frame", "Adjustable height", "Dense foam seat"],
    benefits: ["Better posture", "Stable base", "Easy daily use"],
    shipping: "Ships in 2 business days with a 12-month frame warranty.",
  },
  {
    id: 2,
    title: "Mechanical Keyboard",
    category: "Accessories",
    price: 96,
    oldPrice: 129,
    badge: "SALE",
    description: "Compact keyboard card with a clear title, badge, and hidden specs.",
    details: "Tactile switches and a heavy case for focused typing practice.",
    specs: ["87-key layout", "Hot-swap switches", "Orange backplate"],
    benefits: ["Fast input", "Clean desk setup", "Durable switches"],
    shipping: "Includes tracked delivery and a 6-month switch warranty.",
  },
  {
    id: 3,
    title: "Desk Lamp",
    category: "Lighting",
    price: 42,
    oldPrice: 58,
    badge: "NEW",
    description: "Simple product content for practicing equal-height grid cards.",
    details: "Angular desk lamp with a focused beam and metal body.",
    specs: ["Matte black finish", "Warm LED", "Adjustable arm"],
    benefits: ["Reduced eye strain", "Small footprint", "Sharp desk style"],
    shipping: "Delivered in protective packaging with a 30-day return window.",
  },
  {
    id: 4,
    title: "Monitor Stand",
    category: "Workspace",
    price: 64,
    oldPrice: 82,
    badge: "SALE",
    description: "A sturdy item card for testing responsive columns and interactions.",
    details: "Raised monitor platform with storage space underneath.",
    specs: ["Metal legs", "Wide top panel", "Cable opening"],
    benefits: ["Higher screen position", "More desk space", "Cleaner cables"],
    shipping: "Ships flat-packed with a 1-year manufacturing warranty.",
  },
];

const productsGrid = document.getElementById("productsGrid");
const cartCountElement = document.getElementById("cartCount");
const cartTotalElement = document.getElementById("cartTotal");
const filterButtons = document.querySelectorAll("[data-category]");
const sortSelect = document.getElementById("sortSelect");

let cartCount = 0;
let cartTotal = 0;
let openedProductId = null;
let activeCategory = "All";
let activeSort = "default";
const addButtonTimers = new Map();

function formatPrice(value) {
  return `$${value}`;
}

function createList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function getProductById(productId) {
  return products.find((product) => product.id === productId);
}

function getVisibleProducts() {
  const filteredProducts =
    activeCategory === "All"
      ? [...products]
      : products.filter((product) => product.category === activeCategory);

  if (activeSort === "price-asc") {
    return filteredProducts.sort((firstProduct, secondProduct) => {
      return firstProduct.price - secondProduct.price;
    });
  }

  if (activeSort === "price-desc") {
    return filteredProducts.sort((firstProduct, secondProduct) => {
      return secondProduct.price - firstProduct.price;
    });
  }

  return filteredProducts;
}

function renderProducts(productsToRender) {
  if (productsToRender.length === 0) {
    productsGrid.innerHTML = `<p class="empty-state">No products found.</p>`;
    return;
  }

  productsGrid.innerHTML = productsToRender
    .map(
      (product) => `
        <article
          class="product-card ${openedProductId === product.id ? "is-open" : ""}"
          data-product-id="${product.id}"
        >
          <div class="product-card__image" aria-hidden="true">
            <span>${product.title.charAt(0)}</span>
            <span class="product-card__badge">${product.badge}</span>
          </div>

          <div class="product-card__body">
            <p class="product-card__category">${product.category}</p>
            <h3>${product.title}</h3>
            <p class="product-card__description">${product.description}</p>

            <div class="product-card__price-row">
              <span class="product-card__price">${formatPrice(product.price)}</span>
              <span class="product-card__old-price">${formatPrice(product.oldPrice)}</span>
            </div>

            <div class="product-card__actions">
              <button
                class="button button--secondary"
                type="button"
                aria-expanded="false"
                data-action="details"
              >
                View details
              </button>
              <button class="button" type="button" data-action="cart">
                Add to cart
              </button>
            </div>

            <div
              class="product-card__details ${openedProductId === product.id ? "is-visible" : ""}"
              data-details
            >
              <h4>Details</h4>
              <p>${product.details}</p>

              <h4>Specs</h4>
              <ul>${createList(product.specs)}</ul>

              <h4>Benefits</h4>
              <ul>${createList(product.benefits)}</ul>

              <h4>Delivery and warranty</h4>
              <p>${product.shipping}</p>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderFilterButtons() {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === activeCategory;

    button.classList.toggle("is-active", isActive);
  });
}

function renderVisibleProducts() {
  renderFilterButtons();
  renderProducts(getVisibleProducts());
}

function renderCart() {
  cartCountElement.textContent = `Cart: ${cartCount} items`;
  cartTotalElement.textContent = `Total: ${formatPrice(cartTotal)}`;
}

function closeProductCard(card) {
  const details = card.querySelector("[data-details]");
  const detailsButton = card.querySelector('[data-action="details"]');

  card.classList.remove("is-open");
  details.classList.remove("is-visible");
  detailsButton.textContent = "View details";
  detailsButton.setAttribute("aria-expanded", "false");
}

function openProductCard(card) {
  const details = card.querySelector("[data-details]");
  const detailsButton = card.querySelector('[data-action="details"]');

  card.classList.add("is-open");
  details.classList.add("is-visible");
  detailsButton.textContent = "Hide details";
  detailsButton.setAttribute("aria-expanded", "true");
}

function handleToggleDetails(productId) {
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

function handleFilterChange(category) {
  activeCategory = category;
  openedProductId = null;
  renderVisibleProducts();
}

function handleSortChange(sortValue) {
  activeSort = sortValue;
  openedProductId = null;
  renderVisibleProducts();
}

function handleAddToCart(productId, button) {
  const product = getProductById(productId);

  cartCount += 1;
  cartTotal += product.price;
  renderCart();

  button.textContent = "Added";

  window.clearTimeout(addButtonTimers.get(productId));

  const timerId = window.setTimeout(() => {
    button.textContent = "Add to cart";
    addButtonTimers.delete(productId);
  }, 1400);

  addButtonTimers.set(productId, timerId);
}

productsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const card = button.closest(".product-card");
  const productId = Number(card.dataset.productId);

  if (button.dataset.action === "details") {
    handleToggleDetails(productId);
  }

  if (button.dataset.action === "cart") {
    handleAddToCart(productId, button);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleFilterChange(button.dataset.category);
  });
});

sortSelect.addEventListener("change", (event) => {
  handleSortChange(event.target.value);
});

renderVisibleProducts();
renderCart();
