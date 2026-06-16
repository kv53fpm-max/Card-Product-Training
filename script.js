const translations = {
  ru: {
    brand: "Orange Store",
    navHome: "Главная",
    navProducts: "Товары",
    navAbout: "О проекте",
    navContacts: "Контакты",
    pageTitle: "Product Card Training",
    pageDescription:
      "Учебная страница на чистом HTML, CSS и JavaScript для тренировки карточек товаров, фильтров и простых состояний интерфейса.",
    filterLabel: "Фильтр:",
    categories: {
      All: "Все",
      Furniture: "Мебель",
      Accessories: "Аксессуары",
      Lighting: "Освещение",
      Workspace: "Рабочее место",
    },
    sortLabel: "Сортировка:",
    sortDefault: "По умолчанию",
    sortLowHigh: "Цена: по возрастанию",
    sortHighLow: "Цена: по убыванию",
    cartLabel: "Корзина",
    itemsLabel: "тов.",
    totalLabel: "Итого",
    viewDetails: "Подробнее",
    hideDetails: "Скрыть",
    addToCart: "В корзину",
    added: "Добавлено",
    detailsTitle: "Описание",
    specsTitle: "Характеристики",
    benefitsTitle: "Преимущества",
    deliveryTitle: "Доставка и гарантия",
    notesTitle: "Что демонстрирует этот компонент",
    notes: [
      "Рендер карточек товаров из JavaScript-массива.",
      "Открытие и закрытие деталей для каждой карточки.",
      "Обновление количества товаров и суммы корзины.",
      "Фильтр, сортировка и адаптивная сетка без библиотек.",
    ],
    login: "Войти",
    account: "Аккаунт",
    guestUser: "Guest User",
    email: "Email",
    password: "Пароль",
    signIn: "Sign in",
    close: "Закрыть",
    profile: "Профиль",
    orders: "Заказы",
    logout: "Выйти",
    emptyState: "Товары не найдены.",
    footerTitle: "Product Card Training",
    footerDescription:
      "Учебная верстка карточек товаров с интерактивностью на чистом JavaScript.",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    copyright: "© 2026 Orange Store. Учебный проект.",
  },
  en: {
    brand: "Orange Store",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About",
    navContacts: "Contacts",
    pageTitle: "Product Card Training",
    pageDescription:
      "A plain HTML, CSS, and JavaScript training page for product cards, filters, and simple UI states.",
    filterLabel: "Filter:",
    categories: {
      All: "All",
      Furniture: "Furniture",
      Accessories: "Accessories",
      Lighting: "Lighting",
      Workspace: "Workspace",
    },
    sortLabel: "Sort by:",
    sortDefault: "Default",
    sortLowHigh: "Price: low to high",
    sortHighLow: "Price: high to low",
    cartLabel: "Cart",
    itemsLabel: "items",
    totalLabel: "Total",
    viewDetails: "View details",
    hideDetails: "Hide details",
    addToCart: "Add to cart",
    added: "Added",
    detailsTitle: "Details",
    specsTitle: "Specs",
    benefitsTitle: "Benefits",
    deliveryTitle: "Delivery and warranty",
    notesTitle: "What this component demonstrates",
    notes: [
      "Rendering product cards from a JavaScript array.",
      "Opening and closing hidden details for each card.",
      "Updating cart item count and total with DOM events.",
      "Filter, sorting, and responsive CSS grid without libraries.",
    ],
    login: "Login",
    account: "Account",
    guestUser: "Guest User",
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    close: "Close",
    profile: "Profile",
    orders: "Orders",
    logout: "Logout",
    emptyState: "No products found.",
    footerTitle: "Product Card Training",
    footerDescription:
      "A training layout for product cards with plain JavaScript interactivity.",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    copyright: "© 2026 Orange Store. Training project.",
  },
  ua: {
    brand: "Orange Store",
    navHome: "Головна",
    navProducts: "Товари",
    navAbout: "Про проєкт",
    navContacts: "Контакти",
    pageTitle: "Product Card Training",
    pageDescription:
      "Навчальна сторінка на чистих HTML, CSS і JavaScript для тренування карток товарів, фільтрів і простих станів інтерфейсу.",
    filterLabel: "Фільтр:",
    categories: {
      All: "Усі",
      Furniture: "Меблі",
      Accessories: "Аксесуари",
      Lighting: "Освітлення",
      Workspace: "Робоче місце",
    },
    sortLabel: "Сортування:",
    sortDefault: "За замовчуванням",
    sortLowHigh: "Ціна: від нижчої",
    sortHighLow: "Ціна: від вищої",
    cartLabel: "Кошик",
    itemsLabel: "тов.",
    totalLabel: "Разом",
    viewDetails: "Детальніше",
    hideDetails: "Сховати",
    addToCart: "У кошик",
    added: "Додано",
    detailsTitle: "Опис",
    specsTitle: "Характеристики",
    benefitsTitle: "Переваги",
    deliveryTitle: "Доставка і гарантія",
    notesTitle: "Що демонструє цей компонент",
    notes: [
      "Рендер карток товарів із JavaScript-масиву.",
      "Відкриття і закриття деталей для кожної картки.",
      "Оновлення кількості товарів і суми кошика.",
      "Фільтр, сортування й адаптивна CSS-сітка без бібліотек.",
    ],
    login: "Увійти",
    account: "Акаунт",
    guestUser: "Guest User",
    email: "Email",
    password: "Пароль",
    signIn: "Sign in",
    close: "Закрити",
    profile: "Профіль",
    orders: "Замовлення",
    logout: "Вийти",
    emptyState: "Товарів не знайдено.",
    footerTitle: "Product Card Training",
    footerDescription:
      "Навчальна верстка карток товарів з інтерактивністю на чистому JavaScript.",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    copyright: "© 2026 Orange Store. Навчальний проєкт.",
  },
};

