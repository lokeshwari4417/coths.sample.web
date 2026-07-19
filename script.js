/* =========================================================
   URBAN THREADS — script.js
   Vanilla JS. No dependencies.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------
     0. PRODUCT DATA
  ----------------------------------------------------- */
  const PRODUCTS = [
    { id: 1, name: 'Tailored Wool Blazer', category: 'Men', price: 189, oldPrice: 249, rating: 5, badge: '-24%',
      img: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=700&auto=format&fit=crop',
      desc: 'A sharply tailored wool blazer cut for a clean, modern silhouette. Fully lined with horn-effect buttons.' },
    { id: 2, name: 'Silk Slip Dress', category: 'Women', price: 129, oldPrice: null, rating: 4.5, badge: 'NEW',
      img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=700&auto=format&fit=crop',
      desc: 'Fluid silk slip dress with a bias cut that skims the body. Finished with adjustable straps.' },
    { id: 3, name: 'Minimalist Leather Sneakers', category: 'Shoes', price: 99, oldPrice: 140, rating: 4.5, badge: '-30%',
      img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=700&auto=format&fit=crop',
      desc: 'Full-grain leather sneakers with a low profile and cushioned sole for all-day comfort.' },
    { id: 4, name: 'Gold Chain Necklace', category: 'Accessories', price: 59, oldPrice: null, rating: 5, badge: null,
      img: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=700&auto=format&fit=crop',
      desc: '18k gold-plated chain necklace, hand-finished with a lobster clasp closure.' },
    { id: 5, name: 'Oversized Cotton Hoodie', category: 'Men', price: 79, oldPrice: 99, rating: 4, badge: '-20%',
      img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=700&auto=format&fit=crop',
      desc: 'Heavyweight cotton fleece hoodie with a relaxed, oversized fit and ribbed cuffs.' },
    { id: 6, name: 'Tailored Wide-Leg Trousers', category: 'Women', price: 109, oldPrice: null, rating: 4.5, badge: 'NEW',
      img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=700&auto=format&fit=crop',
      desc: 'High-waisted wide-leg trousers in a fluid crepe fabric that drapes beautifully.' },
    { id: 7, name: 'Classic Leather Belt', category: 'Accessories', price: 45, oldPrice: 60, rating: 4.5, badge: '-25%',
      img: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=700&auto=format&fit=crop',
      desc: 'Full-grain leather belt with a brushed gold buckle. Cut to size in-house.' },
    { id: 8, name: 'Structured Ankle Boots', category: 'Shoes', price: 159, oldPrice: null, rating: 5, badge: null,
      img: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=700&auto=format&fit=crop',
      imgAlt: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=700&auto=format&fit=crop',
      desc: 'Structured leather ankle boots with a block heel, built for everyday wear.' }
  ];

  const wishlist = new Set();
  let cart = []; // { id, qty }

  /* -----------------------------------------------------
     1. LOADING SPINNER
  ----------------------------------------------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('loader--hide'), 500);
  });

  /* -----------------------------------------------------
     2. STICKY NAVBAR
  ----------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const onScrollNav = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScrollNav);
  onScrollNav();

  /* -----------------------------------------------------
     3. MOBILE HAMBURGER MENU
  ----------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  mobileNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  /* -----------------------------------------------------
     4. ACTIVE NAV LINK ON SCROLL
  ----------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.navbar__links .nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
    });
  });

  /* -----------------------------------------------------
     5. SMOOTH SCROLLING (anchor links)
  ----------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        }
      }
    });
  });

  /* -----------------------------------------------------
     6. DARK MODE TOGGLE
  ----------------------------------------------------- */
  const darkModeToggle = document.getElementById('darkModeToggle');
  const applyTheme = (theme) => {
    document.body.setAttribute('data-theme', theme);
    darkModeToggle.innerHTML = theme === 'dark'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  };
  applyTheme('light');
  darkModeToggle.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(current);
  });

  /* -----------------------------------------------------
     7. SEARCH BOX
  ----------------------------------------------------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  const openSearch = () => {
    searchPanel.classList.add('open');
    setTimeout(() => searchInput.focus(), 300);
  };
  const closeSearch = () => {
    searchPanel.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
  };
  searchToggle.addEventListener('click', () => {
    searchPanel.classList.contains('open') ? closeSearch() : openSearch();
  });
  searchClose.addEventListener('click', closeSearch);

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = '';
    if (!q) return;
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    if (!matches.length) {
      searchResults.innerHTML = `<p class="search-empty">No products found for "${escapeHtml(searchInput.value)}"</p>`;
      return;
    }
    matches.forEach(p => {
      const row = document.createElement('div');
      row.className = 'search-result-item';
      row.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <div><strong>${p.name}</strong><span>${p.category} · $${p.price}</span></div>
      `;
      row.addEventListener('click', () => { closeSearch(); openQuickView(p.id); });
      searchResults.appendChild(row);
    });
  });

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* -----------------------------------------------------
     8. PRODUCT GRID RENDER + FILTER
  ----------------------------------------------------- */
  const productGrid = document.getElementById('productGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function starMarkup(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) html += '<i class="fa-solid fa-star"></i>';
      else if (rating >= i - 0.5) html += '<i class="fa-regular fa-star-half-stroke"></i>';
      else html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
  }

  function renderProducts(filter = 'All') {
    productGrid.innerHTML = '';
    const list = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    list.forEach((p, idx) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.style.animationDelay = `${idx * 0.06}s`;
      card.innerHTML = `
        <div class="product-card__media">
          <img class="img-main" src="${p.img}" alt="${p.name}">
          <img class="img-alt" src="${p.imgAlt}" alt="${p.name} alternate view">
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
          <button class="wishlist-btn" data-id="${p.id}" aria-label="Add to wishlist"><i class="fa-regular fa-heart"></i></button>
          <button class="product-card__quick" data-id="${p.id}">Quick View</button>
        </div>
        <div class="product-card__body">
          <p class="product-card__cat">${p.category}</p>
          <h3 class="product-card__name">${p.name}</h3>
          <div class="product-card__stars">${starMarkup(p.rating)} <span>(${p.rating})</span></div>
          <div class="product-card__price">
            <span class="price-now">$${p.price.toFixed(2)}</span>
            ${p.oldPrice ? `<span class="price-old">$${p.oldPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="add-cart-btn" data-id="${p.id}"><i class="fa-solid fa-bag-shopping"></i> Add to Cart</button>
        </div>
      `;
      productGrid.appendChild(card);
    });

    // wire up buttons for the freshly rendered cards
    productGrid.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => handleAddToCart(e, Number(btn.dataset.id), btn));
    });
    productGrid.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', () => toggleWishlist(Number(btn.dataset.id), btn));
    });
    productGrid.querySelectorAll('.product-card__quick').forEach(btn => {
      btn.addEventListener('click', () => openQuickView(Number(btn.dataset.id)));
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });

  // category cards + nav links can also drive the filter
  document.querySelectorAll('[data-filter]').forEach(el => {
    el.addEventListener('click', () => {
      const filter = el.dataset.filter;
      const targetBtn = [...filterBtns].find(b => b.dataset.filter === filter);
      if (targetBtn) targetBtn.click();
    });
  });

  renderProducts('All');

  /* -----------------------------------------------------
     9. WISHLIST
  ----------------------------------------------------- */
  function toggleWishlist(id, btn) {
    if (wishlist.has(id)) {
      wishlist.delete(id);
      btn.classList.remove('active');
      btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
      showToast('Removed from wishlist', 'fa-regular fa-heart');
    } else {
      wishlist.add(id);
      btn.classList.add('active');
      btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
      showToast('Added to wishlist', 'fa-solid fa-heart');
    }
  }

  /* -----------------------------------------------------
     10. CART: ADD / DRAWER / COUNT / TOTAL
  ----------------------------------------------------- */
  const cartToggle = document.getElementById('cartToggle');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartClose = document.getElementById('cartClose');
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');

  function openCart() { cartOverlay.classList.add('open'); cartDrawer.classList.add('open'); }
  function closeCart() { cartOverlay.classList.remove('open'); cartDrawer.classList.remove('open'); }
  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  function handleAddToCart(e, id, btn) {
    // add to cart data
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });

    // button micro animation
    btn.classList.add('added');
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
    setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = original; }, 1200);

    // flying-to-cart ripple animation from click point
    spawnFlyDot(e.clientX, e.clientY);

    renderCart();
    showToast('Added to bag', 'fa-solid fa-bag-shopping');
  }

  function spawnFlyDot(x, y) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed;left:${x}px;top:${y}px;width:10px;height:10px;border-radius:50%;
      background:#D4AF37;z-index:2000;pointer-events:none;transition:all .7s cubic-bezier(.22,.68,0,1);
    `;
    document.body.appendChild(dot);
    const cartRect = cartToggle.getBoundingClientRect();
    requestAnimationFrame(() => {
      dot.style.left = cartRect.left + cartRect.width / 2 + 'px';
      dot.style.top = cartRect.top + cartRect.height / 2 + 'px';
      dot.style.transform = 'scale(.2)';
      dot.style.opacity = '0.2';
    });
    setTimeout(() => dot.remove(), 750);
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
    cartCountEl.textContent = totalQty;
    cartCountEl.style.display = totalQty ? 'flex' : 'none';

    cartItemsEl.innerHTML = '';
    if (!cart.length) {
      cartItemsEl.appendChild(cartEmptyEl);
      cartTotalEl.textContent = '$0.00';
      return;
    }

    let total = 0;
    cart.forEach(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return;
      total += p.price * item.qty;
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <div class="cart-item__info">
          <strong>${p.name}</strong>
          <span>$${p.price.toFixed(2)}</span>
          <div class="cart-item__qty">
            <button data-action="dec" data-id="${p.id}">−</button>
            <span>${item.qty}</span>
            <button data-action="inc" data-id="${p.id}">+</button>
          </div>
          <div class="cart-item__remove" data-id="${p.id}">Remove</div>
        </div>
      `;
      cartItemsEl.appendChild(row);
    });
    cartTotalEl.textContent = `$${total.toFixed(2)}`;

    cartItemsEl.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const item = cart.find(c => c.id === id);
        if (!item) return;
        if (btn.dataset.action === 'inc') item.qty += 1;
        if (btn.dataset.action === 'dec') item.qty = Math.max(1, item.qty - 1);
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll('.cart-item__remove').forEach(el => {
      el.addEventListener('click', () => {
        cart = cart.filter(c => c.id !== Number(el.dataset.id));
        renderCart();
      });
    });
  }
  renderCart();

  /* -----------------------------------------------------
     11. QUICK VIEW MODAL
  ----------------------------------------------------- */
  const quickViewOverlay = document.getElementById('quickViewOverlay');
  const quickViewBody = document.getElementById('quickViewBody');
  const quickViewClose = document.getElementById('quickViewClose');

  function openQuickView(id) {
    const p = PRODUCTS.find(prod => prod.id === id);
    if (!p) return;
    quickViewBody.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="modal__info">
        <p class="product-card__cat">${p.category}</p>
        <h3>${p.name}</h3>
        <div class="product-card__stars">${starMarkup(p.rating)} <span>(${p.rating})</span></div>
        <div class="product-card__price">
          <span class="price-now">$${p.price.toFixed(2)}</span>
          ${p.oldPrice ? `<span class="price-old">$${p.oldPrice.toFixed(2)}</span>` : ''}
        </div>
        <p class="desc">${p.desc}</p>
        <div class="modal__sizes">
          ${['XS', 'S', 'M', 'L', 'XL'].map((s, i) => `<button class="${i === 2 ? 'active' : ''}">${s}</button>`).join('')}
        </div>
        <button class="btn btn--dark btn--full" id="quickAddCart" data-id="${p.id}"><i class="fa-solid fa-bag-shopping"></i> Add to Cart</button>
      </div>
    `;
    quickViewBody.querySelectorAll('.modal__sizes button').forEach(btn => {
      btn.addEventListener('click', () => {
        quickViewBody.querySelectorAll('.modal__sizes button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    quickViewBody.querySelector('#quickAddCart').addEventListener('click', (e) => {
      handleAddToCart(e, p.id, e.currentTarget);
    });
    quickViewOverlay.classList.add('open');
  }
  quickViewClose.addEventListener('click', () => quickViewOverlay.classList.remove('open'));
  quickViewOverlay.addEventListener('click', (e) => {
    if (e.target === quickViewOverlay) quickViewOverlay.classList.remove('open');
  });

  /* -----------------------------------------------------
     12. TOAST NOTIFICATIONS
  ----------------------------------------------------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message, icon = 'fa-solid fa-circle-check') {
    clearTimeout(toastTimer);
    toast.innerHTML = `<i class="${icon}"></i> ${message}`;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  /* -----------------------------------------------------
     13. TRENDING PRODUCTS SLIDER
  ----------------------------------------------------- */
  const sliderTrack = document.getElementById('sliderTrack');
  const slides = sliderTrack.children;
  const dotsWrap = document.getElementById('sliderDots');
  let slideIndex = 0;
  let autoSlideTimer;

  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }

  function updateSlider() {
    sliderTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
    [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === slideIndex));
  }
  function goToSlide(i) { slideIndex = i; updateSlider(); resetAutoSlide(); }
  function nextSlide() { slideIndex = (slideIndex + 1) % slides.length; updateSlider(); }
  function prevSlide() { slideIndex = (slideIndex - 1 + slides.length) % slides.length; updateSlider(); }
  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextSlide, 4000);
  }

  document.getElementById('sliderNext').addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
  document.getElementById('sliderPrev').addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  resetAutoSlide();

  /* -----------------------------------------------------
     14. FAQ ACCORDION
  ----------------------------------------------------- */
  document.querySelectorAll('.accordion__item').forEach(item => {
    const trigger = item.querySelector('.accordion__trigger');
    const panel = item.querySelector('.accordion__panel');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion__item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.accordion__panel').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* -----------------------------------------------------
     15. NEWSLETTER VALIDATION
  ----------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterMsg = document.getElementById('newsletterMsg');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
      newsletterMsg.textContent = 'Please enter a valid email address.';
      newsletterMsg.className = 'newsletter__msg error';
      return;
    }
    newsletterMsg.textContent = `Thanks! A confirmation has been sent to ${email}.`;
    newsletterMsg.className = 'newsletter__msg success';
    newsletterForm.reset();
    showToast('Subscribed successfully', 'fa-solid fa-envelope-circle-check');
  });

  /* -----------------------------------------------------
     16. CONTACT FORM VALIDATION
  ----------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const contactMsg = document.getElementById('contactMsg');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const fields = [
      { el: document.getElementById('cName'), rule: v => v.trim().length > 1, msg: 'Please enter your name.' },
      { el: document.getElementById('cEmail'), rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email.' },
      { el: document.getElementById('cSubject'), rule: v => v.trim().length > 2, msg: 'Please add a subject.' },
      { el: document.getElementById('cMessage'), rule: v => v.trim().length > 9, msg: 'Message should be at least 10 characters.' }
    ];
    fields.forEach(f => {
      const group = f.el.closest('.form-group');
      const errorEl = group.querySelector('.error-msg');
      if (!f.rule(f.el.value)) {
        group.classList.add('invalid');
        errorEl.textContent = f.msg;
        valid = false;
      } else {
        group.classList.remove('invalid');
        errorEl.textContent = '';
      }
    });

    if (!valid) return;
    contactMsg.textContent = 'Thank you — your message has been sent. We will reply within 24 hours.';
    contactForm.reset();
    showToast('Message sent', 'fa-solid fa-paper-plane');
  });

  /* -----------------------------------------------------
     17. SCROLL TO TOP
  ----------------------------------------------------- */
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('show', window.scrollY > 500);
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------------------------------
     18. FADE-IN ON SCROLL (IntersectionObserver)
  ----------------------------------------------------- */
  const fadeEls = document.querySelectorAll('.fade-up');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el => io.observe(el));

  /* -----------------------------------------------------
     19. ANIMATED COUNTERS
  ----------------------------------------------------- */
  const counters = document.querySelectorAll('.stat__num');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterIO.observe(c));

  /* -----------------------------------------------------
     20. COUNTDOWN TIMER FOR SALE
  ----------------------------------------------------- */
  const saleEnd = new Date();
  saleEnd.setDate(saleEnd.getDate() + 3);
  saleEnd.setHours(23, 59, 59, 0);

  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function pad(n) { return String(n).padStart(2, '0'); }
  function updateCountdown() {
    const diff = saleEnd - new Date();
    if (diff <= 0) {
      cdDays.textContent = cdHours.textContent = cdMins.textContent = cdSecs.textContent = '00';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    cdDays.textContent = pad(d);
    cdHours.textContent = pad(h);
    cdMins.textContent = pad(m);
    cdSecs.textContent = pad(s);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* -----------------------------------------------------
     21. BUTTON RIPPLE EFFECT
  ----------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.style.position = 'relative';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });

  /* -----------------------------------------------------
     22. FOOTER YEAR
  ----------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* -----------------------------------------------------
     23. ESC KEY CLOSES OVERLAYS
  ----------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeSearch();
      quickViewOverlay.classList.remove('open');
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    }
  });

});
