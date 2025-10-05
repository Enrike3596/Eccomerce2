// Sistema de productos y catálogo
class ProductManager {
    constructor() {
        this.products = this.getProducts();
        this.categories = this.getCategories();
        this.filters = {
            category: 'all',
            priceRange: { min: 0, max: 2000 },
            rating: 0,
            search: ''
        };
        this.sortBy = 'featured';
        this.currentPage = 1;
        this.productsPerPage = 12;
    }
    
    getProducts() {
        // Base de datos de productos simulada
        return [
            {
                id: 1,
                name: 'Smartphone Premium Pro',
                description: 'El último smartphone con tecnología de punta, cámara de 108MP y 5G.',
                price: 699.99,
                oldPrice: 899.99,
                category: 'electronics',
                subcategory: 'smartphones',
                brand: 'TechPro',
                rating: 4.8,
                reviews: 324,
                stock: 15,
                images: ['smartphone1.jpg', 'smartphone2.jpg', 'smartphone3.jpg'],
                features: ['5G', '108MP Camera', '6.7" Display', '128GB Storage'],
                colors: ['Black', 'Silver', 'Gold'],
                sizes: [],
                badge: 'Oferta',
                featured: true,
                new: false,
                bestseller: true
            },
            {
                id: 2,
                name: 'Laptop Gaming Elite',
                description: 'Laptop de alto rendimiento para gaming con RTX 4070 y procesador i7.',
                price: 1299.99,
                oldPrice: null,
                category: 'electronics',
                subcategory: 'laptops',
                brand: 'GameTech',
                rating: 4.9,
                reviews: 156,
                stock: 8,
                images: ['laptop1.jpg', 'laptop2.jpg'],
                features: ['RTX 4070', 'Intel i7', '16GB RAM', '512GB SSD'],
                colors: ['Black'],
                sizes: [],
                badge: 'Nuevo',
                featured: true,
                new: true,
                bestseller: false
            },
            {
                id: 3,
                name: 'Auriculares Inalámbricos Premium',
                description: 'Auriculares con cancelación de ruido activa y 30 horas de batería.',
                price: 159.99,
                oldPrice: 199.99,
                category: 'electronics',
                subcategory: 'audio',
                brand: 'SoundWave',
                rating: 4.7,
                reviews: 892,
                stock: 25,
                images: ['headphones1.jpg', 'headphones2.jpg'],
                features: ['Noise Cancelling', '30h Battery', 'Wireless', 'Fast Charge'],
                colors: ['Black', 'White', 'Blue'],
                sizes: [],
                badge: null,
                featured: true,
                new: false,
                bestseller: true
            },
            {
                id: 4,
                name: 'Smartwatch Deportivo',
                description: 'Reloj inteligente con GPS, monitor cardíaco y resistencia al agua.',
                price: 249.99,
                oldPrice: null,
                category: 'electronics',
                subcategory: 'wearables',
                brand: 'FitTech',
                rating: 4.6,
                reviews: 445,
                stock: 12,
                images: ['smartwatch1.jpg'],
                features: ['GPS', 'Heart Monitor', 'Waterproof', '7-day Battery'],
                colors: ['Black', 'Silver', 'Rose Gold'],
                sizes: ['42mm', '46mm'],
                badge: 'Popular',
                featured: true,
                new: false,
                bestseller: false
            },
            {
                id: 5,
                name: 'Cámara Digital 4K Professional',
                description: 'Cámara mirrorless 4K para fotografía profesional con lentes intercambiables.',
                price: 899.99,
                oldPrice: 1099.99,
                category: 'electronics',
                subcategory: 'cameras',
                brand: 'PhotoPro',
                rating: 4.9,
                reviews: 78,
                stock: 5,
                images: ['camera1.jpg', 'camera2.jpg'],
                features: ['4K Video', 'Mirrorless', 'Image Stabilization', 'WiFi'],
                colors: ['Black', 'Silver'],
                sizes: [],
                badge: 'Oferta',
                featured: true,
                new: false,
                bestseller: false
            },
            {
                id: 6,
                name: 'Tablet Pro 12" WiFi + Cellular',
                description: 'Tablet profesional con pantalla de 12 pulgadas y soporte para stylus.',
                price: 549.99,
                oldPrice: null,
                category: 'electronics',
                subcategory: 'tablets',
                brand: 'TabletCorp',
                rating: 4.5,
                reviews: 234,
                stock: 18,
                images: ['tablet1.jpg'],
                features: ['12" Display', 'Stylus Support', 'WiFi + Cellular', '256GB'],
                colors: ['Space Gray', 'Silver'],
                sizes: [],
                badge: null,
                featured: true,
                new: false,
                bestseller: false
            },
            // Productos de moda
            {
                id: 7,
                name: 'Zapatillas Deportivas Premium',
                description: 'Zapatillas de running con tecnología de amortiguación avanzada.',
                price: 129.99,
                oldPrice: 159.99,
                category: 'fashion',
                subcategory: 'shoes',
                brand: 'SportMax',
                rating: 4.4,
                reviews: 567,
                stock: 30,
                images: ['shoes1.jpg'],
                features: ['Breathable', 'Lightweight', 'Cushioning', 'Durable'],
                colors: ['Black', 'White', 'Blue', 'Red'],
                sizes: ['39', '40', '41', '42', '43', '44', '45'],
                badge: null,
                featured: false,
                new: false,
                bestseller: true
            },
            {
                id: 8,
                name: 'Chaqueta Casual Elegante',
                description: 'Chaqueta versátil perfecta para ocasiones casuales y formales.',
                price: 89.99,
                oldPrice: null,
                category: 'fashion',
                subcategory: 'clothing',
                brand: 'StyleCo',
                rating: 4.3,
                reviews: 123,
                stock: 20,
                images: ['jacket1.jpg'],
                features: ['Water Resistant', 'Breathable', 'Multiple Pockets', 'Machine Washable'],
                colors: ['Navy', 'Black', 'Gray'],
                sizes: ['S', 'M', 'L', 'XL', 'XXL'],
                badge: 'Nuevo',
                featured: false,
                new: true,
                bestseller: false
            }
        ];
    }
    
