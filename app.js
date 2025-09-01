// Application Data and State Management
class ECommerceApp {
    constructor() {
        this.data = {
            categories: [
                {
                    id: 1, name: "Electronics", slug: "electronics",
                    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
                    children: [
                        {id: 11, name: "Smartphones", slug: "smartphones"},
                        {id: 12, name: "Laptops", slug: "laptops"},
                        {id: 13, name: "Headphones", slug: "headphones"},
                        {id: 14, name: "Cameras", slug: "cameras"},
                        {id: 15, name: "Tablets", slug: "tablets"}
                    ]
                },
                {
                    id: 2, name: "Fashion", slug: "fashion",
                    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400",
                    children: [
                        {id: 21, name: "Men's Clothing", slug: "mens-clothing"},
                        {id: 22, name: "Women's Clothing", slug: "womens-clothing"},
                        {id: 23, name: "Footwear", slug: "footwear"},
                        {id: 24, name: "Accessories", slug: "accessories"},
                        {id: 25, name: "Watches", slug: "watches"}
                    ]
                },
                {
                    id: 3, name: "Home & Kitchen", slug: "home-kitchen",
                    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
                    children: [
                        {id: 31, name: "Furniture", slug: "furniture"},
                        {id: 32, name: "Kitchen Appliances", slug: "kitchen-appliances"},
                        {id: 33, name: "Home Decor", slug: "home-decor"},
                        {id: 34, name: "Bedding", slug: "bedding"}
                    ]
                },
                {
                    id: 4, name: "Sports & Fitness", slug: "sports-fitness",
                    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
                    children: [
                        {id: 41, name: "Exercise Equipment", slug: "exercise-equipment"},
                        {id: 42, name: "Sports Wear", slug: "sports-wear"},
                        {id: 43, name: "Outdoor Gear", slug: "outdoor-gear"}
                    ]
                }
            ],
            products: [
                {
                    id: 1, name: "iPhone 15 Pro Max", slug: "iphone-15-pro-max",
                    category_id: 11, price: 1199, original_price: 1299, brand: "Apple",
                    rating: 4.8, reviews_count: 2450, stock: 25,
                    images: [
                        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
                        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
                        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500"
                    ],
                    description: "The most advanced iPhone ever with A17 Pro chip, titanium design, and revolutionary camera system.",
                    features: ["A17 Pro Chip", "48MP Main Camera", "5G Connectivity", "Face ID", "Titanium Design", "Action Button"],
                    specifications: {
                        "Display": "6.7-inch Super Retina XDR", "Storage": "256GB", "RAM": "8GB",
                        "Battery": "4422mAh", "OS": "iOS 17", "Colors": "Natural Titanium, Blue Titanium, White Titanium, Black Titanium"
                    }
                },
                {
                    id: 2, name: "Samsung Galaxy S24 Ultra", slug: "samsung-galaxy-s24-ultra",
                    category_id: 11, price: 1099, original_price: 1199, brand: "Samsung",
                    rating: 4.7, reviews_count: 1890, stock: 18,
                    images: [
                        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500",
                        "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500"
                    ],
                    description: "Premium Android flagship with S Pen, 200MP camera, and advanced AI features.",
                    features: ["S Pen Included", "200MP Camera", "Snapdragon 8 Gen 3", "S24 Ultra AI", "120Hz Display"],
                    specifications: {"Display": "6.8-inch Dynamic AMOLED", "Storage": "512GB", "RAM": "12GB", "Battery": "5000mAh"}
                },
                {
                    id: 3, name: "MacBook Pro 14-inch M3", slug: "macbook-pro-14-m3",
                    category_id: 12, price: 1599, original_price: 1699, brand: "Apple",
                    rating: 4.9, reviews_count: 1250, stock: 12,
                    images: [
                        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500",
                        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
                    ],
                    description: "Professional laptop with M3 chip, Liquid Retina XDR display, and all-day battery life.",
                    features: ["M3 Chip", "Liquid Retina XDR", "18-hour Battery", "Magic Keyboard", "Force Touch Trackpad"],
                    specifications: {"Processor": "Apple M3", "Display": "14.2-inch Liquid Retina XDR", "RAM": "16GB", "Storage": "512GB SSD"}
                },
                {
                    id: 4, name: "Sony WH-1000XM5", slug: "sony-wh-1000xm5",
                    category_id: 13, price: 299, original_price: 349, brand: "Sony",
                    rating: 4.8, reviews_count: 3200, stock: 45,
                    images: [
                        "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
                        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500"
                    ],
                    description: "Industry-leading noise canceling wireless headphones with premium sound quality.",
                    features: ["Active Noise Canceling", "30-hour Battery", "Touch Controls", "Quick Charge", "Multipoint Connection"],
                    specifications: {"Driver": "30mm", "Battery": "30 hours", "Connectivity": "Bluetooth 5.2", "Weight": "249g"}
                },
                {
                    id: 5, name: "Nike Air Max 270", slug: "nike-air-max-270",
                    category_id: 23, price: 150, original_price: 180, brand: "Nike",
                    rating: 4.6, reviews_count: 2100, stock: 32,
                    images: [
                        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
                        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500"
                    ],
                    description: "Lifestyle shoe with the largest Max Air unit yet for all-day comfort and modern style.",
                    features: ["Max Air Unit", "Breathable Mesh", "Rubber Outsole", "Lifestyle Design"],
                    specifications: {"Upper": "Mesh and synthetic", "Sole": "Rubber with Air Max technology", "Closure": "Lace-up", "Sizes": "6-13 US"}
                },
                {
                    id: 6, name: "Dell XPS 13", slug: "dell-xps-13",
                    category_id: 12, price: 999, original_price: 1199, brand: "Dell",
                    rating: 4.5, reviews_count: 890, stock: 15,
                    images: ["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500"],
                    description: "Ultra-portable laptop with stunning InfinityEdge display.",
                    features: ["Intel Core i7", "13.3-inch FHD+", "16GB RAM", "512GB SSD"],
                    specifications: {"Processor": "Intel Core i7-1165G7", "Display": "13.3-inch FHD+", "RAM": "16GB", "Storage": "512GB SSD"}
                },
                {
                    id: 7, name: "AirPods Pro", slug: "airpods-pro",
                    category_id: 13, price: 249, original_price: 279, brand: "Apple",
                    rating: 4.7, reviews_count: 1500, stock: 50,
                    images: ["https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=500"],
                    description: "Active Noise Cancellation earbuds with Transparency mode.",
                    features: ["Active Noise Cancellation", "Transparency Mode", "Spatial Audio", "MagSafe Charging"],
                    specifications: {"Battery": "6 hours + 30 with case", "Connectivity": "Bluetooth 5.3", "Water Resistance": "IPX4"}
                },
                {
                    id: 8, name: "Adidas Ultraboost 22", slug: "adidas-ultraboost-22",
                    category_id: 23, price: 180, original_price: 200, brand: "Adidas",
                    rating: 4.4, reviews_count: 950, stock: 28,
                    images: ["https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500"],
                    description: "Premium running shoes with responsive BOOST midsole.",
                    features: ["BOOST Midsole", "Primeknit Upper", "Continental Rubber", "Responsive Cushioning"],
                    specifications: {"Upper": "Primeknit", "Midsole": "BOOST", "Outsole": "Continental Rubber", "Drop": "10mm"}
                }
            ],
            users: [
                {
                    id: 1, name: "John Customer", email: "customer@demo.com", password: "customer123",
                    role: "customer", phone: "+1234567890", verified: true,
                    addresses: [{
                        type: "home", street: "123 Main Street", city: "New York", state: "NY",
                        zip: "10001", country: "USA", isDefault: true
                    }]
                },
                {
                    id: 2, name: "Admin User", email: "admin@demo.com", password: "admin123",
                    role: "admin", phone: "+1234567891", verified: true
                }
            ],
            orders: [
                {
                    id: 1, user_id: 1, status: "delivered", total: 1498,
                    items: [
                        {product_id: 1, name: "iPhone 15 Pro Max", quantity: 1, price: 1199},
                        {product_id: 4, name: "Sony WH-1000XM5", quantity: 1, price: 299}
                    ],
                    shipping_address: {
                        name: "John Customer", street: "123 Main Street", city: "New York", state: "NY", zip: "10001"
                    },
                    payment: {method: "card", transaction_id: "TXN123456", gateway: "razorpay"},
                    created_at: "2024-02-01T14:30:00Z"
                }
            ],
            reviews: [
                {
                    id: 1, product_id: 1, user_id: 1, rating: 5,
                    comment: "Amazing phone! The camera quality is outstanding and battery life is excellent.",
                    created_at: "2024-02-15T10:30:00Z"
                },
                {
                    id: 2, product_id: 4, user_id: 1, rating: 5,
                    comment: "Best noise canceling headphones I've ever used. Perfect for work from home.",
                    created_at: "2024-02-10T16:45:00Z"
                }
            ]
        };

        this.state = {
            currentUser: null,
            currentPage: 'home',
            cart: JSON.parse(localStorage.getItem('cart')) || [],
            filters: { category: null, brand: null, priceRange: null, rating: null, searchQuery: '' },
            sortBy: 'featured',
            currentProduct: null,
            filteredProducts: []
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.updateCartCount();
        this.checkAuthState();
        this.renderHomePage();
    }

    // Authentication Methods
    checkAuthState() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.state.currentUser = JSON.parse(userData);
            this.updateAuthUI();
        }
    }

    login(email, password) {
        const user = this.data.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.state.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.updateAuthUI();
            this.hideModal('login-modal');
            this.showToast('Login successful!', 'success');
            
            if (user.role === 'admin') {
                this.showPage('admin-page');
                this.renderAdminDashboard();
            }
            return true;
        }
        this.showToast('Invalid credentials', 'error');
        return false;
    }

    register(userData) {
        const existingUser = this.data.users.find(u => u.email === userData.email);
        if (existingUser) {
            this.showToast('Email already registered', 'error');
            return false;
        }

        this.showModal('otp-modal');
        this.pendingUser = {
            id: this.data.users.length + 1,
            ...userData,
            role: 'customer',
            verified: false,
            addresses: []
        };
        return true;
    }

    verifyOTP(otp) {
        if (otp === '123456') {
            this.data.users.push(this.pendingUser);
            this.state.currentUser = this.pendingUser;
            localStorage.setItem('currentUser', JSON.stringify(this.pendingUser));
            this.updateAuthUI();
            this.hideModal('otp-modal');
            this.showToast('Registration successful!', 'success');
            return true;
        }
        this.showToast('Invalid OTP', 'error');
        return false;
    }

    logout() {
        this.state.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateAuthUI();
        this.showPage('home-page');
        this.showToast('Logged out successfully', 'success');
    }

    updateAuthUI() {
        const loginBtn = document.getElementById('login-btn');
        const userDropdown = document.getElementById('user-dropdown');
        
        if (this.state.currentUser) {
            loginBtn.innerHTML = `<i class="fas fa-user"></i> ${this.state.currentUser.name}`;
            userDropdown.classList.remove('hidden');
        } else {
            loginBtn.innerHTML = '<i class="fas fa-user"></i> Login';
            userDropdown.classList.add('hidden');
        }
    }

    // Product and Category Methods
    getProduct(id) {
        return this.data.products.find(p => p.id === parseInt(id));
    }

    getCategory(id) {
        for (let category of this.data.categories) {
            const found = category.children.find(c => c.id === parseInt(id));
            if (found) return found;
        }
        return null;
    }

    searchProducts(query) {
        if (!query) return this.data.products;
        
        return this.data.products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.brand.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
        );
    }

    filterProducts(products) {
        let filtered = [...products];

        if (this.state.filters.category) {
            filtered = filtered.filter(p => p.category_id === this.state.filters.category);
        }

        if (this.state.filters.brand) {
            filtered = filtered.filter(p => p.brand === this.state.filters.brand);
        }

        if (this.state.filters.priceRange) {
            const [min, max] = this.state.filters.priceRange;
            filtered = filtered.filter(p => p.price >= min && p.price <= max);
        }

        if (this.state.filters.rating) {
            filtered = filtered.filter(p => p.rating >= this.state.filters.rating);
        }

        this.state.filteredProducts = filtered;
        return filtered;
    }

    sortProducts(products) {
        const sorted = [...products];
        
        switch (this.state.sortBy) {
            case 'price-low':
                return sorted.sort((a, b) => a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b) => b.price - a.price);
            case 'rating':
                return sorted.sort((a, b) => b.rating - a.rating);
            case 'newest':
                return sorted.sort((a, b) => b.id - a.id);
            default:
                return sorted;
        }
    }

    // Cart Methods
    addToCart(productId, quantity = 1) {
        const product = this.getProduct(productId);
        if (!product) return;

        const existingItem = this.state.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.state.cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.images[0],
                quantity: quantity
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showToast(`${product.name} added to cart`, 'success');
    }

    removeFromCart(productId) {
        this.state.cart = this.state.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.renderCartPage();
    }

    updateCartQuantity(productId, quantity) {
        const item = this.state.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
            this.updateCartCount();
            this.renderCartPage();
        }
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.state.cart));
    }

    updateCartCount() {
        const count = this.state.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').textContent = count;
    }

    getCartTotal() {
        return this.state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    // Order Methods
    createOrder(orderData) {
        if (!this.state.currentUser) {
            this.showToast('Please login to place order', 'error');
            return false;
        }

        const order = {
            id: this.data.orders.length + 1,
            user_id: this.state.currentUser.id,
            status: 'pending',
            total: this.getCartTotal(),
            items: this.state.cart.map(item => ({
                product_id: item.id,
                name: item.name,
                quantity: item.quantity,
                price: item.price
            })),
            shipping_address: orderData.shipping,
            payment: orderData.payment,
            created_at: new Date().toISOString()
        };

        this.data.orders.push(order);
        this.state.cart = [];
        this.saveCart();
        this.updateCartCount();
        
        this.showToast('Order placed successfully!', 'success');
        this.showPage('profile-page');
        this.renderProfilePage();
        
        return true;
    }

    // UI Rendering Methods
    renderHomePage() {
        this.renderCategories();
        this.renderFeaturedProducts();
    }

    renderCategories() {
        const grid = document.getElementById('category-grid');
        if (!grid) return;
        
        grid.innerHTML = this.data.categories.map(category => `
            <div class="category-card" data-category-id="${category.id}">
                <img src="${category.image}" alt="${category.name}" loading="lazy">
                <div class="category-card-content">
                    <h3>${category.name}</h3>
                    <p>${category.children.length} subcategories</p>
                </div>
            </div>
        `).join('');

        // Add click handlers to category cards
        grid.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const categoryId = parseInt(card.dataset.categoryId);
                this.filterByCategory(categoryId);
            });
        });
    }

    renderFeaturedProducts() {
        const grid = document.getElementById('featured-products-grid');
        if (!grid) return;
        
        const featured = this.data.products.slice(0, 6);
        grid.innerHTML = featured.map(product => this.createProductCard(product)).join('');
        
        // Add click handlers to product cards
        this.bindProductCardEvents(grid);
    }

    renderProductsPage(products = this.data.products) {
        const filtered = this.filterProducts(products);
        const sorted = this.sortProducts(filtered);
        
        const resultsCount = document.getElementById('results-count');
        if (resultsCount) {
            resultsCount.textContent = 
                filtered.length === this.data.products.length ? 
                'Showing all products' : 
                `Showing ${filtered.length} results`;
        }

        const grid = document.getElementById('products-grid');
        if (grid) {
            grid.innerHTML = sorted.map(product => this.createProductCard(product)).join('');
            this.bindProductCardEvents(grid);
        }
        
        this.renderBrandFilters();
    }

    bindProductCardEvents(container) {
        container.querySelectorAll('.product-card').forEach(card => {
            const productId = card.dataset.productId;
            if (productId) {
                card.addEventListener('click', (e) => {
                    if (!e.target.closest('.add-to-cart-btn')) {
                        this.showProductDetail(parseInt(productId));
                    }
                });
            }
        });

        container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = parseInt(btn.dataset.productId);
                this.addToCart(productId);
            });
        });
    }

    renderBrandFilters() {
        const brands = [...new Set(this.data.products.map(p => p.brand))];
        const container = document.getElementById('brand-filters');
        if (!container) return;
        
        container.innerHTML = brands.map(brand => `
            <label>
                <input type="checkbox" value="${brand}" ${this.state.filters.brand === brand ? 'checked' : ''}>
                ${brand}
            </label>
        `).join('');

        // Add event listeners to brand filters
        container.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                this.toggleBrandFilter(e.target.value, e.target.checked);
            });
        });
    }

    createProductCard(product) {
        const discount = Math.round(((product.original_price - product.price) / product.original_price) * 100);
        const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                <div class="product-card-content">
                    <div class="product-brand">${product.brand}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${stars}</span>
                        <span class="rating-text">(${product.reviews_count})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">$${product.price}</span>
                        <span class="original-price">$${product.original_price}</span>
                        <span class="discount">${discount}% off</span>
                    </div>
                    <button class="add-to-cart-btn" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    }

    renderProductDetail(productId) {
        const product = this.getProduct(productId);
        if (!product) return;

        const container = document.getElementById('product-detail-content');
        const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
        const discount = Math.round(((product.original_price - product.price) / product.original_price) * 100);

        container.innerHTML = `
            <div class="product-images">
                <img src="${product.images[0]}" alt="${product.name}" class="main-image" id="main-image">
                <div class="thumbnail-images">
                    ${product.images.map((img, index) => `
                        <img src="${img}" alt="${product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                             data-image="${img}">
                    `).join('')}
                </div>
            </div>
            <div class="product-info">
                <h1>${product.name}</h1>
                <div class="product-meta">
                    <div class="product-brand">Brand: ${product.brand}</div>
                    <div class="product-rating">
                        <span class="stars">${stars}</span>
                        <span class="rating-text">${product.rating} (${product.reviews_count} reviews)</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">$${product.price}</span>
                        <span class="original-price">$${product.original_price}</span>
                        <span class="discount">${discount}% off</span>
                    </div>
                    <div class="stock-info">
                        <span class="status status--success">In Stock (${product.stock} available)</span>
                    </div>
                </div>
                
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button class="quantity-btn" id="decrease-qty">-</button>
                        <input type="number" value="1" min="1" max="${product.stock}" class="quantity-input" id="product-quantity">
                        <button class="quantity-btn" id="increase-qty">+</button>
                    </div>
                    <button class="btn btn--primary btn--lg" id="add-to-cart-detail" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="btn btn--outline btn--lg" id="buy-now" data-product-id="${product.id}">
                        Buy Now
                    </button>
                </div>
                
                <div class="product-features">
                    <h3>Key Features</h3>
                    <ul class="features-list">
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="product-description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                </div>
                
                <div class="specifications">
                    <h3>Specifications</h3>
                    ${Object.entries(product.specifications).map(([key, value]) => `
                        <div class="spec-row">
                            <span class="spec-label">${key}</span>
                            <span class="spec-value">${value}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Bind events for product detail page
        this.bindProductDetailEvents(productId);
    }

    bindProductDetailEvents(productId) {
        // Thumbnail image handlers
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                const imageUrl = e.target.dataset.image;
                this.changeMainImage(imageUrl, e.target);
            });
        });

        // Quantity controls
        const decreaseBtn = document.getElementById('decrease-qty');
        const increaseBtn = document.getElementById('increase-qty');
        const quantityInput = document.getElementById('product-quantity');

        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => {
                const current = parseInt(quantityInput.value);
                if (current > 1) {
                    quantityInput.value = current - 1;
                }
            });
        }

        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => {
                const current = parseInt(quantityInput.value);
                const max = parseInt(quantityInput.max);
                if (current < max) {
                    quantityInput.value = current + 1;
                }
            });
        }

        // Add to cart from detail
        const addToCartBtn = document.getElementById('add-to-cart-detail');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                const quantity = parseInt(quantityInput.value);
                this.addToCart(productId, quantity);
            });
        }

        // Buy now
        const buyNowBtn = document.getElementById('buy-now');
        if (buyNowBtn) {
            buyNowBtn.addEventListener('click', () => {
                const quantity = parseInt(quantityInput.value);
                this.addToCart(productId, quantity);
                this.showPage('cart-page');
                this.renderCartPage();
            });
        }
    }

    renderCartPage() {
        const itemsContainer = document.getElementById('cart-items');
        const summaryContainer = document.getElementById('cart-summary');

        if (this.state.cart.length === 0) {
            itemsContainer.innerHTML = `
                <div class="empty-cart" style="text-align: center; padding: 40px;">
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started!</p>
                    <button class="btn btn--primary" id="continue-shopping">
                        Continue Shopping
                    </button>
                </div>
            `;
            summaryContainer.innerHTML = '';
            
            // Add event listener for continue shopping
            document.getElementById('continue-shopping').addEventListener('click', () => {
                this.showPage('products-page');
                this.renderProductsPage();
            });
            return;
        }

        itemsContainer.innerHTML = this.state.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn" data-action="decrease" data-product-id="${item.id}">-</button>
                            <input type="number" value="${item.quantity}" min="1" class="quantity-input" 
                                   data-product-id="${item.id}">
                            <button class="quantity-btn" data-action="increase" data-product-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-product-id="${item.id}">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind cart item events
        this.bindCartEvents();

        const subtotal = this.getCartTotal();
        const shipping = subtotal > 100 ? 0 : 10;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;

        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal (${this.state.cart.length} items)</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn btn--primary btn--full-width btn--lg" id="proceed-checkout">
                Proceed to Checkout
            </button>
        `;

        // Add checkout button handler
        document.getElementById('proceed-checkout').addEventListener('click', () => {
            this.proceedToCheckout();
        });
    }

    bindCartEvents() {
        // Quantity controls
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                const action = e.target.dataset.action;
                const item = this.state.cart.find(item => item.id === productId);
                
                if (item) {
                    if (action === 'increase') {
                        this.updateCartQuantity(productId, item.quantity + 1);
                    } else if (action === 'decrease') {
                        this.updateCartQuantity(productId, item.quantity - 1);
                    }
                }
            });
        });

        // Quantity input changes
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                const quantity = parseInt(e.target.value);
                this.updateCartQuantity(productId, quantity);
            });
        });

        // Remove buttons
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.dataset.productId);
                this.removeFromCart(productId);
            });
        });
    }

    renderCheckoutPage() {
        const summaryContainer = document.getElementById('checkout-summary');
        const subtotal = this.getCartTotal();
        const shipping = subtotal > 100 ? 0 : 10;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;

        summaryContainer.innerHTML = `
            <h3>Order Summary</h3>
            <div class="order-items">
                ${this.state.cart.map(item => `
                    <div class="order-item" style="display: flex; align-items: center; margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--color-border);">
                        <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
                        <div style="flex: 1; margin-left: 12px;">
                            <div style="font-weight: 500; font-size: 14px;">${item.name}</div>
                            <div style="color: var(--color-text-secondary); font-size: 12px;">Qty: ${item.quantity}</div>
                        </div>
                        <div style="font-weight: 600;">$${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                `).join('')}
            </div>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
        `;

        // Pre-fill form if user is logged in
        if (this.state.currentUser) {
            document.getElementById('shipping-name').value = this.state.currentUser.name;
            document.getElementById('shipping-email').value = this.state.currentUser.email;
            document.getElementById('shipping-phone').value = this.state.currentUser.phone || '';
            
            if (this.state.currentUser.addresses && this.state.currentUser.addresses.length > 0) {
                const address = this.state.currentUser.addresses[0];
                document.getElementById('shipping-address').value = address.street;
                document.getElementById('shipping-city').value = address.city;
                document.getElementById('shipping-zip').value = address.zip;
            }
        }
    }

    renderProfilePage() {
        if (!this.state.currentUser) {
            this.showPage('home-page');
            this.showToast('Please login to access profile', 'error');
            return;
        }

        document.getElementById('profile-name').value = this.state.currentUser.name;
        document.getElementById('profile-email').value = this.state.currentUser.email;
        document.getElementById('profile-phone').value = this.state.currentUser.phone || '';

        const userOrders = this.data.orders.filter(order => order.user_id === this.state.currentUser.id);
        const ordersContainer = document.getElementById('user-orders');
        
        if (userOrders.length === 0) {
            ordersContainer.innerHTML = '<p>No orders found.</p>';
            return;
        }

        ordersContainer.innerHTML = userOrders.map(order => `
            <div class="order-item">
                <div class="order-header">
                    <div>
                        <strong>Order #${order.id}</strong>
                        <div style="font-size: 14px; color: var(--color-text-secondary);">
                            ${new Date(order.created_at).toLocaleDateString()}
                        </div>
                    </div>
                    <div>
                        <span class="order-status ${order.status}">${order.status}</span>
                        <div style="font-weight: 600; margin-top: 4px;">$${order.total.toFixed(2)}</div>
                    </div>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <span>${item.name} (x${item.quantity})</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    renderAdminDashboard() {
        if (!this.state.currentUser || this.state.currentUser.role !== 'admin') {
            this.showPage('home-page');
            this.showToast('Access denied', 'error');
            return;
        }

        document.getElementById('total-orders').textContent = this.data.orders.length;
        document.getElementById('total-revenue').textContent = '$' + this.data.orders.reduce((sum, order) => sum + order.total, 0).toFixed(2);
        document.getElementById('total-products').textContent = this.data.products.length;
        document.getElementById('total-users').textContent = this.data.users.filter(u => u.role === 'customer').length;

        this.renderSalesChart();
        this.renderAdminProducts();
        this.renderAdminOrders();
    }

    renderSalesChart() {
        const ctx = document.getElementById('sales-chart');
        if (ctx && Chart) {
            new Chart(ctx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Sales ($)',
                        data: [1200, 1900, 3000, 5000, 2300, 3200],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { beginAtZero: true }
                    }
                }
            });
        }
    }

    renderAdminProducts() {
        const container = document.getElementById('admin-products-table');
        container.innerHTML = `
            <div class="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Brand</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Rating</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.data.products.map(product => `
                            <tr>
                                <td>
                                    <div style="display: flex; align-items: center; gap: 12px;">
                                        <img src="${product.images[0]}" alt="${product.name}" 
                                             style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                                        <span>${product.name}</span>
                                    </div>
                                </td>
                                <td>${product.brand}</td>
                                <td>$${product.price}</td>
                                <td>${product.stock}</td>
                                <td>${product.rating}★</td>
                                <td>
                                    <div class="action-buttons">
                                        <button class="btn btn--sm btn--outline">Edit</button>
                                        <button class="btn btn--sm btn-danger">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    renderAdminOrders() {
        const container = document.getElementById('admin-orders-table');
        container.innerHTML = `
            <div class="data-table">
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${this.data.orders.map(order => {
                            const user = this.data.users.find(u => u.id === order.user_id);
                            return `
                                <tr>
                                    <td>#${order.id}</td>
                                    <td>${user ? user.name : 'Unknown'}</td>
                                    <td>$${order.total.toFixed(2)}</td>
                                    <td><span class="order-status ${order.status}">${order.status}</span></td>
                                    <td>${new Date(order.created_at).toLocaleDateString()}</td>
                                    <td>
                                        <div class="action-buttons">
                                            <button class="btn btn--sm btn--outline">View</button>
                                            <button class="btn btn--sm btn--secondary">Update</button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    // Event Handlers and Utility Methods
    bindEvents() {
        // Search functionality
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value;
                this.state.filters.searchQuery = query;
                const results = this.searchProducts(query);
                this.showPage('products-page');
                this.renderProductsPage(results);
            });
        }

        // Navigation
        document.querySelectorAll('[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.dataset.page;
                this.showPage(page + '-page');
                if (page === 'home') this.renderHomePage();
                else if (page === 'products') this.renderProductsPage();
            });
        });

        // Category navigation
        document.querySelectorAll('[data-category]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const categoryId = parseInt(e.target.dataset.category);
                this.filterByCategory(categoryId);
            });
        });

        // Cart button - FIX: Ensure cart button works
        const cartBtn = document.getElementById('cart-btn');
        if (cartBtn) {
            cartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPage('cart-page');
                this.renderCartPage();
            });
        }

        // Auth buttons - FIX: Ensure login button works
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (this.state.currentUser) {
                    const dropdown = document.getElementById('user-dropdown');
                    dropdown.classList.toggle('hidden');
                } else {
                    this.showModal('login-modal');
                }
            });
        }

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }

        // Profile link
        const profileLink = document.getElementById('profile-link');
        if (profileLink) {
            profileLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPage('profile-page');
                this.renderProfilePage();
            });
        }

        // Forms
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const password = document.getElementById('login-password').value;
                this.login(email, password);
            });
        }

        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const userData = {
                    name: document.getElementById('register-name').value,
                    email: document.getElementById('register-email').value,
                    phone: document.getElementById('register-phone').value,
                    password: document.getElementById('register-password').value
                };
                this.register(userData);
            });
        }

        const otpForm = document.getElementById('otp-form');
        if (otpForm) {
            otpForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const otp = document.getElementById('otp-input').value;
                this.verifyOTP(otp);
            });
        }

        const checkoutForm = document.getElementById('checkout-form');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processCheckout();
            });
        }

        // Modal controls
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.hideModal(e.target.closest('.modal').id);
            });
        });

        // Auth link switches
        const showRegisterLink = document.getElementById('show-register');
        if (showRegisterLink) {
            showRegisterLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.hideModal('login-modal');
                this.showModal('register-modal');
            });
        }

        const showLoginLink = document.getElementById('show-login');
        if (showLoginLink) {
            showLoginLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.hideModal('register-modal');
                this.showModal('login-modal');
            });
        }

        // Sort and filter controls
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.state.sortBy = e.target.value;
                this.renderProductsPage();
            });
        }

        const clearFilters = document.getElementById('clear-filters');
        if (clearFilters) {
            clearFilters.addEventListener('click', () => {
                this.clearFilters();
            });
        }

        // Price range filters
        const minPrice = document.getElementById('min-price');
        const maxPrice = document.getElementById('max-price');
        if (minPrice) minPrice.addEventListener('change', this.updatePriceFilter.bind(this));
        if (maxPrice) maxPrice.addEventListener('change', this.updatePriceFilter.bind(this));

        // Profile menu
        document.querySelectorAll('.profile-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.dataset.section;
                this.showProfileSection(section);
            });
        });

        // Admin menu
        document.querySelectorAll('.admin-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.dataset.section;
                this.showAdminSection(section);
            });
        });

        // Toast close
        const toastClose = document.querySelector('.toast-close');
        if (toastClose) {
            toastClose.addEventListener('click', () => {
                this.hideToast();
            });
        }

        // Shop now button
        const shopNowBtn = document.getElementById('shop-now-btn');
        if (shopNowBtn) {
            shopNowBtn.addEventListener('click', () => {
                this.showPage('products-page');
                this.renderProductsPage();
            });
        }
    }

    // UI Helper Methods
    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            this.state.currentPage = pageId;
        }
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('hidden');
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.className = `toast show ${type}`;
            
            setTimeout(() => {
                this.hideToast();
            }, 3000);
        }
    }

    hideToast() {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.classList.add('hidden');
            toast.classList.remove('show', 'success', 'error', 'warning');
        }
    }

    showProfileSection(section) {
        document.querySelectorAll('.profile-menu-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.profile-section').forEach(section => section.classList.remove('active'));
        
        const menuItem = document.querySelector(`[data-section="${section}"]`);
        const sectionElement = document.getElementById(`${section}-section`);
        
        if (menuItem) menuItem.classList.add('active');
        if (sectionElement) sectionElement.classList.add('active');
    }

    showAdminSection(section) {
        document.querySelectorAll('.admin-menu-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.admin-section').forEach(section => section.classList.remove('active'));
        
        const menuItem = document.querySelector(`.admin-menu-item[data-section="${section}"]`);
        const sectionElement = document.getElementById(`${section === 'orders' ? 'admin-orders' : section}-section`);
        
        if (menuItem) menuItem.classList.add('active');
        if (sectionElement) sectionElement.classList.add('active');
    }

    // Product detail methods
    showProductDetail(productId) {
        this.state.currentProduct = productId;
        this.showPage('product-detail-page');
        this.renderProductDetail(productId);
    }

    changeMainImage(imageUrl, thumbnail) {
        const mainImage = document.getElementById('main-image');
        if (mainImage) mainImage.src = imageUrl;
        
        document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
        if (thumbnail) thumbnail.classList.add('active');
    }

    // Filter methods - FIX: Properly handle brand filtering
    filterByCategory(categoryId) {
        this.state.filters.category = categoryId;
        this.showPage('products-page');
        this.renderProductsPage();
    }

    toggleBrandFilter(brand, isChecked) {
        this.state.filters.brand = isChecked ? brand : null;
        this.renderProductsPage();
    }

    updatePriceFilter() {
        const minPrice = document.getElementById('min-price');
        const maxPrice = document.getElementById('max-price');
        const min = minPrice ? (parseFloat(minPrice.value) || 0) : 0;
        const max = maxPrice ? (parseFloat(maxPrice.value) || Infinity) : Infinity;
        this.state.filters.priceRange = [min, max];
        this.renderProductsPage();
    }

    // FIX: Clear all filters properly
    clearFilters() {
        this.state.filters = { 
            category: null, 
            brand: null, 
            priceRange: null, 
            rating: null, 
            searchQuery: '' 
        };
        
        const minPrice = document.getElementById('min-price');
        const maxPrice = document.getElementById('max-price');
        const searchInput = document.getElementById('search-input');
        
        if (minPrice) minPrice.value = '';
        if (maxPrice) maxPrice.value = '';
        if (searchInput) searchInput.value = '';
        
        // Clear brand filter checkboxes
        document.querySelectorAll('#brand-filters input[type="checkbox"]').forEach(input => {
            input.checked = false;
        });
        
        this.renderProductsPage();
    }

    // Checkout methods
    proceedToCheckout() {
        if (!this.state.currentUser) {
            this.showToast('Please login to proceed to checkout', 'error');
            this.showModal('login-modal');
            return;
        }
        
        this.showPage('checkout-page');
        this.renderCheckoutPage();
    }

    processCheckout() {
        const orderData = {
            shipping: {
                name: document.getElementById('shipping-name').value,
                email: document.getElementById('shipping-email').value,
                phone: document.getElementById('shipping-phone').value,
                address: document.getElementById('shipping-address').value,
                city: document.getElementById('shipping-city').value,
                zip: document.getElementById('shipping-zip').value
            },
            payment: {
                method: document.querySelector('input[name="payment"]:checked').value,
                gateway: document.querySelector('input[name="payment"]:checked').value,
                transaction_id: 'TXN' + Date.now()
            }
        };

        this.createOrder(orderData);
    }
}

// Initialize the application
const app = new ECommerceApp();

// Additional event listeners for dynamic content
document.addEventListener('click', (e) => {
    // Close dropdowns when clicking outside
    if (!e.target.closest('.user-menu')) {
        const dropdown = document.getElementById('user-dropdown');
        if (dropdown) dropdown.classList.add('hidden');
    }
});

// Console log for demo purposes
console.log('ShopHub E-commerce Application Loaded');
console.log('Demo Credentials:');
console.log('Customer: customer@demo.com / customer123');
console.log('Admin: admin@demo.com / admin123');
console.log('OTP for registration: 123456');