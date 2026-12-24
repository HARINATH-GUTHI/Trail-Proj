/* ==========================================================
   VASTRAA — Shared partials (navbar, footer, cart drawer)
   Injected via JS so every page stays in sync without a server.
   ========================================================== */

const ICONS = {
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2l1.5 4h9L18 2"/><path d="M3.5 8h17l-1.4 12.2a2 2 0 0 1-2 1.8H6.9a2 2 0 0 1-2-1.8L3.5 8z"/><path d="M8.5 11a3.5 3.5 0 0 0 7 0"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>`
};

function navLink(href, label, current){
  const active = current === href ? ' active' : '';
  return `<a href="${href}"${active ? ' class="active"':''}>${label}</a>`;
}

function renderHeader(current=''){
  const el = document.getElementById('site-header');
  if(!el) return;
  el.innerHTML = `
  <div class="announce">Free shipping across India on orders above ₹1,999 &nbsp;•&nbsp; Festive Sale — Up to 60% off</div>
  <nav class="navbar">
    <div class="container">
      <button class="hamburger icon-btn" aria-label="Menu">${ICONS.menu}</button>
      <a href="index.html" class="brand">Vastra<span>a</span></a>
      <div class="nav-links">
        ${navLink('index.html','Home',current)}
        ${navLink('shop.html','Shop All',current)}
        ${navLink('shop.html?cat=shirts','Shirts',current)}
        ${navLink('shop.html?cat=pants','Pants',current)}
        ${navLink('shop.html?cat=shoes','Shoes',current)}
        ${navLink('shop.html?cat=ethnic-women','Ethnic Wear',current)}
        ${navLink('track-order.html','Track Order',current)}
      </div>
      <form class="nav-search" onsubmit="doSiteSearch(event)">
        ${ICONS.search}
        <input type="text" id="site-search-input" placeholder="Search for kurtas, sneakers, sarees, shirts…">
      </form>
      <div class="nav-icons">
        <a href="account.html" class="icon-btn" aria-label="Account" title="Account">${ICONS.user}</a>
        <a href="wishlist.html" class="icon-btn" aria-label="Wishlist" title="Wishlist">${ICONS.heart}<span class="badge js-wish-badge">0</span></a>
        <button class="icon-btn" aria-label="Cart" title="Cart" onclick="openCart()">${ICONS.bag}<span class="badge js-cart-badge">0</span></button>
      </div>
    </div>
  </nav>`;
}

