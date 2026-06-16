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
  },
];

const productsGrid = document.getElementById("productsGrid");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

let cartItems = 0;
let cartValue = 0;

function formatPrice(value) {
  return `$${value}`;
}

function createList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderProducts(productsToRender) {
  productsGrid.innerHTML = productsToRender
    .map(
      (product) => `
        <article class="product-card" data-product-id="${product.id}">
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
              <button class="button button--secondary" type="button" data-action="details">
                View details
              </button>
              <button class="button" type="button" data-action="cart">
                Add to cart
              </button>
            </div>

            <div class="product-card__details" data-details>
              <h4>Details</h4>
              <p>${product.details}</p>

              <h4>Specs</h4>
              <ul>${createList(product.specs)}</ul>

              <h4>Benefits</h4>
              <ul>${createList(product.benefits)}</ul>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

function updateCart(product) {
  cartItems += 1;
  cartValue += product.price;

  cartCount.textContent = `Cart: ${cartItems} ${cartItems === 1 ? "item" : "items"}`;
  cartTotal.textContent = `Total: ${formatPrice(cartValue)}`;
}

productsGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const card = button.closest(".product-card");
  const productId = Number(card.dataset.productId);
  const product = products.find((item) => item.id === productId);

  if (button.dataset.action === "details") {
    const details = card.querySelector("[data-details]");
    const isOpen = details.classList.toggle("is-visible");

    card.classList.toggle("is-open", isOpen);
    button.textContent = isOpen ? "Hide details" : "View details";
  }

  if (button.dataset.action === "cart") {
    updateCart(product);
  }
});

renderProducts(products);
