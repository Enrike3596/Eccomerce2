// Funcionalidades avanzadas del carrito de compras
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateUI();
    }
    
    bindEvents() {
        // Event delegation para botones del carrito
        document.addEventListener('click', (e) => {
            if (e.target.closest('.remove-item')) {
                const productId = parseInt(e.target.closest('.remove-item').dataset.productId);
                this.removeItem(productId);
            }
            
            if (e.target.closest('.quantity-btn')) {
                const btn = e.target.closest('.quantity-btn');
                const productId = parseInt(btn.dataset.productId);
                const action = btn.dataset.action;
                this.updateQuantity(productId, action);
            }
            
            if (e.target.closest('.clear-cart')) {
                this.clearCart();
            }
        });
        
        // Actualizar carrito cuando cambie el localStorage en otra pestaña
        window.addEventListener('storage', (e) => {
            if (e.key === 'cart') {
                this.items = JSON.parse(e.newValue) || [];
                this.updateUI();
            }
        });
    }
    
    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity,
                addedAt: new Date().toISOString()
            });
        }
        
        this.saveCart();
        this.updateUI();
        this.showAddedAnimation(product);
        
        // Trigger custom event
        document.dispatchEvent(new CustomEvent('cartUpdated', {
            detail: { items: this.items, action: 'add', product }
        }));
    }
    
    removeItem(productId) {
        const itemIndex = this.items.findIndex(item => item.id === productId);
        if (itemIndex > -1) {
            const removedItem = this.items[itemIndex];
            this.items.splice(itemIndex, 1);
            this.saveCart();
            this.updateUI();
            
            showNotification(`${removedItem.name} eliminado del carrito`, 'info');
            
            // Trigger custom event
            document.dispatchEvent(new CustomEvent('cartUpdated', {
                detail: { items: this.items, action: 'remove', product: removedItem }
            }));
        }
    }
    
    updateQuantity(productId, action) {
        const item = this.items.find(item => item.id === productId);
        if (!item) return;
        
        if (action === 'increase') {
            item.quantity += 1;
        } else if (action === 'decrease') {
            item.quantity -= 1;
            if (item.quantity <= 0) {
                this.removeItem(productId);
                return;
            }
        }
        
        this.saveCart();
        this.updateUI();
        
        // Trigger custom event
        document.dispatchEvent(new CustomEvent('cartUpdated', {
            detail: { items: this.items, action: 'update', product: item }
        }));
    }
    
    clearCart() {
        if (this.items.length === 0) return;
        
        const confirmed = confirm('¿Estás seguro de que quieres vaciar el carrito?');
        if (confirmed) {
            this.items = [];
            this.saveCart();
            this.updateUI();
            showNotification('Carrito vaciado', 'info');
            
            // Trigger custom event
            document.dispatchEvent(new CustomEvent('cartUpdated', {
                detail: { items: this.items, action: 'clear' }
            }));
        }
    }
    
    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }
    
    updateUI() {
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartTotal();
        this.updateCartBadge();
    }
    
    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const totalItems = this.getTotalItems();
            cartCount.textContent = totalItems;
            
            // Animación cuando cambia el contador
            cartCount.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartCount.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    updateCartItems() {
        const cartItems = document.getElementById('cart-items');
        if (!cartItems) return;
        
        if (this.items.length === 0) {
            cartItems.innerHTML = this.getEmptyCartHTML();
        } else {
            cartItems.innerHTML = this.getCartItemsHTML();
        }
    }
    
    updateCartTotal() {
        const cartTotal = document.getElementById('cart-total');
        if (cartTotal) {
            const total = this.getTotal();
            cartTotal.textContent = total.toFixed(2);
        }
        
        // Actualizar subtotal y otros elementos si existen
        const subtotalEl = document.getElementById('cart-subtotal');
        const shippingEl = document.getElementById('cart-shipping');
        const finalTotalEl = document.getElementById('cart-final-total');
        
        if (subtotalEl) {
            const subtotal = this.getSubtotal();
            subtotalEl.textContent = subtotal.toFixed(2);
        }
        
        if (shippingEl && finalTotalEl) {
            const shipping = this.getShipping();
            const finalTotal = this.getTotal() + shipping;
            shippingEl.textContent = shipping.toFixed(2);
            finalTotalEl.textContent = finalTotal.toFixed(2);
        }
    }
    
    updateCartBadge() {
        const wishlistBadge = document.querySelector('.wishlist .badge');
        if (wishlistBadge) {
            // Actualizar badge de wishlist si existe
        }
    }
    
    getEmptyCartHTML() {
        return `
            <div class="empty-cart">
                <div class="empty-cart-icon">
                    <i class="fas fa-shopping-cart"></i>
                </div>
                <h3>Tu carrito está vacío</h3>
                <p>Descubre nuestros productos y encuentra algo que te guste</p>
                <a href="#" class="btn btn-primary" onclick="closeCart()">Continuar Comprando</a>
            </div>
        `;
    }
    
    getCartItemsHTML() {
        return `
            <div class="cart-header-actions">
                <button class="clear-cart btn btn-outline btn-sm">
                    <i class="fas fa-trash"></i> Vaciar Carrito
                </button>
            </div>
            ${this.items.map(item => this.getCartItemHTML(item)).join('')}
        `;
    }
    
    getCartItemHTML(item) {
        return `
            <div class="cart-item" data-product-id="${item.id}">
                <div class="cart-item-image">
                    <i class="fas fa-mobile-alt"></i>
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-info">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-controls">
                        <div class="quantity-controls">
                            <button class="quantity-btn" data-action="decrease" data-product-id="${item.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" data-action="increase" data-product-id="${item.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="remove-item" data-product-id="${item.id}" title="Eliminar producto">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-total">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `;
    }
    
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    
    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    getShipping() {
        const subtotal = this.getSubtotal();
        return subtotal > 50 ? 0 : 9.99; // Envío gratis para compras mayores a $50
    }
    
    getTotal() {
        return this.getSubtotal();
    }
    
    showAddedAnimation(product) {
        // Crear elemento de animación
        const animationEl = document.createElement('div');
        animationEl.className = 'cart-add-animation';
        animationEl.innerHTML = `
            <div class="animation-product">
                <i class="fas fa-mobile-alt"></i>
                <span>+1</span>
            </div>
        `;
        
        // Posicionar en el producto clickeado
        document.body.appendChild(animationEl);
        
        // Animar hacia el carrito
        setTimeout(() => {
            animationEl.style.transform = 'translate(300px, -200px) scale(0.5)';
            animationEl.style.opacity = '0';
        }, 100);
        
        // Limpiar después de la animación
        setTimeout(() => {
            document.body.removeChild(animationEl);
        }, 800);
    }
    
    // Métodos para persistencia y sincronización
    exportCart() {
        return {
            items: this.items,
            total: this.getTotal(),
            itemCount: this.getTotalItems(),
            timestamp: new Date().toISOString()
        };
    }
    
    importCart(cartData) {
        if (cartData && cartData.items) {
            this.items = cartData.items;
            this.saveCart();
            this.updateUI();
        }
    }
    
    // Método para checkout
    prepareCheckout() {
        if (this.items.length === 0) {
            showNotification('Tu carrito está vacío', 'warning');
            return null;
        }
        
        return {
            items: this.items,
            subtotal: this.getSubtotal(),
            shipping: this.getShipping(),
            total: this.getTotal() + this.getShipping(),
            itemCount: this.getTotalItems()
        };
    }
}

