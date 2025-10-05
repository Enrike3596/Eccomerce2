// JavaScript para la página de producto individual
class ProductDetailManager {
    constructor() {
        this.currentProduct = null;
        this.selectedColor = 'black';
        this.selectedStorage = '128gb';
        this.quantity = 1;
        this.currentImageIndex = 0;
        this.productImages = [
            '../images/products/smartphone1.jpg',
            '../images/products/smartphone2.jpg',
            '../images/products/smartphone3.jpg',
            '../images/products/smartphone4.jpg'
        ];
        
        this.init();
    }
    
    init() {
        this.loadProductData();
        this.setupEventListeners();
        this.initImageGallery();
        this.initTabs();
        this.loadRelatedProducts();
        this.trackProductView();
    }
    
    loadProductData() {
        // En una aplicación real, esto vendría de una API
        this.currentProduct = {
            id: 1,
            name: 'Smartphone Premium Pro',
            brand: 'TechPro',
            price: 699.99,
            originalPrice: 899.99,
            description: 'El último smartphone con tecnología de punta que redefine la experiencia móvil.',
            rating: 4.8,
            reviews: 324,
            stock: 15,
            category: 'electronics',
            colors: ['black', 'silver', 'gold'],
            storage: {
                '128gb': 699.99,
                '256gb': 799.99,
                '512gb': 999.99
            },
            features: [
                'Cámara principal de 108MP con IA',
                'Conectividad 5G ultrarrápida',
                'Pantalla AMOLED de 6.7" 120Hz',
                'Almacenamiento de 128GB expandible',
                'Batería de 4500mAh con carga rápida',
                'Resistente al agua IP68'
            ]
        };
    }
    