    getCategories() {
        return [
            { id: 'electronics', name: 'Electrónicos', icon: 'fas fa-laptop' },
            { id: 'fashion', name: 'Moda', icon: 'fas fa-tshirt' },
            { id: 'home', name: 'Hogar', icon: 'fas fa-home' },
            { id: 'sports', name: 'Deportes', icon: 'fas fa-dumbbell' },
            { id: 'books', name: 'Libros', icon: 'fas fa-book' },
            { id: 'gaming', name: 'Gaming', icon: 'fas fa-gamepad' }
        ];
    }
    
    getProductById(id) {
        return this.products.find(product => product.id === parseInt(id));
    }
    
    getFilteredProducts() {
        let filtered = [...this.products];
        
        // Filtrar por categoría
        if (this.filters.category !== 'all') {
            filtered = filtered.filter(product => product.category === this.filters.category);
        }
        
        // Filtrar por búsqueda
        if (this.filters.search) {
            const searchTerm = this.filters.search.toLowerCase();
            filtered = filtered.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm) ||
                product.brand.toLowerCase().includes(searchTerm)
            );
        }
        
        // Filtrar por precio
        filtered = filtered.filter(product => 
            product.price >= this.filters.priceRange.min && 
            product.price <= this.filters.priceRange.max
        );
        
        // Filtrar por rating
        if (this.filters.rating > 0) {
            filtered = filtered.filter(product => product.rating >= this.filters.rating);
        }
        
        // Ordenar
        filtered = this.sortProducts(filtered);
        
        return filtered;
    }
    
    sortProducts(products) {
        switch (this.sortBy) {
            case 'price-low':
                return products.sort((a, b) => a.price - b.price);
            case 'price-high':
                return products.sort((a, b) => b.price - a.price);
            case 'rating':
                return products.sort((a, b) => b.rating - a.rating);
            case 'newest':
                return products.sort((a, b) => b.new - a.new);
            case 'name':
                return products.sort((a, b) => a.name.localeCompare(b.name));
            default:
                return products.sort((a, b) => b.featured - a.featured);
        }
    }
    
    getPaginatedProducts() {
        const filtered = this.getFilteredProducts();
        const startIndex = (this.currentPage - 1) * this.productsPerPage;
        const endIndex = startIndex + this.productsPerPage;
        
        return {
            products: filtered.slice(startIndex, endIndex),
            totalProducts: filtered.length,
            totalPages: Math.ceil(filtered.length / this.productsPerPage),
            currentPage: this.currentPage
        };
    }
    
    setFilter(filterType, value) {
        if (filterType === 'priceRange') {
            this.filters.priceRange = value;
        } else {
            this.filters[filterType] = value;
        }
        this.currentPage = 1; // Reset to first page when filtering
    }
    
    setSortBy(sortBy) {
        this.sortBy = sortBy;
        this.currentPage = 1;
    }
    
    setPage(page) {
        this.currentPage = page;
    }
    
    getFeaturedProducts(limit = 6) {
        return this.products
            .filter(product => product.featured)
            .slice(0, limit);
    }
    
    getBestsellerProducts(limit = 6) {
        return this.products
            .filter(product => product.bestseller)
            .slice(0, limit);
    }
    
    getNewProducts(limit = 6) {
        return this.products
            .filter(product => product.new)
            .slice(0, limit);
    }
    
    getRelatedProducts(productId, limit = 4) {
        const product = this.getProductById(productId);
        if (!product) return [];
        
        return this.products
            .filter(p => p.id !== productId && p.category === product.category)
            .slice(0, limit);
    }
    
    searchProducts(query) {
        if (!query) return [];
        
        const searchTerm = query.toLowerCase();
        return this.products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
}