// Inicializar carrito
const cart = new ShoppingCart();

// Función global para agregar al carrito (para compatibilidad)
function addToCart(product, quantity = 1) {
    cart.addItem(product, quantity);
}

// Event listeners para funcionalidades adicionales
document.addEventListener('cartUpdated', function(e) {
    const { detail } = e;
    console.log('Cart updated:', detail);
    
    // Aquí puedes agregar lógica adicional como analytics, etc.
    if (detail.action === 'add') {
        // Track add to cart event
        console.log('Product added to cart:', detail.product);
    }
});

// Funcionalidad de wishlist (complementaria)
class Wishlist {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.updateBadge();
    }
    
    toggle(product) {
        const index = this.items.findIndex(item => item.id === product.id);
        
        if (index > -1) {
            this.items.splice(index, 1);
            showNotification(`${product.name} eliminado de favoritos`, 'info');
        } else {
            this.items.push(product);
            showNotification(`${product.name} agregado a favoritos`, 'success');
        }
        
        this.save();
        this.updateBadge();
        return index === -1; // Retorna true si se agregó
    }
    
    save() {
        localStorage.setItem('wishlist', JSON.stringify(this.items));
    }
    
    updateBadge() {
        const badge = document.querySelector('.wishlist .badge');
        if (badge) {
            badge.textContent = this.items.length;
        }
    }
}