    setupEventListeners() {
        // Thumbnails de imagen
        document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
            thumb.addEventListener('click', () => {
                this.changeImage(index);
            });
        });
        
        // Botón de zoom
        const zoomBtn = document.querySelector('.zoom-btn');
        if (zoomBtn) {
            zoomBtn.addEventListener('click', () => {
                this.openImageZoom();
            });
        }
        
        // Opciones de color
        document.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', () => {
                this.selectColor(option.dataset.color);
            });
        });
        
        // Opciones de almacenamiento
        document.querySelectorAll('.storage-option').forEach(option => {
            option.addEventListener('click', () => {
                this.selectStorage(option.dataset.storage, option.dataset.price);
            });
        });
        
        // Controles de cantidad
        const minusBtn = document.querySelector('.quantity-btn.minus');
        const plusBtn = document.querySelector('.quantity-btn.plus');
        const quantityInput = document.querySelector('.quantity-input');
        
        if (minusBtn) {
            minusBtn.addEventListener('click', () => {
                this.updateQuantity(-1);
            });
        }
        
        if (plusBtn) {
            plusBtn.addEventListener('click', () => {
                this.updateQuantity(1);
            });
        }
        
        if (quantityInput) {
            quantityInput.addEventListener('change', () => {
                this.setQuantity(parseInt(quantityInput.value));
            });
        }
        
        // Botón agregar al carrito
        const addToCartBtn = document.querySelector('.add-to-cart-main');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                this.addToCart();
            });
        }
        
        // Botón comprar ahora
        const buyNowBtn = document.querySelector('.buy-now');
        if (buyNowBtn) {
            buyNowBtn.addEventListener('click', () => {
                this.buyNow();
            });
        }
        
        // Botón wishlist
        const wishlistBtn = document.querySelector('.wishlist-toggle');
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', () => {
                this.toggleWishlist();
            });
        }
        
        // Botón compartir
        const shareBtn = document.querySelector('.share-product');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                this.openShareModal();
            });
        }
        
        // Reviews útiles
        document.querySelectorAll('.helpful-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.markReviewHelpful(btn);
            });
        });
        
        // Escribir reseña
        const writeReviewBtn = document.querySelector('.write-review');
        if (writeReviewBtn) {
            writeReviewBtn.addEventListener('click', () => {
                this.openReviewForm();
            });
        }
    }
    
    initImageGallery() {
        // Configurar imagen principal
        this.updateMainImage(0);
        
        // Precargar imágenes
        this.productImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }
    
    changeImage(index) {
        this.currentImageIndex = index;
        this.updateMainImage(index);
        
        // Actualizar thumbnails activos
        document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
    }
    
    updateMainImage(index) {
        const mainImage = document.getElementById('main-product-image');
        if (mainImage && this.productImages[index]) {
            mainImage.src = this.productImages[index];
            
            // Efecto de fade
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 150);
        }
    }
    
    openImageZoom() {
        const modal = document.getElementById('image-zoom-modal');
        const zoomImage = document.getElementById('zoom-image');
        
        if (modal && zoomImage) {
            zoomImage.src = this.productImages[this.currentImageIndex];
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    selectColor(color) {
        this.selectedColor = color;
        
        // Actualizar UI
        document.querySelectorAll('.color-option').forEach(option => {
            option.classList.toggle('active', option.dataset.color === color);
        });
        
        // Actualizar texto de color seleccionado
        const selectedOption = document.querySelector('.selected-option');
        if (selectedOption) {
            const colorNames = {
                'black': 'Negro',
                'silver': 'Plateado',
                'gold': 'Dorado'
            };
            selectedOption.textContent = colorNames[color] || color;
        }
        
        // Actualizar imágenes según el color (si hubieran diferentes)
        this.updateProductImages();
    }
    
    selectStorage(storage, price) {
        this.selectedStorage = storage;
        
        // Actualizar UI
        document.querySelectorAll('.storage-option').forEach(option => {
            option.classList.toggle('active', option.dataset.storage === storage);
        });
        
        // Actualizar precio
        this.updatePrice(parseFloat(price));
    }
    
    updatePrice(newPrice) {
        const currentPriceEl = document.querySelector('.current-price');
        if (currentPriceEl) {
            // Animación de cambio de precio
            currentPriceEl.style.transform = 'scale(1.1)';
            currentPriceEl.style.color = '#ff6b35';
            
            setTimeout(() => {
                currentPriceEl.textContent = `$${newPrice.toFixed(2)}`;
                currentPriceEl.style.transform = 'scale(1)';
                currentPriceEl.style.color = '#2c3e50';
            }, 200);
        }
    }
    
    updateQuantity(change) {
        const newQuantity = this.quantity + change;
        this.setQuantity(newQuantity);
    }
    
    setQuantity(quantity) {
        // Validar límites
        const maxStock = this.currentProduct.stock;
        this.quantity = Math.max(1, Math.min(quantity, maxStock));
        
        // Actualizar UI
        const quantityInput = document.querySelector('.quantity-input');
        if (quantityInput) {
            quantityInput.value = this.quantity;
        }
        
        // Actualizar botones
        const minusBtn = document.querySelector('.quantity-btn.minus');
        const plusBtn = document.querySelector('.quantity-btn.plus');
        
        if (minusBtn) {
            minusBtn.disabled = this.quantity <= 1;
        }
        
        if (plusBtn) {
            plusBtn.disabled = this.quantity >= maxStock;
        }
    }
    
    addToCart() {
        const productToAdd = {
            ...this.currentProduct,
            selectedColor: this.selectedColor,
            selectedStorage: this.selectedStorage,
            quantity: this.quantity,
            price: this.getCurrentPrice()
        };
        
        // Agregar al carrito usando la funcionalidad existente
        cart.addItem(productToAdd, this.quantity);
        
        // Mostrar confirmación
        showNotification(`${this.quantity}x ${this.currentProduct.name} agregado al carrito`, 'success');
        
        // Actualizar botón temporalmente
        const btn = document.querySelector('.add-to-cart-main');
        if (btn) {
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> ¡Agregado!';
            btn.style.background = 'var(--success-color)';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 2000);
        }
        
        // Analytics/tracking
        this.trackAddToCart();
    }
    
    buyNow() {
        // Agregar al carrito primero
        this.addToCart();
        
        // Redirigir al checkout después de un momento
        setTimeout(() => {
            window.location.href = 'checkout.html';
        }, 1000);
    }
    
    toggleWishlist() {
        const btn = document.querySelector('.wishlist-toggle');
        const isInWishlist = btn.classList.contains('active');
        
        if (isInWishlist) {
            wishlist.toggle(this.currentProduct);
            btn.classList.remove('active');
        } else {
            wishlist.toggle(this.currentProduct);
            btn.classList.add('active');
        }
    }
    
    getCurrentPrice() {
        return this.currentProduct.storage[this.selectedStorage];
    }
    
    updateProductImages() {
        // Si tuviéramos imágenes diferentes para cada color,
        // actualizaríamos las URLs aquí
        console.log(`Updating images for color: ${this.selectedColor}`);
    }
    
    initTabs() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;
                
                // Actualizar botones
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Actualizar paneles
                tabPanels.forEach(panel => {
                    panel.classList.remove('active');
                });
                
                const targetPanel = document.getElementById(targetTab);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
                
                // Scroll a las tabs si está en móvil
                if (window.innerWidth <= 768) {
                    document.querySelector('.product-tabs').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    loadRelatedProducts() {
        const container = document.getElementById('related-products');
        if (!container) return;
        
        // Obtener productos relacionados
        const relatedProducts = productManager.getRelatedProducts(this.currentProduct.id, 4);
        
        // Renderizar
        container.innerHTML = relatedProducts.map(product => 
            createProductCard(product)
        ).join('');
    }
    
    trackProductView() {
        // Agregar a productos vistos recientemente
        let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
        
        // Remover si ya existe
        recentlyViewed = recentlyViewed.filter(id => id !== this.currentProduct.id);
        
        // Agregar al inicio
        recentlyViewed.unshift(this.currentProduct.id);
        
        // Mantener solo los últimos 6
        recentlyViewed = recentlyViewed.slice(0, 6);
        
        // Guardar
        localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
        
        // Cargar productos vistos recientemente
        this.loadRecentlyViewed();
    }
    
    loadRecentlyViewed() {
        const container = document.getElementById('recently-viewed');
        if (!container) return;
        
        const recentlyViewedIds = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
        const recentProducts = recentlyViewedIds
            .map(id => productManager.getProductById(id))
            .filter(product => product && product.id !== this.currentProduct.id)
            .slice(0, 4);
        
        if (recentProducts.length > 0) {
            container.innerHTML = recentProducts.map(product => 
                createProductCard(product)
            ).join('');
        } else {
            // Ocultar sección si no hay productos
            document.querySelector('.recently-viewed').style.display = 'none';
        }
    }
    
    openShareModal() {
        const modal = document.getElementById('share-modal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Configurar enlaces de compartir
            this.setupShareLinks();
        }
    }
    
    setupShareLinks() {
        const url = window.location.href;
        const title = this.currentProduct.name;
        const description = this.currentProduct.description;
        
        const facebookBtn = document.querySelector('.share-option.facebook');
        const twitterBtn = document.querySelector('.share-option.twitter');
        const whatsappBtn = document.querySelector('.share-option.whatsapp');
        const emailBtn = document.querySelector('.share-option.email');
        const copyBtn = document.querySelector('.share-option.copy-link');
        
        if (facebookBtn) {
            facebookBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        }
        
        if (twitterBtn) {
            twitterBtn.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        }
        
        if (whatsappBtn) {
            whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(title + ' - ' + url)}`;
        }
        
        if (emailBtn) {
            emailBtn.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description + '\n\n' + url)}`;
        }
        
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(url).then(() => {
                    showNotification('Enlace copiado al portapapeles', 'success');
                    closeShareModal();
                });
            });
        }
    }
    
    markReviewHelpful(btn) {
        const currentCount = parseInt(btn.textContent.match(/\\d+/)[0]);
        btn.innerHTML = `<i class="fas fa-thumbs-up"></i> Útil (${currentCount + 1})`;
        btn.disabled = true;
        btn.style.opacity = '0.6';
        
        showNotification('Gracias por tu feedback', 'info');
    }
    
    openReviewForm() {
        // Aquí implementarías un modal con formulario de reseña
        showNotification('Función de reseñas disponible próximamente', 'info');
    }
    
    trackAddToCart() {
        // Analytics/tracking para agregar al carrito
        console.log('Product added to cart:', {
            productId: this.currentProduct.id,
            productName: this.currentProduct.name,
            price: this.getCurrentPrice(),
            quantity: this.quantity,
            color: this.selectedColor,
            storage: this.selectedStorage
        });
    }
}