// Funciones para generar HTML de productos
function createProductCard(product, showQuickView = true) {
    const stars = '★'.repeat(Math.floor(product.rating)) + 
                 '☆'.repeat(5 - Math.floor(product.rating));
    const badge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    const oldPrice = product.oldPrice ? `<span class="price-old">$${product.oldPrice}</span>` : '';
    const discount = product.oldPrice ? 
        Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    const discountBadge = discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : '';
    
    const quickViewBtn = showQuickView ? 
        `<button class="quick-view" data-product-id="${product.id}" title="Vista rápida">
            <i class="fas fa-eye"></i>
        </button>` : '';
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <i class="fas fa-mobile-alt"></i>
                ${badge}
                ${discountBadge}
                <div class="product-actions">
                    <button class="wishlist-btn" data-product-id="${product.id}" title="Agregar a favoritos">
                        <i class="fas fa-heart"></i>
                    </button>
                    ${quickViewBtn}
                    <button class="compare-btn" data-product-id="${product.id}" title="Comparar">
                        <i class="fas fa-exchange-alt"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    $${product.price.toFixed(2)}
                    ${oldPrice}
                </div>
                <div class="product-features">
                    ${product.features.slice(0, 2).map(feature => 
                        `<span class="feature-tag">${feature}</span>`
                    ).join('')}
                </div>
                <button class="add-to-cart" data-product-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Agregar al Carrito
                </button>
            </div>
        </div>
    `;
}

function createProductGrid(products) {
    if (products.length === 0) {
        return `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>No se encontraron productos</h3>
                <p>Intenta ajustar los filtros o realizar una nueva búsqueda</p>
            </div>
        `;
    }
    
    return `
        <div class="products-grid">
            ${products.map(product => createProductCard(product)).join('')}
        </div>
    `;
}

// Inicializar sistema de productos
const productManager = new ProductManager();

// Event listeners para funcionalidades de productos
document.addEventListener('DOMContentLoaded', function() {
    // Botones de agregar al carrito
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart')) {
            const btn = e.target.closest('.add-to-cart');
            const productId = parseInt(btn.dataset.productId);
            const product = productManager.getProductById(productId);
            if (product) {
                cart.addItem(product);
            }
        }
        
        // Botones de wishlist
        if (e.target.closest('.wishlist-btn')) {
            const btn = e.target.closest('.wishlist-btn');
            const productId = parseInt(btn.dataset.productId);
            const product = productManager.getProductById(productId);
            if (product) {
                const isAdded = wishlist.toggle(product);
                btn.classList.toggle('active', isAdded);
            }
        }
        
        // Vista rápida
        if (e.target.closest('.quick-view')) {
            const btn = e.target.closest('.quick-view');
            const productId = parseInt(btn.dataset.productId);
            showQuickView(productId);
        }
    });
});

// Vista rápida de producto
function showQuickView(productId) {
    const product = productManager.getProductById(productId);
    if (!product) return;
    
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeQuickView()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeQuickView()">
                <i class="fas fa-times"></i>
            </button>
            <div class="quick-view-content">
                <div class="quick-view-image">
                    <i class="fas fa-mobile-alt"></i>
                </div>
                <div class="quick-view-info">
                    <div class="product-brand">${product.brand}</div>
                    <h2>${product.name}</h2>
                    <div class="product-rating">
                        <span class="stars">${'★'.repeat(Math.floor(product.rating))}</span>
                        <span class="rating-count">(${product.reviews} reseñas)</span>
                    </div>
                    <div class="product-price">
                        $${product.price.toFixed(2)}
                        ${product.oldPrice ? `<span class="price-old">$${product.oldPrice}</span>` : ''}
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-features">
                        <h4>Características:</h4>
                        <ul>
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="product-options">
                        ${product.colors.length > 0 ? `
                            <div class="color-options">
                                <h4>Color:</h4>
                                <div class="color-swatches">
                                    ${product.colors.map(color => 
                                        `<span class="color-swatch" data-color="${color}" title="${color}"></span>`
                                    ).join('')}
                                </div>
                            </div>
                        ` : ''}
                        ${product.sizes.length > 0 ? `
                            <div class="size-options">
                                <h4>Talla:</h4>
                                <div class="size-buttons">
                                    ${product.sizes.map(size => 
                                        `<button class="size-btn" data-size="${size}">${size}</button>`
                                    ).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                    <div class="quick-view-actions">
                        <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i> Agregar al Carrito
                        </button>
                        <button class="btn btn-outline wishlist-btn" data-product-id="${product.id}">
                            <i class="fas fa-heart"></i> Favoritos
                        </button>
                    </div>
                    <div class="stock-info">
                        <span class="stock-status ${product.stock > 10 ? 'in-stock' : 'low-stock'}">
                            ${product.stock > 10 ? '✓ En stock' : `⚠ Solo ${product.stock} disponibles`}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animar entrada
    setTimeout(() => modal.classList.add('active'), 10);
}

function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.style.overflow = '';
        }, 300);
    }
}

// Funciones de utilidad para productos
function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function calculateDiscount(originalPrice, salePrice) {
    return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

// Exportar para uso global
window.productManager = productManager;
window.createProductCard = createProductCard;
window.showQuickView = showQuickView;
window.closeQuickView = closeQuickView;