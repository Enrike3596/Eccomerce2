// JavaScript Principal para EliteShop
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades
    initMobileMenu();
    initHeroSlider();
    initSearchFunctionality();
    initCountdown();
    initNewsletterForm();
    initScrollAnimations();
    initProductCards();
    initCartFunctionality();
    initHeaderScroll();
});

// Menú móvil
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navigation = document.querySelector('.navigation');
    const headerActions = document.querySelector('.header-actions');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navigation.classList.toggle('open');
            headerActions.classList.toggle('open');
            this.classList.toggle('active');
            
            // Animar las líneas del menú hamburguesa
            const spans = this.querySelectorAll('span');
            if (this.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            }
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
            headerActions.classList.remove('open');
            mobileToggle.classList.remove('active');
        });
    });
}

// Slider del hero
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto-play
    setInterval(nextSlide, 5000);
}

// Funcionalidad de búsqueda
function initSearchFunctionality() {
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box button');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Búsqueda en tiempo real (opcional)
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 2) {
                // Aquí puedes implementar búsqueda en tiempo real
                console.log('Searching for:', query);
            }
        });
    }
    
    function performSearch() {
        const query = searchInput.value.trim();
        if (query) {
            console.log('Performing search for:', query);
            // Aquí implementarías la lógica de búsqueda real
            showSearchResults(query);
        }
    }
    
    function showSearchResults(query) {
        // Placeholder para mostrar resultados de búsqueda
        alert(`Buscando productos para: "${query}"`);
    }
}

// Contador regresivo
function initCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (hoursEl && minutesEl && secondsEl) {
        function updateCountdown() {
            // Establecer fecha objetivo (24 horas desde ahora)
            const now = new Date().getTime();
            const targetDate = now + (24 * 60 * 60 * 1000); // 24 horas
            
            const distance = targetDate - new Date().getTime();
            
            if (distance > 0) {
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                hoursEl.textContent = hours.toString().padStart(2, '0');
                minutesEl.textContent = minutes.toString().padStart(2, '0');
                secondsEl.textContent = seconds.toString().padStart(2, '0');
            }
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
}

// Formulario de newsletter
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type=\"email\"]').value;
            
            if (validateEmail(email)) {
                // Simular suscripción exitosa
                showNotification('¡Gracias por suscribirte! Recibirás nuestras mejores ofertas.', 'success');
                this.reset();
            } else {
                showNotification('Por favor, ingresa un email válido.', 'error');
            }
        });
    }
}

// Validar email
function validateEmail(email) {
    const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return re.test(email);
}

// Mostrar notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Animaciones de scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
            }
        });
    }, observerOptions);
    
    // Observar elementos que queremos animar
    const animateElements = document.querySelectorAll('.feature-item, .category-item, .product-card, .offer-banner');
    animateElements.forEach(el => observer.observe(el));
}

// Tarjetas de productos interactivas
function initProductCards() {
    loadFeaturedProducts();
    
    // Efectos hover mejorados
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Cargar productos destacados
function loadFeaturedProducts() {
    const productsContainer = document.getElementById('featured-products');
    if (!productsContainer) return;
    
    // Productos de ejemplo
    const products = [
        {
            id: 1,
            name: 'Smartphone Premium Pro',
            price: 699.99,
            oldPrice: 899.99,
            rating: 4.8,
            reviews: 324,
            badge: 'Oferta',
            image: 'smartphone.jpg'
        },
        {
            id: 2,
            name: 'Laptop Gaming Elite',
            price: 1299.99,
            oldPrice: null,
            rating: 4.9,
            reviews: 156,
            badge: 'Nuevo',
            image: 'laptop.jpg'
        },
        {
            id: 3,
            name: 'Auriculares Inalámbricos',
            price: 159.99,
            oldPrice: 199.99,
            rating: 4.7,
            reviews: 892,
            badge: null,
            image: 'headphones.jpg'
        },
        {
            id: 4,
            name: 'Smartwatch Deportivo',
            price: 249.99,
            oldPrice: null,
            rating: 4.6,
            reviews: 445,
            badge: 'Popular',
            image: 'smartwatch.jpg'
        },
        {
            id: 5,
            name: 'Cámara Digital 4K',
            price: 899.99,
            oldPrice: 1099.99,
            rating: 4.9,
            reviews: 78,
            badge: 'Oferta',
            image: 'camera.jpg'
        },
        {
            id: 6,
            name: 'Tablet Pro 12\"',
            price: 549.99,
            oldPrice: null,
            rating: 4.5,
            reviews: 234,
            badge: null,
            image: 'tablet.jpg'
        }
    ];
    
    productsContainer.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Agregar event listeners a los botones de agregar al carrito
    const addToCartButtons = productsContainer.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.dataset.productId);
            const product = products.find(p => p.id === productId);
            if (product) {
                addToCart(product);
            }
        });
    });
}

