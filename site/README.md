# Vastraa — Fashion E-commerce Website (Demo Build)

A fully-navigable, multi-page e-commerce frontend for an Indian fashion store —
216 products across 6 categories, cart, wishlist, checkout, order tracking,
login/signup, and an owner-only admin panel. Built with plain HTML/CSS/JS
(no build step) so you can open it directly or drop it on any static host.

## How to view it
Double-click `index.html`, or for the best experience serve it locally:
```
cd site
python3 -m http.server 8000
```
then open `http://localhost:8000`.

## Pages
- `index.html` — Home (hero, categories, trending, new arrivals, testimonials)
- `shop.html` — Full catalog with category/size/price/color/rating filters + sort + pagination
- `product.html?id=` — Product detail page
- `cart.html` / checkout drawer — Shopping bag
- `checkout.html` — Address + payment method + order summary
- `order-confirmation.html?id=` — Post-purchase confirmation
- `track-order.html` — Order status tracker (lookup by Order ID)
- `login.html` / `signup.html` — Auth
- `account.html` — Order history for the logged-in user
- `wishlist.html` — Saved items
- `admin-login.html` / `admin.html` — Owner-only dashboard (products, orders, customers)

## Design system
- Palette: deep jewel plum + antique gold on an ivory canvas (`css/style.css` `:root`)
- Type: Cormorant Garamond (display) + Poppins (body/UI) — see font note below
- Glassmorphism panels, gradient CTAs, hover sheen/lift, and scroll-reveal
  animations (IntersectionObserver, respects `prefers-reduced-motion`)

### About the fonts you requested
Milka, Orange Avenue Demo, and Armelie are premium/non-web-licensed fonts and
aren't available through free font CDNs, so they weren't used. Cormorant
Garamond + Poppins were chosen as a free, similarly elegant pairing. If you
own licensed files for those fonts, drop the `.woff2` files into a `/fonts`
folder and add `@font-face` rules at the top of `css/style.css` — everything
else will pick them up automatically since the font variables are centralized.

## ⚠️ Important — this is a frontend demo, not a live store yet
Three things you explicitly asked for **cannot run inside a static zip file**
and need real infrastructure:

1. **Real backend + database** — Currently, cart/wishlist/login/orders are
   stored in the browser's `localStorage` (per device, not shared, not secure).
   To go live you need a server (e.g. Node/Express, or a BaaS like Supabase/
   Firebase) with a real database (Postgres/MySQL/MongoDB) behind an API.
2. **Real authentication** — `signup()`/`login()` in `js/app.js` are demo
   stand-ins (passwords stored in plaintext in localStorage — fine for a demo,
   unsafe for production). Real auth needs server-side password hashing
   (bcrypt/argon2), sessions or JWTs, and HTTPS.
3. **Real payment gateway** — Checkout is a UI simulation; no money moves.
   To accept real payments, integrate a gateway such as Razorpay or Stripe:
   create an order on your backend, take payment via their SDK/checkout, and
   verify the payment server-side via webhook before marking an order paid.

**The admin panel is also only a client-side gate** (a passkey checked in the
browser — currently `vastraa-owner-2026`, change it in `js/app.js`). This
keeps casual visitors out but is *not real security*: anyone who reads the
JS can find the passkey. Once you have a real backend, gate `/admin` behind
a server-side "is this user an admin" check on every request, not just a
password prompt in the browser.

## Product images
Product photos are pulled live from a free stock-photo service
(loremflickr.com) keyed by category, so they load real photographs when the
page is opened with an internet connection, but they're not your own product
photography. Swap the `image`/`image2` URLs in `js/products-data.js` for
your real product photo URLs (or local file paths) whenever you have them —
the structure (one product = one JSON object) stays the same.

## Adding/editing products
All 216 products live in `js/products-data.js` as a single `PRODUCTS` array.
Each product is a plain object — copy an existing one and edit the fields to
add more. When you have a real backend, replace `CATALOG.getAllProducts()`
in `js/products.js` with a `fetch('/api/products')` call instead.