function renderFooter(){
  const el = document.getElementById('site-footer');
  if(!el) return;
  el.innerHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">Vastra<span style="color:var(--gold-400)">a</span></div>
          <p style="font-size:.92rem; line-height:1.7; max-width:280px;">Contemporary Indian fashion — ethnic wear, everyday essentials and accessories, crafted for the modern wardrobe.</p>
          <div class="social-row">
            <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1z"/></svg></a>
            <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 5.8a8.3 8.3 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.8A11.7 11.7 0 0 1 3.2 4.6a4.2 4.2 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.3 4 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.3 8.3 0 0 1 2 18.4a11.7 11.7 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5A8.4 8.4 0 0 0 22 5.8z"/></svg></a>
          </div>
        </div>
        <div>
          <h5>Shop</h5>
          <ul>
            <li><a href="shop.html?cat=shirts">Shirts</a></li>
            <li><a href="shop.html?cat=pants">Pants</a></li>
            <li><a href="shop.html?cat=shoes">Shoes</a></li>
            <li><a href="shop.html?cat=ethnic-men">Men's Ethnic</a></li>
            <li><a href="shop.html?cat=ethnic-women">Women's Ethnic</a></li>
            <li><a href="shop.html?cat=accessories">Accessories</a></li>
          </ul>
        </div>
        <div>
          <h5>Help</h5>
          <ul>
            <li><a href="track-order.html">Track your order</a></li>
            <li><a href="#">Shipping &amp; returns</a></li>
            <li><a href="#">Size guide</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Contact us</a></li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="#">About Vastraa</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="admin-login.html" style="opacity:.55">Store owner login</a></li>
          </ul>
        </div>
        <div>
          <h5>Stay in the loop</h5>
          <p style="font-size:.88rem; margin-bottom:14px;">Get first access to new drops and festive edits.</p>
          <form onsubmit="event.preventDefault(); VASTRAA.showToast('Subscribed! Welcome to Vastraa.'); this.reset();" style="display:flex; gap:8px;">
            <input type="email" required placeholder="Email address" style="flex:1; padding:12px 14px; border-radius:999px; border:none; font-size:.85rem;">
            <button class="btn btn-gold btn-sm" type="submit">Join</button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Vastraa Fashion Pvt. Ltd. All rights reserved.</span>
        <span>Made for the modern Indian wardrobe 🪔</span>
      </div>
    </div>
  </footer>`;
}

function renderCartDrawer(){
  if(document.querySelector('.cart-drawer')) return;
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.id = 'cart-overlay';
  overlay.onclick = closeCart;
  document.body.appendChild(overlay);

  const drawer = document.createElement('div');
  drawer.className = 'cart-drawer';
  drawer.id = 'cart-drawer';
  drawer.innerHTML = `
    <div class="cart-head">
      <h3>Your Bag (<span class="js-cart-badge">0</span>)</h3>
      <button class="icon-btn" onclick="closeCart()">${ICONS.close}</button>
    </div>
    <div class="cart-items" id="cart-items-list"></div>
    <div class="cart-foot" id="cart-foot"></div>`;
  document.body.appendChild(drawer);
}

function renderCartContents(){
  const listEl = document.getElementById('cart-items-list');
  const footEl = document.getElementById('cart-foot');
  if(!listEl) return;
  const cart = VASTRAA.getCart();
  if(cart.length === 0){
    listEl.innerHTML = `<div class="empty-state">
      <svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" stroke-width="1.4" style="margin:0 auto 14px;"><path d="M6 2l1.5 4h9L18 2"/><path d="M3.5 8h17l-1.4 12.2a2 2 0 0 1-2 1.8H6.9a2 2 0 0 1-2-1.8L3.5 8z"/></svg>
      <p>Your bag is empty.</p></div>`;
    footEl.innerHTML = `<a href="shop.html" class="btn btn-primary btn-block">Start Shopping</a>`;
    return;
  }
  let subtotal = 0;
  listEl.innerHTML = cart.map(item => {
    const p = CATALOG.getById(item.productId);
    if(!p) return '';
    subtotal += p.price * item.qty;
    return `
    <div class="cart-item">
      <img src="${p.image}" alt="${p.name}">
      <div class="cart-item-info">
        <strong>${p.name}</strong>
        <span>Size: ${item.size}</span><br>
        <span>${VASTRAA.money(p.price)}</span>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)">+</button>
          <button class="remove-btn" onclick="changeQty('${item.key}','remove')">Remove</button>
        </div>
      </div>
    </div>`;
  }).join('');
  footEl.innerHTML = `
    <div class="cart-sub"><span>Subtotal</span><span>${VASTRAA.money(subtotal)}</span></div>
    <a href="checkout.html" class="btn btn-primary btn-block btn-lg">Checkout Securely</a>
    <a href="cart.html" class="btn btn-outline btn-block" style="margin-top:10px;">View Full Bag</a>`;
}

function changeQty(key, delta){
  if(delta === 'remove'){ VASTRAA.removeFromCart(key); }
  else{ VASTRAA.updateQty(key, delta); }
  renderCartContents();
  if(typeof onCartChanged === 'function') onCartChanged();
}

function openCart(){
  renderCartContents();
  document.getElementById('cart-overlay').classList.add('show');
  document.getElementById('cart-drawer').classList.add('show');
}
function closeCart(){
  document.getElementById('cart-overlay').classList.remove('show');
  document.getElementById('cart-drawer').classList.remove('show');
}

function doSiteSearch(e){
  e.preventDefault();
  const q = document.getElementById('site-search-input').value.trim();
  if(q) location.href = 'shop.html?q=' + encodeURIComponent(q);
}

function initPartials(current=''){
  renderHeader(current);
  renderFooter();
  renderCartDrawer();
  document.dispatchEvent(new Event('DOMContentLoaded'));
  VASTRAA.updateCartBadge?.();
}
