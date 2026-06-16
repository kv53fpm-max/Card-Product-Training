# Ecommerce Demo Audit

## Current State

- Structure: project is split into `css/`, `js/data/`, `js/components/`, `js/pages/`, `js/utils/`, and `assets/images/`.
- Routes: hash routing supports `#/home`, `#/products`, `#/product/:id`, `#/cart`, and `#/about`; empty hash redirects to `#/home`.
- Home page: promo banner, hero, benefits, featured products, and category links are rendered from JS.
- Products page: search, category filters, advanced filters, sorting, empty state, and product cards work on in-memory product data.
- Product detail page: gallery, thumbnails, localized product info, promo block, add to cart, and checkout preview are present.
- Cart page: in-memory cart supports quantity changes, remove item, clear cart, summary, and checkout preview.
- Header/footer: rendered as components; header includes navigation, mini cart, language switcher, and mock account state.
- Languages: RU / EN / UA switch updates routes without resetting the current hash.
- Mock login: frontend-only modal toggles `Login` / `Account`; no real auth or backend.
- Promo FIRST25: stored in `localStorage` with 5-hour expiry and a per-second countdown.
- Storage: `localStorage` is currently used for promo expiry and closed promo banner only.

## Small Issues / Technical Debt

- Cart state is not persisted after reload.
- Product data still uses remote placeholder URLs instead of local product images.
- Some module files use shared global `App` state; this is simple for static HTML, but harder to test as the app grows.
- Checkout is still only a preview modal; there is no multi-step checkout form.
- Filters and sort state are not reflected in the URL, so catalog views are not shareable.

## Suggested Next Steps

1. Persist cart items, selected language, and active filters in `localStorage`.
2. Add wishlist / compare actions for a fuller ecommerce simulation.
3. Add a checkout page with contact, delivery, payment preview, and order success state.
4. Add product badges/labels for stock level, best seller, and limited offer.
5. Add URL query/hash state for search, filters, sorting, and category pages.
6. Replace placeholder images with curated local assets in `assets/images/`.
7. Improve accessibility: keyboard focus order, aria labels for cart controls, modal focus handling.
8. Refactor shared `App` state into smaller state helpers when the next feature set grows.
