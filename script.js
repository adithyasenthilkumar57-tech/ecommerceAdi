/**
 * TrendAura E-Commerce Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DOM Elements ---
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const searchToggle = document.querySelector('.search-toggle');
    const searchOverlay = document.querySelector('.search-overlay');
    const closeSearch = document.querySelector('.close-search');
    const cartToggle = document.querySelector('.cart-toggle');
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartDrawerOverlay = document.querySelector('.cart-drawer-overlay');
    const closeCartBtn = document.querySelector('.close-cart');
    const revealElements = document.querySelectorAll('.reveal-up');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productGrid = document.getElementById('productGrid');
    const cartCountEl = document.querySelector('.cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const toastContainer = document.getElementById('toast-container');

    // --- 2. State Management ---
    let cart = [];

    // Products Data
    const products = [
        {
            id: 1, title: 'Classic Leather Oxford', category: 'oxford', price: 140.00, oldPrice: 180.00,
            imageDefault: 'https://images.unsplash.com/photo-1614252535036-7c06ebf197b1?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1614252232743-66dce6a4fede?w=600&q=80',
            brand: 'TrendAura', isSale: true
        },
        {
            id: 2, title: 'Suede Penny Loafer', category: 'loafer', price: 95.00,
            imageDefault: 'https://images.unsplash.com/photo-1560159677-4581f1246b0a?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1620959051061-6893dd67345f?w=600&q=80',
            brand: 'Urban Core'
        },
        {
            id: 3, title: 'Cap Toe Derby', category: 'oxford', price: 125.00,
            imageDefault: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614c3a?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1594411124618-1f38e60058e0?w=600&q=80',
            brand: 'Essence', isSale: false
        },
        {
            id: 4, title: 'Chelsea Leather Boot', category: 'boot', price: 160.00, oldPrice: 200.00,
            imageDefault: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&q=80',
            brand: 'TrendAura', isSale: true
        },
        {
            id: 5, title: 'Double Monk Strap', category: 'oxford', price: 150.00,
            imageDefault: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1631557022026-621e25e1fc5a?w=600&q=80',
            brand: 'Luxe Accents'
        },
        {
            id: 6, title: 'Tassel Loafer', category: 'loafer', price: 110.00,
            imageDefault: 'https://images.unsplash.com/photo-1620959051061-6893dd67345f?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1560159677-4581f1246b0a?w=600&q=80',
            brand: 'Visionary'
        },
        {
            id: 7, title: 'Wingtip Brogue', category: 'oxford', price: 135.00,
            imageDefault: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80',
            brand: 'Silhouette'
        },
        {
            id: 8, title: 'Minimalist Chukka Boot', category: 'boot', price: 120.00,
            imageDefault: 'https://images.unsplash.com/photo-1610214841744-8d9ad7fc9f6c?w=600&q=80',
            imageHover: 'https://images.unsplash.com/photo-1588117305388-6268c7e6c1e5?w=600&q=80',
            brand: 'Basics'
        }
    ];

    // --- 3. UI Interactions ---
    
    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mobileMenu.classList.remove('open');
        }
    });

    // Search Toggle
    searchToggle.addEventListener('click', () => searchOverlay.classList.add('active'));
    closeSearch.addEventListener('click', () => searchOverlay.classList.remove('active'));

    // Cart Drawer Toggle
    const openCart = () => {
        cartDrawer.classList.add('active');
        cartDrawerOverlay.classList.add('active');
    };
    const closeCart = () => {
        cartDrawer.classList.remove('active');
        cartDrawerOverlay.classList.remove('active');
    };

    cartToggle.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartDrawerOverlay.addEventListener('click', closeCart);

    // Scroll Reveal Animation via IntersectionObserver
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -100px 0px', threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 4. Product Rendering & Filtering ---
    
    function renderProducts(filter = 'all') {
        productGrid.innerHTML = '';
        const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);
        
        filteredProducts.forEach((product, index) => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card reveal-up';
            productCard.style.setProperty('--delay', `${(index % 4) * 0.1}s`);
            
            productCard.innerHTML = `
                <div class="product-image-wrapper">
                    ${product.isSale ? '<span class="product-badge sale">Sale</span>' : ''}
                    <img src="${product.imageDefault}" alt="${product.title}" class="img-default" loading="lazy">
                    <img src="${product.imageHover}" alt="${product.title}" class="img-hover" loading="lazy">
                    <div class="product-actions">
                        <button class="btn-add-cart" data-id="${product.id}">Add to Cart</button>
                        <button class="btn-wishlist" aria-label="Add to Wishlist">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <div class="product-brand">${product.brand}</div>
                    <div class="product-title">${product.title}</div>
                    <div class="product-price">
                        ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                        <span>$${product.price.toFixed(2)}</span>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
            revealObserver.observe(productCard);
        });

        // Attach event listeners to new Add to Cart buttons
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                addToCart(id);
            });
        });
        
        // Wishlist button click effect
        document.querySelectorAll('.btn-wishlist').forEach(btn => {
            btn.addEventListener('click', function() {
                this.classList.toggle('active');
                if(this.classList.contains('active')) {
                    this.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#e63946" stroke="#e63946" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
                    showToast('Added to wishlist');
                } else {
                    this.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
                }
            });
        });
    }

    // Initialize Products
    renderProducts();

    // Filter Buttons logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });

    // --- 5. Cart Logic ---
    
    function updateCartUI() {
        cartCountEl.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<div class="empty-cart-msg" style="text-align:center; padding: 2rem 0; color: #666;">Your cart is empty.</div>';
            cartTotalPriceEl.textContent = '$0.00';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let totalVal = 0;

        cart.forEach(item => {
            totalVal += item.price * item.quantity;
            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                <img src="${item.imageDefault}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn minus" data-id="${item.id}">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });

        cartTotalPriceEl.textContent = `$${totalVal.toFixed(2)}`;

        // Re-attach listeners for qty and remove
        document.querySelectorAll('.qty-btn.minus').forEach(btn => btn.addEventListener('click', (e) => updateQuantity(parseInt(e.target.dataset.id), -1)));
        document.querySelectorAll('.qty-btn.plus').forEach(btn => btn.addEventListener('click', (e) => updateQuantity(parseInt(e.target.dataset.id), 1)));
        document.querySelectorAll('.remove-item').forEach(btn => btn.addEventListener('click', (e) => removeFromCart(parseInt(e.target.dataset.id))));
    }

    function addToCart(id) {
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCartUI();
        showToast(`Added ${product.title} to cart`);
        openCart(); // Open cart on add
    }

    function updateQuantity(id, change) {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCartUI();
            }
        }
    }

    function removeFromCart(id) {
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
    }

    // --- 6. Toast Notifications ---
    
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span>${message}</span>
        `;
        toastContainer.appendChild(toast);
        
        // Trigger reflow
        void toast.offsetWidth;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400); // Wait for transition
        }, 3000);
    }

    // --- 7. Countdown Timer ---
    
    const countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 3); // Set 3 days from now
    const targetTime = countdownDate.getTime();

    const timerInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetTime - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown").innerHTML = "<b>SALE ENDED</b>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    }, 1000);

    // Initial render cart UI
    updateCartUI();
});
