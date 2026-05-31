
# Express — Storefront (Phase 1)

A frontend-only, mobile-friendly fashion e-commerce web app. No backend yet — products live in local data files, and cart/wishlist/recently-viewed/orders persist in the browser (localStorage). Prices in PKR (Rs). Admin dashboard, real accounts, and database come in a later phase.

## Brand & Design System
- Colors: Black (primary), White (secondary), Gold (accent) — defined as oklch tokens in `src/styles.css`.
- Typography: modern sans-serif (display + body pairing), premium fashion look.
- Clean, elegant, generous spacing, subtle animations (Motion).
- Mobile-first: bottom navigation bar on mobile, full nav on desktop.

## Pages & Routes
```text
/                     Home (hero, categories, featured, new arrivals, best sellers, reviews)
/shop                 Product grid with filters (category, price, gender, size, color, search)
/category/$slug       Category-filtered listing (Men, Women, Shirts, Trousers, Bags, Accessories)
/product/$id          Product detail (image gallery, sizes, colors, qty, add to cart, related)
/cart                 Cart (update qty, remove, order summary)
/checkout             COD-only checkout (name, mobile, city, address, notes)
/order-confirmation   "Thank you. Your order has been placed successfully."
/account              Profile, order history (mock/local), order tracking UI
/login, /signup, /forgot-password   Auth UI screens (visual only this phase)
/about /contact /faqs /privacy /returns /terms   Footer info pages
/wishlist             Saved products
```

## Core Features (Phase 1)
- Catalog: ~24 demo products across Men, Women, Shirts, T-Shirts, Trousers, Pants, Handbags, Ladies Bags, Accessories — with images, price, discount badge, stock status, sizes, colors.
- Product cards: image, name, price (Rs), discount badge, stock status, add-to-cart.
- Cart: add/update/remove, live order summary, persisted in localStorage.
- COD checkout only — no card/PayPal/Stripe/online gateways. Fields: name, mobile, city, full address, order notes. On submit → saves order locally → confirmation screen.
- Search & filters: category, price range, gender, size, color.
- Wishlist + Recently Viewed (localStorage).
- Customer reviews/testimonials (static), product reviews on detail page (static).
- Discount coupon field in cart (simple demo codes).
- Floating WhatsApp support button.
- Account screens with mock order history + order tracking timeline UI.
- SEO: per-route `head()` titles/descriptions, single H1 per page, alt text, semantic HTML.

## Technical Approach
- Stack: existing TanStack Start + Tailwind v4 + shadcn/ui.
- Data: typed product data in `src/data/products.ts`; categories in `src/data/categories.ts`.
- State: lightweight cart/wishlist/recently-viewed via React context + localStorage (`src/lib/store/`).
- Images: generated fashion/product placeholder images saved to `src/assets/`.
- Reusable components: `ProductCard`, `ProductGrid`, `Filters`, `CartItem`, `BottomNav`, `Header`, `Footer`, `WhatsAppButton`, `RatingStars`, `Hero`, `CategoryTile`.
- Hero set to mobile-friendly; toggle preview to mobile to review bottom nav.

## Explicitly NOT in this phase
- Real authentication / database (frontend-only by your choice) — auth pages are UI mockups.
- Admin dashboard (Phase 2).
- Online payments of any kind (COD only, permanently per requirement).

## Suggested Phase 2 (later)
Enable Lovable Cloud → real auth, products/orders in database, admin dashboard (analytics, product/category/order/customer management), and wire the storefront to live data. Optionally wrap as Android/iOS with Capacitor.
