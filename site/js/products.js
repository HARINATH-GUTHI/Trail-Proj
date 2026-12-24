/* ==========================================================
   VASTRAA — Product rendering + catalog helpers
   Reads from PRODUCTS (products-data.js). Swap getAllProducts()
   for a fetch() to your real backend when ready.
   ========================================================== */

const CATALOG = (() => {

  function getAllProducts(){ return PRODUCTS; }

  function getById(id){ return PRODUCTS.find(p => p.id === Number(id)); }

  function getByCategory(cat){ return PRODUCTS.filter(p => p.category === cat); }

  const CATEGORY_META = {
    'shirts': { label:'Shirts', hero:'https://loremflickr.com/700/900/shirt,mens-fashion/all?lock=901' },
    'pants': { label:'Pants', hero:'https://loremflickr.com/700/900/trousers,denim/all?lock=902' },
    'shoes': { label:'Shoes', hero:'https://loremflickr.com/700/900/shoes,footwear/all?lock=903' },
    'ethnic-men': { label:"Men's Ethnic", hero:'https://loremflickr.com/700/900/kurta,indian-fashion/all?lock=904' },
    'ethnic-women': { label:"Women's Ethnic", hero:'https://loremflickr.com/700/900/saree,indian-fashion/all?lock=905' },
    'accessories': { label:'Accessories', hero:'https://loremflickr.com/700/900/accessories,jewelry/all?lock=906' }
  };

  function productCard(p){
    const wishlist = VASTRAA.getWishlist();
    const isWished = wishlist.includes(p.id);
    return `
    <div class="product-card reveal" data-id="${p.id}">
      <a href="product.html?id=${p.id}" class="product-thumb">
        <img class="img-a" src="${p.image}" alt="${p.name}" loading="lazy">
        <img class="img-b" src="${p.image2}" alt="${p.name}" loading="lazy">
        <div class="product-badges">
          ${p.discount >= 30 ? `<span class="badge-pill">-${p.discount}%</span>` : ''}
          ${p.stock < 6 && p.stock > 0 ? `<span class="badge-pill gold">Almost Gone</span>` : ''}
          ${p.stock === 0 ? `<span class="badge-pill gold">Sold Out</span>` : ''}
        </div>
      </a>
      <button class="wishlist-btn ${isWished ? 'active':''}" onclick="CATALOG.handleWishClick(event, ${p.id})" aria-label="Save to wishlist">
        <svg viewBox="0 0 24 24" fill="${isWished ? 'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
      </button>
      <button class="quick-add sheen" onclick="CATALOG.quickAdd(event, ${p.id})" ${p.stock===0?'disabled':''}>${p.stock===0?'Notify Me':'+ Quick Add to Bag'}</button>
      <a href="product.html?id=${p.id}" class="product-info">
        <span class="product-brand">${p.brand}</span>
        <span class="product-name">${p.name}</span>
        <span class="product-rating"><span class="stars">${VASTRAA.starString(p.rating)}</span> ${p.rating} (${p.reviews})</span>
        <div class="product-price-row">
          <span class="price-now">${VASTRAA.money(p.price)}</span>
          <span class="price-mrp">${VASTRAA.money(p.mrp)}</span>
          <span class="price-off">${p.discount}% off</span>
        </div>
      </a>
    </div>`;
  }

  function renderGrid(container, products){
    if(typeof container === 'string') container = document.querySelector(container);
    if(!container) return;
    if(products.length === 0){
      container.innerHTML = `<div class="empty-page" style="grid-column:1/-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <h3>No products match your filters</h3><p style="color:var(--ink-400)">Try clearing a few filters.</p>
      </div>`;
      return;
    }
    container.innerHTML = products.map(productCard).join('');
    VASTRAA.initScrollReveal();
  }

  function quickAdd(e, id){
    e.preventDefault(); e.stopPropagation();
    const p = getById(id);
    VASTRAA.addToCart(id, p.sizes[Math.floor(p.sizes.length/2)], 1);
  }
  function handleWishClick(e, id){
    e.preventDefault(); e.stopPropagation();
    const active = VASTRAA.toggleWishlist(id);
    e.currentTarget.classList.toggle('active', active);
    e.currentTarget.querySelector('svg').setAttribute('fill', active ? 'currentColor' : 'none');
  }

  return { getAllProducts, getById, getByCategory, CATEGORY_META, productCard, renderGrid, quickAdd, handleWishClick };
})();
