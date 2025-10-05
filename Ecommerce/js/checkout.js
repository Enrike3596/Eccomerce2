// JavaScript para la página de checkout
class CheckoutManager {
    constructor() {
        this.currentStep = 1;
        this.shippingData = {};
        this.paymentData = {};
        this.orderTotal = 0;
        this.shippingCost = 0;
        this.taxRate = 0.16; // 16% IVA
        
        this.init();
    }
    
    init() {
        this.loadOrderItems();
        this.calculateTotals();
        this.setupEventListeners();
        this.setupFormValidation();
        this.updateProgressBar();
    }
    
    setupEventListeners() {
        // Métodos de envío
        document.querySelectorAll('input[name="shipping"]').forEach(radio => {
            radio.addEventListener('change', () => {
                this.updateShippingCost();
            });
        });
        
        // Métodos de pago
        document.querySelectorAll('input[name="payment"]').forEach(radio => {
            radio.addEventListener('change', () => {
                this.togglePaymentDetails();
            });
        });
        
        // Checkbox de dirección de facturación
        const sameAsShipping = document.getElementById('sameAsShipping');
        if (sameAsShipping) {
            sameAsShipping.addEventListener('change', () => {
                this.toggleBillingAddress();
            });
        }
        
        // Formateo de número de tarjeta
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', () => {
                this.formatCardNumber();
            });
        }
        
        // Formateo de fecha de vencimiento
        const expiry = document.getElementById('expiry');
        if (expiry) {
            expiry.addEventListener('input', () => {
                this.formatExpiry();
            });
        }
        
        // CVV solo números
        const cvv = document.getElementById('cvv');
        if (cvv) {
            cvv.addEventListener('input', () => {
                this.formatCVV();
            });
        }
        
        // Validación de código postal
        const zipCode = document.getElementById('zipCode');
        if (zipCode) {
            zipCode.addEventListener('input', () => {
                this.validateZipCode();
            });
        }
    }
    
    setupFormValidation() {
        // Validación en tiempo real para todos los campos requeridos
        const requiredFields = document.querySelectorAll('input[required], select[required]');
        
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
            
            field.addEventListener('input', () => {
                if (field.classList.contains('invalid')) {
                    this.validateField(field);
                }
            });
        });
    }
    
    validateField(field) {
        const isValid = field.checkValidity();
        
        if (isValid) {
            field.classList.remove('invalid');
            this.removeFieldError(field);
        } else {
            field.classList.add('invalid');
            this.showFieldError(field);
        }
        
        return isValid;
    }
    
    showFieldError(field) {
        // Remover error anterior si existe
        this.removeFieldError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = this.getErrorMessage(field);
        
        field.parentNode.appendChild(errorDiv);
    }
    
    removeFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }
    
    getErrorMessage(field) {
        if (field.validity.valueMissing) {
            return 'Este campo es obligatorio';
        } else if (field.validity.typeMismatch) {
            if (field.type === 'email') {
                return 'Ingresa un email válido';
            } else if (field.type === 'tel') {
                return 'Ingresa un teléfono válido';
            }
        } else if (field.validity.patternMismatch) {
            if (field.name === 'zipCode') {
                return 'Código postal debe tener 5 dígitos';
            }
        }
        return 'Valor inválido';
    }
    
    loadOrderItems() {
        const cartItems = cart.getItems();
        const container = document.getElementById('order-items');
        
        if (!container || cartItems.length === 0) {
            if (container) {
                container.innerHTML = '<p class="empty-cart">No hay productos en el carrito</p>';
            }
            return;
        }
        
        container.innerHTML = cartItems.map(item => `
            <div class="order-item">
                <img src="${item.image}" alt="${item.name}" class="item-image">
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    ${item.color || item.storage ? `
                        <div class="item-options">
                            ${item.color ? `Color: ${item.color}` : ''}
                            ${item.color && item.storage ? ' | ' : ''}
                            ${item.storage ? `Almacenamiento: ${item.storage}` : ''}
                        </div>
                    ` : ''}
                    <div class="item-quantity">Cantidad: ${item.quantity}</div>
                </div>
                <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `).join('');
    }
    
    calculateTotals() {
        const cartItems = cart.getItems();
        const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
        const taxes = subtotal * this.taxRate;
        const total = subtotal + this.shippingCost + taxes;
        
        // Actualizar UI
        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('taxes').textContent = `$${taxes.toFixed(2)}`;
        document.getElementById('total').textContent = `$${total.toFixed(2)}`;
        
        this.orderTotal = total;
    }
    
    updateShippingCost() {
        const selectedShipping = document.querySelector('input[name="shipping"]:checked');
        if (!selectedShipping) return;
        
        const shippingCosts = {
            'standard': 0,
            'express': 99,
            'overnight': 199
        };
        
        this.shippingCost = shippingCosts[selectedShipping.value] || 0;
        
        const shippingCostEl = document.getElementById('shipping-cost');
        if (shippingCostEl) {
            shippingCostEl.textContent = this.shippingCost === 0 ? 'Gratis' : `$${this.shippingCost.toFixed(2)}`;
        }
        
        this.calculateTotals();
    }
    
    togglePaymentDetails() {
        const selectedPayment = document.querySelector('input[name="payment"]:checked');
        if (!selectedPayment) return;
        
        // Ocultar todos los detalles de pago
        document.querySelectorAll('.payment-details').forEach(detail => {
            detail.style.display = 'none';
        });
        
        // Mostrar el detalle correspondiente
        const targetDetail = document.getElementById(`${selectedPayment.value}-details`);
        if (targetDetail) {
            targetDetail.style.display = 'block';
        }
    }
    
    toggleBillingAddress() {
        const sameAsShipping = document.getElementById('sameAsShipping');
        const billingAddress = document.getElementById('billing-address');
        
        if (sameAsShipping && billingAddress) {
            billingAddress.style.display = sameAsShipping.checked ? 'none' : 'block';
            
            // Hacer campos requeridos o no según corresponda
            const billingFields = billingAddress.querySelectorAll('input, select');
            billingFields.forEach(field => {
                field.required = !sameAsShipping.checked;
            });
        }
    }
    
    formatCardNumber() {
        const cardNumber = document.getElementById('cardNumber');
        if (!cardNumber) return;
        
        let value = cardNumber.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        const formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        
        cardNumber.value = formattedValue;
        
        // Detectar tipo de tarjeta
        this.detectCardType(value);
    }
    
    detectCardType(number) {
        const cardIcons = document.querySelectorAll('.card-icons i');
        cardIcons.forEach(icon => icon.style.opacity = '0.3');
        
        if (number.startsWith('4')) {
            // Visa
            document.querySelector('.fa-cc-visa').style.opacity = '1';
        } else if (number.startsWith('5') || number.startsWith('2')) {
            // Mastercard
            document.querySelector('.fa-cc-mastercard').style.opacity = '1';
        } else if (number.startsWith('3')) {
            // American Express
            document.querySelector('.fa-cc-amex').style.opacity = '1';
        }
    }
    
    formatExpiry() {
        const expiry = document.getElementById('expiry');
        if (!expiry) return;
        
        let value = expiry.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        expiry.value = value;
    }
    
    formatCVV() {
        const cvv = document.getElementById('cvv');
        if (!cvv) return;
        
        cvv.value = cvv.value.replace(/\D/g, '').substring(0, 4);
    }
    
    validateZipCode() {
        const zipCode = document.getElementById('zipCode');
        if (!zipCode) return;
        
        zipCode.value = zipCode.value.replace(/\D/g, '').substring(0, 5);
    }
    
    nextStep() {
        if (this.validateCurrentStep()) {
            this.saveCurrentStepData();
            this.currentStep++;
            this.showStep(this.currentStep);
            this.updateProgressBar();
            
            if (this.currentStep === 3) {
                this.showConfirmation();
            }
        }
    }
    
    prevStep() {
        this.currentStep--;
        this.showStep(this.currentStep);
        this.updateProgressBar();
    }
    
    goToStep(step) {
        this.currentStep = step;
        this.showStep(this.currentStep);
        this.updateProgressBar();
    }
    
    validateCurrentStep() {
        const currentStepEl = document.getElementById(`step-${this.currentStep}`);
        if (!currentStepEl) return false;
        
        const requiredFields = currentStepEl.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showNotification('Por favor completa todos los campos requeridos', 'error');
        }
        
        return isValid;
    }
    
    saveCurrentStepData() {
        const currentStepEl = document.getElementById(`step-${this.currentStep}`);
        if (!currentStepEl) return;
        
        const formData = new FormData(currentStepEl.querySelector('form'));
        
        if (this.currentStep === 1) {
            // Guardar datos de envío
            this.shippingData = Object.fromEntries(formData);
        } else if (this.currentStep === 2) {
            // Guardar datos de pago
            this.paymentData = Object.fromEntries(formData);
        }
    }
    
    showStep(step) {
        // Ocultar todos los pasos
        document.querySelectorAll('.checkout-step').forEach(stepEl => {
            stepEl.classList.remove('active');
        });
        
        // Mostrar paso actual
        const targetStep = document.getElementById(`step-${step}`);
        if (targetStep) {
            targetStep.classList.add('active');
        }
        
        // Scroll al inicio del contenido
        document.querySelector('.checkout-forms').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    updateProgressBar() {
        document.querySelectorAll('.progress-step').forEach((step, index) => {
            const stepNumber = index + 1;
            
            step.classList.remove('active', 'completed');
            
            if (stepNumber < this.currentStep) {
                step.classList.add('completed');
            } else if (stepNumber === this.currentStep) {
                step.classList.add('active');
            }
        });
        
        // Actualizar líneas de progreso
        document.querySelectorAll('.progress-line').forEach((line, index) => {
            const stepNumber = index + 1;
            line.classList.toggle('completed', stepNumber < this.currentStep);
        });
    }
    
    showConfirmation() {
        // Mostrar resumen de envío
        const shippingSummary = document.getElementById('shipping-summary');
        if (shippingSummary) {
            const shippingMethod = document.querySelector('input[name="shipping"]:checked');
            const shippingLabels = {
                'standard': 'Envío Estándar (5-7 días)',
                'express': 'Envío Express (2-3 días)',
                'overnight': 'Envío Urgente (1 día)'
            };
            
            shippingSummary.innerHTML = `
                <div class="summary-item">
                    <strong>${this.shippingData.firstName} ${this.shippingData.lastName}</strong><br>
                    ${this.shippingData.address}<br>
                    ${this.shippingData.city}, ${this.shippingData.state} ${this.shippingData.zipCode}<br>
                    <strong>Método:</strong> ${shippingLabels[shippingMethod?.value] || 'No seleccionado'}
                </div>
            `;
        }
        
        // Mostrar resumen de pago
        const paymentSummary = document.getElementById('payment-summary');
        if (paymentSummary) {
            const paymentMethod = document.querySelector('input[name="payment"]:checked');
            const paymentLabels = {
                'card': 'Tarjeta de Crédito/Débito',
                'paypal': 'PayPal',
                'transfer': 'Transferencia Bancaria'
            };
            
            let paymentDetails = '';
            if (paymentMethod?.value === 'card' && this.paymentData.cardNumber) {
                const maskedCard = '**** **** **** ' + this.paymentData.cardNumber.slice(-4);
                paymentDetails = `<br>Tarjeta: ${maskedCard}`;
            }
            
            paymentSummary.innerHTML = `
                <div class="summary-item">
                    <strong>${paymentLabels[paymentMethod?.value] || 'No seleccionado'}</strong>
                    ${paymentDetails}
                </div>
            `;
        }
    }
    
    applyPromo() {
        const promoCode = document.getElementById('promoCode').value.trim();
        
        if (!promoCode) {
            showNotification('Ingresa un código de descuento', 'warning');
            return;
        }
        
        // Códigos de descuento de ejemplo
        const validCodes = {
            'DESCUENTO10': 0.10,
            'PRIMERAVEZ': 0.15,
            'VERANO2024': 0.20
        };
        
        const discount = validCodes[promoCode.toUpperCase()];
        
        if (discount) {
            // Aplicar descuento
            const subtotal = parseFloat(document.getElementById('subtotal').textContent.replace('$', ''));
            const discountAmount = subtotal * discount;
            const newSubtotal = subtotal - discountAmount;
            
            // Actualizar UI
            document.getElementById('subtotal').textContent = `$${newSubtotal.toFixed(2)}`;
            this.calculateTotals();
            
            showNotification(`¡Código aplicado! Descuento del ${(discount * 100)}%`, 'success');
            
            // Deshabilitar el campo
            document.getElementById('promoCode').disabled = true;
            document.querySelector('.promo-code button').textContent = 'Aplicado';
            document.querySelector('.promo-code button').disabled = true;
        } else {
            showNotification('Código de descuento inválido', 'error');
        }
    }
    
    placeOrder() {
        // Simular procesamiento de pedido
        const orderData = {
            items: cart.getItems(),
            shipping: this.shippingData,
            payment: this.paymentData,
            total: this.orderTotal,
            orderNumber: this.generateOrderNumber(),
            timestamp: new Date().toISOString()
        };
        
        // Mostrar loading
        const btn = document.querySelector('.btn-success');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        btn.disabled = true;
        
        // Simular tiempo de procesamiento
        setTimeout(() => {
            // Guardar orden
            this.saveOrder(orderData);
            
            // Limpiar carrito
            cart.clear();
            
            // Mostrar confirmación
            this.showOrderSuccess(orderData);
        }, 2000);
    }
    
    generateOrderNumber() {
        return 'TS' + Date.now().toString().slice(-8);
    }
    
    saveOrder(orderData) {
        // Guardar en localStorage
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(orderData);
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    
    showOrderSuccess(orderData) {
        // Crear modal de éxito
        const modal = document.createElement('div');
        modal.className = 'order-success-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="success-icon">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h2>¡Pedido Realizado con Éxito!</h2>
                <p>Tu número de pedido es: <strong>${orderData.orderNumber}</strong></p>
                <p>Recibirás un email de confirmación en breve.</p>
                <div class="success-actions">
                    <button class="btn btn-primary" onclick="window.location.href='../index.html'">
                        Volver al Inicio
                    </button>
                    <button class="btn btn-secondary" onclick="window.location.href='catalog.html'">
                        Seguir Comprando
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Agregar estilos del modal
        this.addSuccessModalStyles();
    }
    
    addSuccessModalStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .order-success-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .order-success-modal .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }
            
            .order-success-modal .modal-content {
                background: white;
                padding: 3rem;
                border-radius: 1rem;
                text-align: center;
                max-width: 500px;
                position: relative;
                z-index: 1;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            }
            
            .success-icon {
                font-size: 4rem;
                color: var(--success-color);
                margin-bottom: 1rem;
            }
            
            .order-success-modal h2 {
                color: var(--text-color);
                margin-bottom: 1rem;
            }
            
            .order-success-modal p {
                color: var(--text-light);
                margin-bottom: 1rem;
            }
            
            .success-actions {
                display: flex;
                gap: 1rem;
                justify-content: center;
                margin-top: 2rem;
            }
            
            @media (max-width: 480px) {
                .order-success-modal .modal-content {
                    margin: 1rem;
                    padding: 2rem;
                }
                
                .success-actions {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Funciones globales para la navegación del checkout
function nextStep() {
    if (window.checkoutManager) {
        window.checkoutManager.nextStep();
    }
}

function prevStep() {
    if (window.checkoutManager) {
        window.checkoutManager.prevStep();
    }
}

function goToStep(step) {
    if (window.checkoutManager) {
        window.checkoutManager.goToStep(step);
    }
}

function applyPromo() {
    if (window.checkoutManager) {
        window.checkoutManager.applyPromo();
    }
}

function placeOrder() {
    if (window.checkoutManager) {
        window.checkoutManager.placeOrder();
    }
}

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si estamos en la página de checkout
    if (document.querySelector('.checkout-main')) {
        window.checkoutManager = new CheckoutManager();
        
        // Verificar si hay items en el carrito
        if (cart.getItems().length === 0) {
            // Redirigir al catálogo si no hay items
            setTimeout(() => {
                showNotification('No hay productos en el carrito', 'warning');
                window.location.href = 'catalog.html';
            }, 1000);
        }
    }
});