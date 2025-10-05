// JavaScript para la página del catálogo
class CatalogManager {
    constructor() {
        this.currentView = 'grid';
        this.isLoading = false;
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadInitialData();
        this.updateCategoryCounts();
        this.updateBrandFilters();
    }
    
    setupEventListeners() {
        // Filtros de categoría
        document.querySelectorAll('input[name="category"]').forEach(input => {
            input.addEventListener('change', () => {
                productManager.setFilter('category', input.value);
                this.updateProducts();
                this.updateBreadcrumb(input.value);
            });
        });
        
        // Filtros de precio
        const priceMin = document.getElementById('price-min');
        const priceMax = document.getElementById('price-max');
        
        if (priceMin && priceMax) {
            [priceMin, priceMax].forEach(slider => {
                slider.addEventListener('input', this.debounce(() => {
                    this.updatePriceDisplay();
                    this.updatePriceFilter();
                }, 300));
            });
        }
        
        // Filtros de rating
        document.querySelectorAll('input[name="rating"]').forEach(input => {
            input.addEventListener('change', () => {
                productManager.setFilter('rating', parseFloat(input.value));
                this.updateProducts();
            });
        });
        
        // Filtros de características
        document.querySelectorAll('input[name="features"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.updateFeatureFilters();
            });
        });
        
        // Ordenamiento
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                productManager.setSortBy(sortSelect.value);
                this.updateProducts();
            });
        }
        
        // Vista (grid/list)
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.changeView(btn.dataset.view);
            });
        });
        
        // Búsqueda
        const mainSearch = document.getElementById('main-search');
        if (mainSearch) {
            mainSearch.addEventListener('input', this.debounce(() => {
                productManager.setFilter('search', mainSearch.value);
                this.updateProducts();
            }, 500));
        }
        
        // Limpiar filtros
        const clearFilters = document.querySelector('.clear-filters');
        if (clearFilters) {
            clearFilters.addEventListener('click', () => {
                this.clearAllFilters();
            });
        }
        
        // Filtros móviles
        const mobileFiltersToggle = document.querySelector('.mobile-filters-toggle');
        const sidebar = document.querySelector('.catalog-sidebar');
        
        if (mobileFiltersToggle && sidebar) {
            mobileFiltersToggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
                document.getElementById('overlay').classList.toggle('active');
            });
        }
        
        // Cerrar filtros móviles
        document.getElementById('overlay').addEventListener('click', () => {
            sidebar.classList.remove('open');
            document.getElementById('overlay').classList.remove('active');
        });
    }
    
    loadInitialData() {
        this.showLoading();
        
        // Simular carga asíncrona
        setTimeout(() => {
            this.updateProducts();
            this.hideLoading();
        }, 500);
    }
    
    updateProducts() {
        this.showLoading();
        
        setTimeout(() => {
            const { products, totalProducts, totalPages, currentPage } = productManager.getPaginatedProducts();
            
            this.renderProducts(products);
            this.updateResultsCount(products.length, totalProducts);
            this.renderPagination(totalPages, currentPage);
            this.updateCategoryCounts();
            
            this.hideLoading();
        }, 300);
    }
    
    renderProducts(products) {
        const container = document.getElementById('products-grid');
        if (!container) return;
        
        if (products.length === 0) {
            container.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-search"></i>
                    <h3>No se encontraron productos</h3>
                    <p>Intenta ajustar los filtros o realizar una nueva búsqueda</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = products.map(product => this.createProductHTML(product)).join('');
        
        // Aplicar vista actual
        container.className = `products-grid ${this.currentView === 'list' ? 'list-view' : ''}`;
    }
    
    createProductHTML(product) {
        if (this.currentView === 'list') {
            return this.createListProductHTML(product);
        }
        return createProductCard(product);
    }
    
    createListProductHTML(product) {
        const stars = '★'.repeat(Math.floor(product.rating)) + 
                     '☆'.repeat(5 - Math.floor(product.rating));
        const badge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
        const oldPrice = product.oldPrice ? `<span class="price-old">$${product.oldPrice}</span>` : '';
        const discount = product.oldPrice ? 
            Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
        const discountBadge = discount > 0 ? `<div class="discount-badge">-${discount}%</div>` : '';
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <i class="fas fa-mobile-alt"></i>
                    ${badge}
                    ${discountBadge}
                </div>
                <div class="product-info">
                    <div class="product-details">
                        <div class="product-brand">${product.brand}</div>
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-rating">
                            <span class="stars">${stars}</span>
                            <span class="rating-count">(${product.reviews})</span>
                        </div>
                        <p class="product-description">${product.description}</p>
                        <div class="product-features">
                            ${product.features.slice(0, 3).map(feature => 
                                `<span class="feature-tag">${feature}</span>`
                            ).join('')}
                        </div>
                    </div>
                    <div class="product-actions-list">
                        <div class="product-price">
                            $${product.price.toFixed(2)}
                            ${oldPrice}
                        </div>
                        <div class="list-actions">
                            <button class="wishlist-btn" data-product-id="${product.id}" title="Agregar a favoritos">
                                <i class="fas fa-heart"></i>
                            </button>
                            <button class="quick-view" data-product-id="${product.id}" title="Vista rápida">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="add-to-cart" data-product-id="${product.id}">
                                <i class="fas fa-shopping-cart"></i> Agregar al Carrito
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    updateResultsCount(showing, total) {
        const showingCount = document.getElementById('showing-count');
        const totalCount = document.getElementById('total-count');
        
        if (showingCount) showingCount.textContent = showing;
        if (totalCount) totalCount.textContent = total;
    }
    
    renderPagination(totalPages, currentPage) {
        const container = document.getElementById('pagination');
        if (!container || totalPages <= 1) {
            container.innerHTML = '';
            return;
        }
        
        let paginationHTML = '';
        
        // Botón anterior
        paginationHTML += `
            <button ${currentPage === 1 ? 'disabled' : ''} onclick="catalogManager.goToPage(${currentPage - 1})">
                <i class="fas fa-chevron-left"></i>
            </button>
        `;
        
        // Números de página
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        
        if (startPage > 1) {
            paginationHTML += `<button onclick="catalogManager.goToPage(1)">1</button>`;
            if (startPage > 2) {
                paginationHTML += `<span class="ellipsis">...</span>`;
            }
        }
        
        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <button class="${i === currentPage ? 'active' : ''}" onclick="catalogManager.goToPage(${i})">
                    ${i}
                </button>
            `;
        }
        
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                paginationHTML += `<span class="ellipsis">...</span>`;
            }
            paginationHTML += `<button onclick="catalogManager.goToPage(${totalPages})">${totalPages}</button>`;
        }
        
        // Botón siguiente
        paginationHTML += `
            <button ${currentPage === totalPages ? 'disabled' : ''} onclick="catalogManager.goToPage(${currentPage + 1})">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;
        
        container.innerHTML = paginationHTML;
    }
    
    goToPage(page) {
        productManager.setPage(page);
        this.updateProducts();
        this.scrollToTop();
    }
    
    changeView(view) {
        this.currentView = view;
        
        // Actualizar botones
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        // Actualizar vista
        const container = document.getElementById('products-grid');
        if (container) {
            container.className = `products-grid ${view === 'list' ? 'list-view' : ''}`;
            
            // Re-renderizar productos con la nueva vista
            const { products } = productManager.getPaginatedProducts();
            this.renderProducts(products);
        }
    }
    
    updatePriceDisplay() {
        const priceMin = document.getElementById('price-min');
        const priceMax = document.getElementById('price-max');
        const minDisplay = document.getElementById('min-price');
        const maxDisplay = document.getElementById('max-price');
        
        if (priceMin && priceMax && minDisplay && maxDisplay) {
            minDisplay.textContent = priceMin.value;
            maxDisplay.textContent = priceMax.value;
        }
    }
    
    updatePriceFilter() {
        const priceMin = document.getElementById('price-min');
        const priceMax = document.getElementById('price-max');
        
        if (priceMin && priceMax) {
            productManager.setFilter('priceRange', {
                min: parseInt(priceMin.value),
                max: parseInt(priceMax.value)
            });
            this.updateProducts();
        }
    }
    
    updateFeatureFilters() {
        const checkedFeatures = Array.from(document.querySelectorAll('input[name="features"]:checked'))
            .map(input => input.value);
        
        // Aquí podrías implementar filtros por características específicas
        console.log('Selected features:', checkedFeatures);
    }
    
    updateCategoryCounts() {
        const categories = ['all', 'electronics', 'fashion', 'home', 'sports', 'books'];
        
        categories.forEach(category => {
            const count = category === 'all' 
                ? productManager.products.length 
                : productManager.products.filter(p => p.category === category).length;
            
            const countEl = document.getElementById(`count-${category}`);
            if (countEl) {
                countEl.textContent = count;
            }
        });
    }
    
    updateBrandFilters() {
        const brands = [...new Set(productManager.products.map(p => p.brand))];
        const container = document.getElementById('brand-filters');
        
        if (container) {
            container.innerHTML = brands.map(brand => `
                <label class="filter-option">
                    <input type="checkbox" name="brand" value="${brand}">
                    <span>${brand}</span>
                </label>
            `).join('');
            
            // Agregar event listeners
            container.querySelectorAll('input[name="brand"]').forEach(checkbox => {
                checkbox.addEventListener('change', () => {
                    this.updateBrandFilter();
                });
            });
        }
    }
    
    updateBrandFilter() {
        const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked'))
            .map(input => input.value);
        
        // Implementar filtro por marca
        console.log('Selected brands:', selectedBrands);
    }
    
    updateBreadcrumb(category) {
        const breadcrumb = document.getElementById('current-category');
        if (breadcrumb) {
            const categoryNames = {
                'all': 'Productos',
                'electronics': 'Electrónicos',
                'fashion': 'Moda',
                'home': 'Hogar',
                'sports': 'Deportes',
                'books': 'Libros'
            };
            breadcrumb.textContent = categoryNames[category] || 'Productos';
        }
    }
    
    clearAllFilters() {
        // Limpiar filtros de categoría
        document.querySelector('input[name="category"][value="all"]').checked = true;
        
        // Limpiar filtros de precio
        const priceMin = document.getElementById('price-min');
        const priceMax = document.getElementById('price-max');
        if (priceMin && priceMax) {
            priceMin.value = 0;
            priceMax.value = 2000;
            this.updatePriceDisplay();
        }
        
        // Limpiar filtros de rating
        document.querySelector('input[name="rating"][value="0"]').checked = true;
        
        // Limpiar checkboxes
        document.querySelectorAll('input[name="features"], input[name="brand"]').forEach(input => {
            input.checked = false;
        });
        
        // Limpiar búsqueda
        const searchInput = document.getElementById('main-search');
        if (searchInput) {
            searchInput.value = '';
        }
        
        // Resetear filtros del product manager
        productManager.filters = {
            category: 'all',
            priceRange: { min: 0, max: 2000 },
            rating: 0,
            search: ''
        };
        
        this.updateProducts();
        this.updateBreadcrumb('all');
    }
    
    showLoading() {
        this.isLoading = true;
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.add('active');
        }
    }
    
    hideLoading() {
        this.isLoading = false;
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.remove('active');
        }
    }
    
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Función debounce para optimizar performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Funciones específicas para el catálogo
function initCatalog() {
    // Cargar productos destacados en la página principal
    if (document.getElementById('featured-products')) {
        const featuredProducts = productManager.getFeaturedProducts(6);
        const container = document.getElementById('featured-products');
        container.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Solo inicializar el catálogo si estamos en la página del catálogo
    if (document.querySelector('.catalog-page')) {
        window.catalogManager = new CatalogManager();
    } else {
        // Inicializar funciones básicas para otras páginas
        initCatalog();
    }
    
    // Manejar enlaces de categoría en el menú
    document.querySelectorAll('[data-category]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            
            // Si estamos en la página del catálogo, aplicar filtro
            if (window.catalogManager) {
                const categoryInput = document.querySelector(`input[name="category"][value="${category}"]`);
                if (categoryInput) {
                    categoryInput.checked = true;
                    productManager.setFilter('category', category);
                    catalogManager.updateProducts();
                    catalogManager.updateBreadcrumb(category);
                }
            } else {
                // Si no, navegar a la página del catálogo con el filtro
                window.location.href = `pages/catalog.html?category=${category}`;
            }
        });
    });
});

// Manejar parámetros URL al cargar la página
function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    if (category && window.catalogManager) {
        const categoryInput = document.querySelector(`input[name="category"][value="${category}"]`);
        if (categoryInput) {
            categoryInput.checked = true;
            productManager.setFilter('category', category);
            catalogManager.updateProducts();
            catalogManager.updateBreadcrumb(category);
        }
    }
    
    if (search) {
        const searchInput = document.getElementById('main-search');
        if (searchInput) {
            searchInput.value = search;
            productManager.setFilter('search', search);
            if (window.catalogManager) {
                catalogManager.updateProducts();
            }
        }
    }
}

// Ejecutar al cargar la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleURLParameters);
} else {
    handleURLParameters();
}