// Funciones globales para modales
function closeImageZoom() {
    const modal = document.getElementById('image-zoom-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeShareModal() {
    const modal = document.getElementById('share-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Funciones de utilidad para la página
function initProductPage() {
    // Verificar si estamos en la página de producto
    if (document.querySelector('.product-details')) {
        window.productDetailManager = new ProductDetailManager();
    }
}

// Event listeners adicionales
document.addEventListener('DOMContentLoaded', function() {
    initProductPage();
    
    // Cerrar modales con ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageZoom();
            closeShareModal();
        }
    });
    
    // Navegación con teclado en galería
    document.addEventListener('keydown', function(e) {
        if (document.querySelector('.product-details')) {
            if (e.key === 'ArrowLeft') {
                const currentIndex = window.productDetailManager?.currentImageIndex || 0;
                const newIndex = Math.max(0, currentIndex - 1);
                window.productDetailManager?.changeImage(newIndex);
            } else if (e.key === 'ArrowRight') {
                const currentIndex = window.productDetailManager?.currentImageIndex || 0;
                const maxIndex = window.productDetailManager?.productImages.length - 1 || 0;
                const newIndex = Math.min(maxIndex, currentIndex + 1);
                window.productDetailManager?.changeImage(newIndex);
            }
        }
    });
});

// Funciones para mantener compatibilidad
window.closeImageZoom = closeImageZoom;
window.closeShareModal = closeShareModal;