const products = [
  {
    id: 1,
    title: {
      ru: "Игровое кресло",
      en: "Gaming Chair",
      ua: "Ігрове крісло",
    },
    category: "Furniture",
    price: 189,
    oldPrice: 239,
    badge: "HOT",
    description: {
      ru: "Прочная карточка для тренировки сетки, цены и кнопок действия.",
      en: "A firm training card example for layout, pricing, and action buttons.",
      ua: "Міцна картка для тренування сітки, ціни та кнопок дії.",
    },
    details: {
      ru: "Кресло с высокой спинкой и надежной поддержкой для долгой работы за столом.",
      en: "High-back chair with solid support for long desk sessions.",
      ua: "Крісло з високою спинкою та надійною підтримкою для довгої роботи за столом.",
    },
    specs: {
      ru: ["Стальная рама", "Регулировка высоты", "Плотное сиденье"],
      en: ["Steel frame", "Adjustable height", "Dense foam seat"],
      ua: ["Сталева рама", "Регулювання висоти", "Щільне сидіння"],
    },
    benefits: {
      ru: ["Лучше для осанки", "Устойчивая база", "Удобно каждый день"],
      en: ["Better posture", "Stable base", "Easy daily use"],
      ua: ["Краща постава", "Стійка база", "Зручно щодня"],
    },
    shipping: {
      ru: "Доставка за 2 рабочих дня и гарантия на раму 12 месяцев.",
      en: "Ships in 2 business days with a 12-month frame warranty.",
      ua: "Доставка за 2 робочі дні та гарантія на раму 12 місяців.",
    },
  },
  {
    id: 2,
    title: {
      ru: "Механическая клавиатура",
      en: "Mechanical Keyboard",
      ua: "Механічна клавіатура",
    },
    category: "Accessories",
    price: 96,
    oldPrice: 129,
    badge: "SALE",
    description: {
      ru: "Компактная карточка с понятным заголовком, бейджем и скрытыми деталями.",
      en: "Compact keyboard card with a clear title, badge, and hidden specs.",
      ua: "Компактна картка з чітким заголовком, бейджем і прихованими деталями.",
    },
    details: {
      ru: "Тактильные переключатели и тяжелый корпус для уверенной печати.",
      en: "Tactile switches and a heavy case for focused typing practice.",
      ua: "Тактильні перемикачі та важкий корпус для впевненого друку.",
    },
    specs: {
      ru: ["87 клавиш", "Hot-swap переключатели", "Оранжевая пластина"],
      en: ["87-key layout", "Hot-swap switches", "Orange backplate"],
      ua: ["87 клавіш", "Hot-swap перемикачі", "Помаранчева пластина"],
    },
    benefits: {
      ru: ["Быстрый ввод", "Чистое рабочее место", "Долговечные переключатели"],
      en: ["Fast input", "Clean desk setup", "Durable switches"],
      ua: ["Швидке введення", "Охайний стіл", "Довговічні перемикачі"],
    },
    shipping: {
      ru: "Отслеживаемая доставка и гарантия на переключатели 6 месяцев.",
      en: "Includes tracked delivery and a 6-month switch warranty.",
      ua: "Відстежувана доставка та гарантія на перемикачі 6 місяців.",
    },
  },
  {
    id: 3,
    title: {
      ru: "Настольная лампа",
      en: "Desk Lamp",
      ua: "Настільна лампа",
    },
    category: "Lighting",
    price: 42,
    oldPrice: 58,
    badge: "NEW",
    description: {
      ru: "Простой контент товара для тренировки карточек одинаковой высоты.",
      en: "Simple product content for practicing equal-height grid cards.",
      ua: "Простий контент товару для тренування карток однакової висоти.",
    },
    details: {
      ru: "Угловая настольная лампа с направленным светом и металлическим корпусом.",
      en: "Angular desk lamp with a focused beam and metal body.",
      ua: "Кутова настільна лампа зі спрямованим світлом і металевим корпусом.",
    },
    specs: {
      ru: ["Матовый черный корпус", "Теплый LED", "Регулируемая ножка"],
      en: ["Matte black finish", "Warm LED", "Adjustable arm"],
      ua: ["Матовий чорний корпус", "Теплий LED", "Регульована ніжка"],
    },
    benefits: {
      ru: ["Меньше нагрузки на глаза", "Занимает мало места", "Строгий стиль"],
      en: ["Reduced eye strain", "Small footprint", "Sharp desk style"],
      ua: ["Менше навантаження на очі", "Займає мало місця", "Стриманий стиль"],
    },
    shipping: {
      ru: "Защитная упаковка и возврат в течение 30 дней.",
      en: "Delivered in protective packaging with a 30-day return window.",
      ua: "Захисне пакування та повернення протягом 30 днів.",
    },
  },
  {
    id: 4,
    title: {
      ru: "Подставка для монитора",
      en: "Monitor Stand",
      ua: "Підставка для монітора",
    },
    category: "Workspace",
    price: 64,
    oldPrice: 82,
    badge: "SALE",
    description: {
      ru: "Надежная карточка для проверки адаптивных колонок и взаимодействий.",
      en: "A sturdy item card for testing responsive columns and interactions.",
      ua: "Надійна картка для перевірки адаптивних колонок і взаємодій.",
    },
    details: {
      ru: "Приподнятая платформа для монитора с местом для хранения снизу.",
      en: "Raised monitor platform with storage space underneath.",
      ua: "Піднята платформа для монітора з місцем для зберігання знизу.",
    },
    specs: {
      ru: ["Металлические ножки", "Широкая панель", "Отверстие для кабелей"],
      en: ["Metal legs", "Wide top panel", "Cable opening"],
      ua: ["Металеві ніжки", "Широка панель", "Отвір для кабелів"],
    },
    benefits: {
      ru: ["Экран выше", "Больше места на столе", "Чище кабели"],
      en: ["Higher screen position", "More desk space", "Cleaner cables"],
      ua: ["Екран вище", "Більше місця на столі", "Охайніші кабелі"],
    },
    shipping: {
      ru: "Плоская упаковка и гарантия производителя 1 год.",
      en: "Ships flat-packed with a 1-year manufacturing warranty.",
      ua: "Плоске пакування та гарантія виробника 1 рік.",
    },
  },
];

