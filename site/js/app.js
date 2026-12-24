/* ==========================================================
   VASTRAA — App Core
   Demo data layer using localStorage. Swap the DATA LAYER
   section for real API calls when you connect a backend.
   ========================================================== */

const VASTRAA = (() => {

  const LS = {
    cart: 'vastraa_cart',
    wishlist: 'vastraa_wishlist',
    user: 'vastraa_user',
    users: 'vastraa_users',
    orders: 'vastraa_orders',
    adminAuth: 'vastraa_admin_auth'
  };

  /* ---------------- DATA LAYER (demo — replace with real API) ---------------- */
  function getCart(){ return JSON.parse(localStorage.getItem(LS.cart) || '[]'); }
  function saveCart(cart){ localStorage.setItem(LS.cart, JSON.stringify(cart)); updateCartBadge(); }
  function getWishlist(){ return JSON.parse(localStorage.getItem(LS.wishlist) || '[]'); }
  function saveWishlist(w){ localStorage.setItem(LS.wishlist, JSON.stringify(w)); updateWishBadge(); }
  function getUser(){ return JSON.parse(localStorage.getItem(LS.user) || 'null'); }
  function getUsers(){ return JSON.parse(localStorage.getItem(LS.users) || '[]'); }
  function getOrders(){ return JSON.parse(localStorage.getItem(LS.orders) || '[]'); }
  function saveOrders(o){ localStorage.setItem(LS.orders, JSON.stringify(o)); }

  function addToCart(productId, size, qty=1){
    const cart = getCart();
    const key = productId + '_' + size;
    const existing = cart.find(i => i.key === key);
    if(existing){ existing.qty += qty; }
    else{ cart.push({ key, productId, size, qty }); }
    saveCart(cart);
    showToast('Added to bag');
  }
  function removeFromCart(key){
    saveCart(getCart().filter(i => i.key !== key));
  }
  function updateQty(key, delta){
    const cart = getCart();
    const item = cart.find(i => i.key === key);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0){ removeFromCart(key); return; }
    saveCart(cart);
  }
  function toggleWishlist(productId){
    let w = getWishlist();
    if(w.includes(productId)){ w = w.filter(id => id !== productId); }
    else{ w.push(productId); showToast('Saved to wishlist'); }
    saveWishlist(w);
    return w.includes(productId);
  }

  function cartCount(){ return getCart().reduce((n,i) => n + i.qty, 0); }
  function wishCount(){ return getWishlist().length; }

  function updateCartBadge(){
    document.querySelectorAll('.js-cart-badge').forEach(el => el.textContent = cartCount());
  }
  function updateWishBadge(){
    document.querySelectorAll('.js-wish-badge').forEach(el => el.textContent = wishCount());
  }

  /* ---------------- AUTH (demo — replace with real backend auth) ---------------- */
  function signup(name, email, password, phone){
    const users = getUsers();
    if(users.find(u => u.email === email)) return { ok:false, msg:'An account with this email already exists.' };
    const user = { id:'U'+Date.now(), name, email, phone, joined:new Date().toISOString() };
    users.push({ ...user, password }); // NOTE: demo only — never store plaintext passwords in a real backend
    localStorage.setItem(LS.users, JSON.stringify(users));
    localStorage.setItem(LS.user, JSON.stringify(user));
    return { ok:true };
  }
  function login(email, password){
    const users = getUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if(!found) return { ok:false, msg:'Invalid email or password.' };
    const { password: _pw, ...user } = found;
    localStorage.setItem(LS.user, JSON.stringify(user));
    return { ok:true };
  }
  function logout(){ localStorage.removeItem(LS.user); location.href = 'index.html'; }

  /* ---------------- ORDERS (demo) ---------------- */
  function placeOrder(cartItems, address, paymentMethod, totals){
    const orders = getOrders();
    const order = {
      id: 'VAS' + Math.floor(100000 + Math.random()*899999),
      date: new Date().toISOString(),
      items: cartItems,
      address, paymentMethod, totals,
      status: 'Processing',
      user: getUser()?.email || 'guest@vastraa.com'
    };
    orders.unshift(order);
    saveOrders(orders);
    saveCart([]);
    return order;
  }

  /* ---------------- ADMIN GATE (demo — client-side only) ----------------
     IMPORTANT: this only hides the UI in the browser. It is NOT real
     security. A real deployment must check admin role server-side on
     every admin API request against your authenticated backend session. */
  const ADMIN_PASSKEY = 'vastraa-owner-2026'; // change this, and move real auth server-side
  function adminLogin(passkey){
    if(passkey === ADMIN_PASSKEY){ sessionStorage.setItem(LS.adminAuth, '1'); return true; }
    return false;
  }
  function isAdmin(){ return sessionStorage.getItem(LS.adminAuth) === '1'; }
  function adminLogout(){ sessionStorage.removeItem(LS.adminAuth); }

  /* ---------------- UI HELPERS ---------------- */
  function showToast(msg){
    let t = document.querySelector('.toast');
    if(!t){
      t = document.createElement('div');
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg> ${msg}`;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function starString(rating){
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5-full);
  }

  function money(n){ return '₹' + Math.round(n).toLocaleString('en-IN'); }

  function initScrollReveal(){
    const els = document.querySelectorAll('.reveal, .reveal-stagger');
    if(!('IntersectionObserver' in window)){ els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    els.forEach(el => io.observe(el));
  }

  function initNavbarShrink(){
    const nav = document.querySelector('.navbar');
    if(!nav) return;
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  function initAmbientBg(){
    if(document.querySelector('.ambient-bg')) return;
    const div = document.createElement('div');
    div.className = 'ambient-bg';
    div.innerHTML = '<span></span><span></span><span></span>';
    document.body.prepend(div);
  }

  function refreshAuthUI(){
    const user = getUser();
    document.querySelectorAll('.js-account-label').forEach(el => {
      el.textContent = user ? user.name.split(' ')[0] : 'Account';
    });
    document.querySelectorAll('.js-auth-only').forEach(el => el.style.display = user ? '' : 'none');
    document.querySelectorAll('.js-guest-only').forEach(el => el.style.display = user ? 'none' : '');
  }

  function initHamburger(){
    const btn = document.querySelector('.hamburger');
    const menu = document.querySelector('.nav-links');
    if(!btn || !menu) return;
    btn.addEventListener('click', () => menu.classList.toggle('mobile-open'));
  }

  function init(){
    initAmbientBg();
    updateCartBadge();
    updateWishBadge();
    refreshAuthUI();
    initScrollReveal();
    initNavbarShrink();
    initHamburger();
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    getCart, saveCart, getWishlist, saveWishlist, getUser, getUsers, getOrders, saveOrders,
    addToCart, removeFromCart, updateQty, toggleWishlist, cartCount, wishCount,
    signup, login, logout, placeOrder, adminLogin, isAdmin, adminLogout,
    showToast, starString, money, initScrollReveal
  };
})();
