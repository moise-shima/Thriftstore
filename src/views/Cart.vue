<template>
  <div class="cart">
    <div class="container">
      <h1 class="page-title">Shopping Cart</h1>
      
      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <div class="empty-cart-content">
          <div class="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any products to your cart yet.</p>
          <router-link to="/products" class="btn btn-accent">Continue Shopping</router-link>
        </div>
      </div>
      
      <div v-else class="cart-content">
        <div class="cart-items">
          <div class="cart-header">
            <h2>Cart Items ({{ cartStore.itemCount }})</h2>
            <button @click="clearCart" class="btn btn-outline">Clear Cart</button>
          </div>
          
          <div class="items-list">
            <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
              <div class="item-image">
                <img :src="item.image" :alt="item.title" @error="handleImageError" />
              </div>
              
              <div class="item-details">
                <router-link :to="`/products/${item.id}`" class="item-title">
                  {{ item.title }}
                </router-link>
                <p class="item-category">{{ formatCategory(item.category) }}</p>
              </div>
              
              <div class="item-price">
                <span class="price">${{ item.price.toFixed(2) }}</span>
              </div>
              
              <div class="item-quantity">
                <div class="quantity-controls">
                  <button
                    @click="updateQuantity(item.id, item.quantity - 1)"
                    class="quantity-btn"
                    :disabled="item.quantity <= 1"
                  >
                    -
                  </button>
                  <span class="quantity">{{ item.quantity }}</span>
                  <button
                    @click="updateQuantity(item.id, item.quantity + 1)"
                    class="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div class="item-total">
                <span class="total">${{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
              
              <div class="item-actions">
                <button @click="removeItem(item.id)" class="remove-btn" aria-label="Remove item">
                  🗑️
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div class="cart-summary">
          <div class="summary-card">
            <h2>Order Summary</h2>
            
            <div class="summary-row">
              <span>Subtotal ({{ cartStore.itemCount }} items)</span>
              <span>${{ cartStore.total.toFixed(2) }}</span>
            </div>
            
            <div class="summary-row">
              <span>Shipping</span>
              <span>{{ shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : 'FREE' }}</span>
            </div>
            
            <div class="summary-row">
              <span>Tax (10%)</span>
              <span>${{ tax.toFixed(2) }}</span>
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row total-row">
              <span>Total</span>
              <span>${{ finalTotal.toFixed(2) }}</span>
            </div>
            
            <div class="promo-section">
              <input
                v-model="promoCode"
                type="text"
                placeholder="Promo code"
                class="promo-input"
              />
              <button @click="applyPromoCode" class="btn btn-outline">Apply</button>
            </div>
            
            <div class="checkout-actions">
              <router-link to="/products" class="btn btn-outline">Continue Shopping</router-link>
              <router-link to="/checkout" class="btn btn-primary">Proceed to Checkout</router-link>
            </div>
          </div>
          
          <div class="shipping-info">
            <h3>Shipping Information</h3>
            <ul>
              <li>✓ Free shipping on orders over $50</li>
              <li>✓ Standard delivery: 3-5 business days</li>
              <li>✓ Express delivery: 1-2 business days</li>
              <li>✓ Track your order online</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const promoCode = ref('')

const shippingCost = computed(() => {
  return cartStore.total >= 50 ? 0 : 5.99
})

const tax = computed(() => {
  return cartStore.total * 0.1
})

const finalTotal = computed(() => {
  return cartStore.total + shippingCost.value + tax.value
})

const formatCategory = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/80x80?text=No+Image'
}

const updateQuantity = (productId: number, quantity: number) => {
  cartStore.updateQuantity(productId, quantity)
}

const removeItem = (productId: number) => {
  cartStore.removeFromCart(productId)
}

const clearCart = () => {
  if (confirm('Are you sure you want to clear your entire cart?')) {
    cartStore.clearCart()
  }
}

const applyPromoCode = () => {
  if (promoCode.value.trim()) {
    alert(`Promo code "${promoCode.value}" applied! (This is a demo - no actual discount applied)`)
    promoCode.value = ''
  }
}
</script>

<style scoped>
.cart {
  padding: 2rem 0;
  min-height: 100vh;
  background: var(--rwanda-light-bg);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.page-title {
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: var(--rwanda-dark-blue);
  text-align: center;
  position: relative;
}

.page-title::after {
  content: '';
  display: block;
  width: 80px;
  height: 3px;
  background: var(--rwanda-yellow);
  margin: 1rem auto;
  border-radius: 2px;
}

/* Empty Cart */
.empty-cart {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-cart-content {
  max-width: 400px;
  margin: 0 auto;
}

.empty-cart-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
  color: var(--rwanda-blue);
}

.empty-cart h2 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--rwanda-dark-blue);
}