const siteHeader = document.getElementById("siteHeader");
const productsGrid = document.getElementById("productsGrid");
const filterControls = document.getElementById("filterControls");
const sortSelect = document.getElementById("sortSelect");
const loginModal = document.getElementById("loginModal");
const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");
const sortLabel = document.getElementById("sortLabel");
const sortDefaultOption = document.getElementById("sortDefaultOption");
const sortLowHighOption = document.getElementById("sortLowHighOption");
const sortHighLowOption = document.getElementById("sortHighLowOption");
const demoNotesTitle = document.getElementById("demoNotesTitle");
const demoNotesList = document.getElementById("demoNotesList");
const siteFooter = document.getElementById("siteFooter");

let cartCount = 0;
let cartTotal = 0;
let openedProductId = null;
let activeCategory = "All";
let activeSort = "default";
let currentLanguage = "ru";
let isLoggedIn = false;
let isAccountMenuOpen = false;
const addButtonTimers = new Map();

function t() {
  return translations[currentLanguage];
}

function formatPrice(value) {
  return `$${value}`;
}

function localize(value) {
  return value[currentLanguage] || value.en;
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

function renderHeader() {
  siteHeader.innerHTML = `
    <div class="site-header__inner">
      <a class="site-brand" href="#">${t().brand}</a>

      <nav class="site-nav" aria-label="Main navigation">
        <a href="#">${t().navHome}</a>
        <a href="#productsGrid">${t().navProducts}</a>
        <a href="#demoNotesTitle">${t().navAbout}</a>
        <a href="#siteFooter">${t().navContacts}</a>
      </nav>

      <div class="site-actions">
        <div class="cart-panel" aria-label="Cart summary">
          <span id="cartCountText"></span>
          <span id="cartTotalText"></span>
        </div>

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

function renderStaticText() {
  document.documentElement.lang = currentLanguage === "ua" ? "uk" : currentLanguage;
  pageTitle.textContent = t().pageTitle;
  pageDescription.textContent = t().pageDescription;
  sortLabel.textContent = t().sortLabel;
  sortDefaultOption.textContent = t().sortDefault;
  sortLowHighOption.textContent = t().sortLowHigh;
  sortHighLowOption.textContent = t().sortHighLow;
  demoNotesTitle.textContent = t().notesTitle;
  demoNotesList.innerHTML = t()
    .notes.map((note) => `<li>${note}</li>`)
    .join("");
}

function renderFilterButtons() {
  filterControls.innerHTML = `
    <span class="control-label">${t().filterLabel}</span>
    ${["All", "Furniture", "Accessories", "Lighting"]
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
  `;

  filterControls.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      handleFilterChange(button.dataset.category);
    });
  });
}

function renderProducts(productsToRender) {
  if (productsToRender.length === 0) {
    productsGrid.innerHTML = `<p class="empty-state">${t().emptyState}</p>`;
    return;
  }

  productsGrid.innerHTML = productsToRender
    .map((product) => {
      const isOpen = openedProductId === product.id;

      return `
        <article
          class="product-card ${isOpen ? "is-open" : ""}"
          data-product-id="${product.id}"
        >
          <div class="product-card__image" aria-hidden="true">
            <span>${localize(product.title).charAt(0)}</span>
            <span class="product-card__badge">${product.badge}</span>
          </div>

          <div class="product-card__body">
            <p class="product-card__category">${t().categories[product.category]}</p>
            <h3>${localize(product.title)}</h3>
            <p class="product-card__description">${localize(product.description)}</p>

            <div class="product-card__price-row">
              <span class="product-card__price">${formatPrice(product.price)}</span>
              <span class="product-card__old-price">${formatPrice(product.oldPrice)}</span>
            </div>

            <div class="product-card__actions">
              <button
                class="button button--secondary"
                type="button"
                aria-expanded="${isOpen}"
                data-action="details"
              >
                ${isOpen ? t().hideDetails : t().viewDetails}
              </button>
              <button class="button" type="button" data-action="cart">
                ${t().addToCart}
              </button>
            </div>

            <div class="product-card__details ${isOpen ? "is-visible" : ""}" data-details>
              <h4>${t().detailsTitle}</h4>
              <p>${localize(product.details)}</p>

              <h4>${t().specsTitle}</h4>
              <ul>${createList(localize(product.specs))}</ul>

              <h4>${t().benefitsTitle}</h4>
              <ul>${createList(localize(product.benefits))}</ul>

              <h4>${t().deliveryTitle}</h4>
              <p>${localize(product.shipping)}</p>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderVisibleProducts() {
  renderFilterButtons();
  renderProducts(getVisibleProducts());
}

function renderCart() {
  const cartCountText = document.getElementById("cartCountText");
  const cartTotalText = document.getElementById("cartTotalText");

  if (!cartCountText || !cartTotalText) {
    return;
  }

  cartCountText.textContent = `${t().cartLabel}: ${cartCount} ${t().itemsLabel}`;
  cartTotalText.textContent = `${t().totalLabel}: ${formatPrice(cartTotal)}`;
}

function renderApp() {
  renderHeader();
  renderStaticText();
  renderVisibleProducts();
  renderFooter();
}

function setLanguage(language) {
  const shouldRestoreLoginModal = loginModal.classList.contains("is-open");

  currentLanguage = language;
  isAccountMenuOpen = false;
  renderApp();

  if (shouldRestoreLoginModal) {
    openLoginModal();
  }
}

function openLoginModal() {
  loginModal.innerHTML = `
    <div class="login-modal__panel" role="dialog" aria-modal="true" aria-labelledby="loginModalTitle">
      <h2 id="loginModalTitle">${t().login}</h2>
      <label>
        ${t().email}
        <input type="email" autocomplete="email" />
      </label>
      <label>
        ${t().password}
        <input type="password" autocomplete="current-password" />
      </label>
      <div class="login-modal__actions">
        <button class="button" type="button" id="signInButton">${t().signIn}</button>
        <button class="button button--secondary" type="button" id="closeLoginButton">
          ${t().close}
        </button>
      </div>
    </div>
  `;

  loginModal.classList.add("is-open");
  document.getElementById("signInButton").addEventListener("click", handleMockLogin);
  document.getElementById("closeLoginButton").addEventListener("click", closeLoginModal);
}

function closeLoginModal() {
  loginModal.classList.remove("is-open");
  loginModal.innerHTML = "";
}

function handleMockLogin() {
  isLoggedIn = true;
  isAccountMenuOpen = false;
  closeLoginModal();
  renderHeader();
}

function handleMockLogout() {
  isLoggedIn = false;
  isAccountMenuOpen = false;
  renderHeader();
}

function closeProductCard(card) {
  const details = card.querySelector("[data-details]");
  const detailsButton = card.querySelector('[data-action="details"]');

  card.classList.remove("is-open");
  details.classList.remove("is-visible");
  detailsButton.textContent = t().viewDetails;
  detailsButton.setAttribute("aria-expanded", "false");
}

function openProductCard(card) {
  const details = card.querySelector("[data-details]");
  const detailsButton = card.querySelector('[data-action="details"]');

  card.classList.add("is-open");
  details.classList.add("is-visible");
  detailsButton.textContent = t().hideDetails;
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

  button.textContent = t().added;

  window.clearTimeout(addButtonTimers.get(productId));

  const timerId = window.setTimeout(() => {
    button.textContent = t().addToCart;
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

sortSelect.addEventListener("change", (event) => {
  activeSort = event.target.value;
  handleSortChange(event.target.value);
});

loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) {
    closeLoginModal();
  }
});

renderApp();