// Crear tarjeta de producto
function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 ? '☆' : '');
    const badge = product.badge ? `<div class=\"product-badge\">${product.badge}</div>` : '';
    const oldPrice = product.oldPrice ? `<span class=\"price-old\">$${product.oldPrice}</span>` : '';
    
    return `
        <div class=\"product-card\">
            <div class=\"product-image\">
                <i class=\"fas fa-mobile-alt\"></i>
                ${badge}
                <div class=\"product-actions\">
                    <button title=\"Agregar a favoritos\"><i class=\"fas fa-heart\"></i></button>
                    <button title=\"Vista rápida\"><i class=\"fas fa-eye\"></i></button>
                    <button title=\"Comparar\"><i class=\"fas fa-exchange-alt\"></i></button>
                </div>
            </div>
            <div class=\"product-info\">
                <h3 class=\"product-title\">${product.name}</h3>
                <div class=\"product-rating\">
                    <span class=\"stars\">${stars}</span>
                    <span class=\"rating-count\">(${product.reviews})</span>
                </div>
                <div class=\"product-price\">
                    $${product.price}
                    ${oldPrice}
                </div>
                <button class=\"add-to-cart\" data-product-id=\"${product.id}\">
                    <i class=\"fas fa-shopping-cart\"></i> Agregar al Carrito
                </button>
            </div>
        </div>
    `;
}

// Funcionalidad del carrito
function initCartFunctionality() {
    const cartIcon = document.querySelector('.cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.querySelector('.close-cart');
    const overlay = document.getElementById('overlay');
    
    if (cartIcon && cartSidebar) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            openCart();
        });
        
        closeCartBtn.addEventListener('click', closeCart);
        overlay.addEventListener('click', closeCart);
    }
}

// Abrir carrito
function openCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Cerrar carrito
function closeCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Agregar producto al carrito
function addToCart(product) {
    // Obtener carrito actual del localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Verificar si el producto ya está en el carrito
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Guardar en localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Actualizar UI
    updateCartUI();
    showNotification(`${product.name} agregado al carrito`, 'success');
    
    // Abrir carrito automáticamente
    setTimeout(openCart, 500);
}

// Actualizar UI del carrito
function updateCartUI() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Actualizar contador
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    // Actualizar items del carrito
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style=\"text-align: center; padding: 40px; color: #666;\">Tu carrito está vacío</p>';
        } else {
            cartItems.innerHTML = cart.map(item => createCartItem(item)).join('');
        }
    }
    
    // Actualizar total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) cartTotal.textContent = total.toFixed(2);
}

// Crear item del carrito
function createCartItem(item) {
    return `
        <div class=\"cart-item\">
            <div class=\"cart-item-image\">
                <i class=\"fas fa-mobile-alt\"></i>
            </div>
            <div class=\"cart-item-info\">
                <div class=\"cart-item-title\">${item.name}</div>
                <div class=\"cart-item-price\">$${item.price} x ${item.quantity}</div>
            </div>
            <button class=\"remove-item\" data-product-id=\"${item.id}\" title=\"Eliminar\">
                <i class=\"fas fa-trash\"></i>
            </button>
        </div>
    `;
}

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
            if (scrollTop > lastScrollTop) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        } else {
            header.classList.remove('scrolled');
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Cargar carrito al iniciar
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
});

// Agregar estilos dinámicos para las animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .header.scrolled {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translateY(8px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translateY(-8px);
    }
`;
document.head.appendChild(style);