.empty-cart p {
  color: var(--rwanda-dark-blue);
  margin-bottom: 2rem;
  line-height: 1.6;
  opacity: 0.8;
}

/* Cart Content */
.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  align-items: start;
}

/* Cart Items */
.cart-items {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid var(--rwanda-blue);
}

.cart-header h2 {
  font-size: 1.5rem;
  color: var(--rwanda-dark-blue);
  margin: 0;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 80px 2fr 1fr 1fr 1fr auto;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: var(--rwanda-white);
  transition: all 0.2s ease;
}

.cart-item:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
  border-color: var(--rwanda-blue);
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--rwanda-light-bg);
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.item-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--rwanda-dark-blue);
  text-decoration: none;
  line-height: 1.3;
  transition: all 0.2s ease;
}

.item-title:hover {
  color: var(--rwanda-blue);
  transform: translateX(2px);
}

.item-category {
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  margin: 0;
  opacity: 0.7;
}

.item-price {
  text-align: right;
}

.price {
  font-size: 1.1rem;
  font-weight: bold;
  color: var(--rwanda-blue);
}

.item-quantity {
  text-align: center;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--rwanda-light-bg);
  border-radius: 20px;
  padding: 0.25rem;
  border: 1px solid var(--rwanda-blue);
}

.quantity-btn {
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 50%;
  background: var(--rwanda-green);
  color: var(--rwanda-white);
  cursor: pointer;
  font-weight: bold;
  transition: all 0.2s ease;
}

.quantity-btn:hover:not(:disabled) {
  background: #1a4d32;
  transform: scale(1.1);
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity {
  font-weight: 600;
  min-width: 20px;
  text-align: center;
  color: var(--rwanda-dark-blue);
}

.item-total {
  text-align: right;
}

.total {
  font-size: 1.1rem;
  font-weight: bold;
  color: var(--rwanda-blue);
}

.item-actions {
  text-align: center;
}

.remove-btn {
  background: none;
  border: none;
  color: #dc3545;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all 0.2s ease;
}

.remove-btn:hover {
  color: #c82333;
  transform: scale(1.2);
}

/* Cart Summary */
.cart-summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.summary-card {
  background: var(--rwanda-white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 2rem;
  border-top: 3px solid var(--rwanda-dark-blue);
}

.summary-card h2 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: var(--rwanda-dark-blue);
  text-align: center;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f0f0f0;
  color: var(--rwanda-dark-blue);
}

.summary-row:last-child {
  border-bottom: none;
}

.total-row {
  font-weight: bold;
  color: var(--rwanda-green);
  font-size: 1.2rem;
}

.summary-divider {
  height: 2px;
  background: var(--rwanda-yellow);
  margin: 1rem 0;
  border-radius: 1px;
}

.promo-section {
  margin-top: 1.5rem;
  display: flex;
  gap: 0.5rem;
}

.promo-input {
  flex: 1;
  padding: 0.75rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  background: var(--rwanda-white);
  color: var(--rwanda-dark-blue);
  transition: all 0.2s ease;
}

.promo-input:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

.checkout-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.shipping-info {
  margin-top: 2rem;
  padding: 1.5rem;
  background: var(--rwanda-light-bg);
  border-radius: 8px;
}

.shipping-info h3 {
  font-size: 1.2rem;
  margin-bottom: 1rem;
  color: var(--rwanda-dark-blue);
}

.shipping-info ul {
  list-style: none;
  padding: 0;
}

.shipping-info li {
  padding: 0.5rem 0;
  color: var(--rwanda-dark-blue);
  border-bottom: 1px solid #e2e8f0;
  transition: all 0.2s ease;
}

.shipping-info li:hover {
  color: var(--rwanda-blue);
  transform: translateX(2px);
}

.shipping-info li:last-child {
  border-bottom: none;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .cart-item {
    grid-template-columns: 60px 1fr 1fr 1fr auto;
    gap: 0.75rem;
    padding: 0.75rem;
  }
  
  .item-image {
    width: 60px;
    height: 60px;
  }
  
  .summary-card {
    position: static;
    margin-top: 2rem;
  }
  
  .item-total,
  .item-actions {
    display: none;
  }
  
  .checkout-actions {
    flex-direction: row;
    gap: 1rem;
  }
  
  .checkout-actions .btn {
    flex: 1;
  }
}

@media (max-width: 480px) {
  h1 {
    font-size: 2rem;
  }
  
  .cart-item {
    padding: 0.75rem;
  }
  
  .quantity-controls {
    transform: scale(0.9);
  }
  
  .promo-section {
    flex-direction: column;
  }
  
  .checkout-actions {
    flex-direction: column;
  }
}
</style>