// Inicializar wishlist
const wishlist = new Wishlist();

// Agregar estilos para las animaciones del carrito
const cartStyles = document.createElement('style');
cartStyles.textContent = `
    .empty-cart {
        text-align: center;
        padding: 40px 20px;
        color: #666;
    }
    
    .empty-cart-icon {
        font-size: 48px;
        color: #ddd;
        margin-bottom: 20px;
    }
    
    .empty-cart h3 {
        margin-bottom: 10px;
        color: #333;
    }
    
    .empty-cart p {
        margin-bottom: 20px;
        font-size: 14px;
    }
    
    .cart-header-actions {
        padding-bottom: 15px;
        border-bottom: 1px solid var(--border-color);
        margin-bottom: 15px;
    }
    
    .cart-item {
        display: flex;
        gap: 15px;
        padding: 15px 0;
        border-bottom: 1px solid var(--border-color);
        transition: var(--transition);
    }
    
    .cart-item:hover {
        background: var(--light-color);
        margin: 0 -10px;
        padding: 15px 10px;
        border-radius: var(--border-radius);
    }
    
    .cart-item-image {
        width: 60px;
        height: 60px;
        background: var(--light-color);
        border-radius: var(--border-radius);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-light);
        font-size: 20px;
    }
    
    .cart-item-details {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .cart-item-info {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
    }
    
    .cart-item-title {
        font-size: 14px;
        font-weight: 500;
        margin: 0;
        color: var(--text-color);
    }
    
    .cart-item-price {
        color: var(--secondary-color);
        font-weight: 600;
        font-size: 14px;
    }
    
    .cart-item-controls {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--light-color);
        border-radius: 20px;
        padding: 2px;
    }
    
    .quantity-btn {
        width: 28px;
        height: 28px;
        border: none;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: var(--transition);
        font-size: 12px;
    }
    
    .quantity-btn:hover {
        background: var(--secondary-color);
        color: white;
    }
    
    .quantity {
        min-width: 20px;
        text-align: center;
        font-weight: 500;
        font-size: 14px;
    }
    
    .remove-item {
        background: none;
        border: none;
        color: var(--accent-color);
        cursor: pointer;
        padding: 5px;
        border-radius: 50%;
        transition: var(--transition);
    }
    
    .remove-item:hover {
        background: var(--accent-color);
        color: white;
    }
    
    .cart-item-total {
        font-weight: 600;
        color: var(--primary-color);
        font-size: 14px;
        align-self: flex-start;
    }
    
    .cart-add-animation {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 9999;
        pointer-events: none;
        transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    
    .animation-product {
        background: var(--secondary-color);
        color: white;
        padding: 10px;
        border-radius: 50px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        box-shadow: var(--shadow-medium);
    }
    
    .btn-sm {
        padding: 8px 16px;
        font-size: 12px;
    }
`;
document.head.appendChild(cartStyles);