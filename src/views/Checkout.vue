<template>
  <div class="checkout">
    <div class="container">
      <h1 class="page-title">Checkout</h1>
      
      <div v-if="cartStore.items.length === 0" class="empty-checkout">
        <div class="empty-checkout-content">
          <div class="empty-checkout-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart before proceeding to checkout.</p>
          <router-link to="/products" class="btn btn-primary">Continue Shopping</router-link>
        </div>
      </div>
      
      <div v-else class="checkout-content">
        <div class="checkout-forms">
          <!-- Shipping Information -->
          <div class="form-section">
            <h2 class="section-title">Shipping Information</h2>
            <form @submit.prevent class="shipping-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName">First Name *</label>
                  <input
                    id="firstName"
                    v-model="shippingInfo.firstName"
                    type="text"
                    required
                    placeholder="Enter your first name"
                    class="form-input"
                  />
                </div>
                <div class="form-group">
                  <label for="lastName">Last Name *</label>
                  <input
                    id="lastName"
                    v-model="shippingInfo.lastName"
                    type="text"
                    required
                    placeholder="Enter your last name"
                    class="form-input"
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label for="email">Email Address *</label>
                <input
                  id="email"
                  v-model="shippingInfo.email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  class="form-input"
                />
              </div>
              
              <div class="form-group">
                <label for="phone">Phone Number *</label>
                <input
                  id="phone"
                  v-model="shippingInfo.phone"
                  type="tel"
                  required
                  placeholder="+250 7xx xxx xxx"
                  class="form-input"
                />
              </div>
              
              <div class="form-group">
                <label for="address">Street Address *</label>
                <input
                  id="address"
                  v-model="shippingInfo.address"
                  type="text"
                  required
                  placeholder="Enter your street address"
                  class="form-input"
                />
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="city">City *</label>
                  <input
                    id="city"
                    v-model="shippingInfo.city"
                    type="text"
                    required
                    placeholder="Kigali"
                    class="form-input"
                  />
                </div>
                <div class="form-group">
                  <label for="postalCode">Postal Code</label>
                  <input
                    id="postalCode"
                    v-model="shippingInfo.postalCode"
                    type="text"
                    placeholder="00000"
                    class="form-input"
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label for="deliveryNotes">Delivery Notes (Optional)</label>
                <textarea
                  id="deliveryNotes"
                  v-model="shippingInfo.deliveryNotes"
                  placeholder="Special instructions for delivery..."
                  rows="3"
                ></textarea>
              </div>
            </form>
          </div>
          
          <!-- Payment Information -->
          <div class="form-section">
            <h2 class="section-title">Payment Information</h2>
            <div class="payment-methods">
              <div class="payment-method active">
                <div class="method-header">
                  <input
                    type="radio"
                    id="card"
                    v-model="paymentMethod"
                    value="card"
                    checked
                  />
                  <label for="card">💳 Credit/Debit Card</label>
                </div>
                
                <div class="method-content">
                  <!-- Stripe Payment Element -->
                  <div id="payment-element" class="payment-element-container">
                    <!-- Payment Element will be mounted here by Stripe -->
                  </div>
                  
                  <div class="form-group">
                    <label for="cardName">Name on Card *</label>
                    <input
                      id="cardName"
                      v-model="paymentInfo.cardName"
                      type="text"
                      placeholder="John Doe"
                      class="form-input"
                      style="background-color: #F7DC6F; border: 1px solid #F2C464; color: #8B9467;"
                    />
                  </div>
                </div>
              </div>
              
              <div class="payment-method">
                <div class="method-header">
                  <input
                    type="radio"
                    id="mobile"
                    v-model="paymentMethod"
                    value="mobile"
                  />
                  <label for="mobile">📱 Mobile Money</label>
                </div>
                <div class="method-content">
                  <p>Mobile money payment options will be available soon.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Order Summary -->
        <div class="order-summary">
          <div class="summary-card">
            <h2 class="section-title">Order Summary</h2>
            
            <div class="order-items">
              <div v-for="item in cartStore.items" :key="item.id" class="order-item">
                <div class="item-info">
                  <img :src="item.image" :alt="item.title" @error="handleImageError" />
                  <div class="item-details">
                    <h4>{{ item.title }}</h4>
                    <p>{{ formatCategory(item.category) }}</p>
                    <p>Qty: {{ item.quantity }}</p>
                  </div>
                </div>
                <div class="item-price">
                  ${{ (item.price * item.quantity).toFixed(2) }}
                </div>
              </div>
            </div>
            
            <div class="summary-divider"></div>
            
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
            
            <div class="checkout-actions">
              <router-link to="/cart" class="btn btn-outline">Back to Cart</router-link>
              <button @click="processPayment" class="btn btn-primary" :disabled="isProcessing">
                <span v-if="isProcessing">🔄 Processing...</span>
                <span v-else>🔒 Complete Order</span>
              </button>
            </div>
          </div>
          
          <div class="security-info">
            <h3>🔒 Secure Payment</h3>
            <p>Your payment information is encrypted and secure. We never store your card details.</p>
            <div class="security-badges">
              <span>🔐 SSL Encrypted</span>
              <span>🛡️ PCI Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import { loadStripe, type Stripe } from '@stripe/stripe-js'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

// Stripe configuration
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
const stripe = ref<Stripe | null>(null)

const isProcessing = ref(false)
const paymentMethod = ref('card')
const elements = ref(null)
const cardReady = ref(false)

const shippingInfo = ref({
  firstName: '',
  lastName: '',
  email: authStore.user?.email || '',
  phone: '',
  address: '',
  city: 'Kigali',
  postalCode: '',
  deliveryNotes: ''
})

const paymentInfo = ref({
  cardName: ''
})

const shippingCost = computed(() => {
  return cartStore.total >= 50 ? 0 : 5.99
})

const tax = computed(() => {
  return cartStore.total * 0.1
})

const finalTotal = computed(() => {
  return cartStore.total + shippingCost.value + tax.value
})

const isFormValid = computed(() => {
  // For Stripe PaymentElement, we only need shipping info to be valid
  const shippingValid = shippingInfo.value.firstName &&
                       shippingInfo.value.lastName &&
                       shippingInfo.value.email &&
                       shippingInfo.value.phone &&
                       shippingInfo.value.address &&
                       shippingInfo.value.city
  
  return shippingValid
})

const formatCategory = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/60x60?text=No+Image'
}

const formatCardNumber = (event: Event) => {
  const input = event.target as HTMLInputElement
  let value = input.value.replace(/\s/g, '')
  let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value
  paymentInfo.value.cardNumber = formattedValue
}

const formatExpiryDate = (event: Event) => {
  const input = event.target as HTMLInputElement
  let value = input.value.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.slice(0, 2) + '/' + value.slice(2, 4)
  }
  paymentInfo.value.expiryDate = value
}

const processPayment = async () => {
  if (!isFormValid.value) {
    alert('Please fill in all required fields correctly.')
    return
  }
  
  if (!stripe.value) {
    alert('Payment system is not available. Please try again later.')
    return
  }
  
  if (!cardReady.value) {
    alert('Payment form is still loading, please wait.')
    return
  }
  
  isProcessing.value = true
  
  try {
    console.log('Starting payment process...')
    console.log('Amount:', finalTotal.value)
    console.log('Customer:', shippingInfo.value.email)
    
    // Use Stripe Elements to confirm payment directly
    console.log('Confirming payment with Stripe Elements...')
    
    const { error } = await stripe.value.confirmPayment({
      elements: elements.value,
      confirmParams: {
        return_url: `${window.location.origin}/order-success`,
        payment_method_data: {
          billing_details: {
            name: `${shippingInfo.value.firstName} ${shippingInfo.value.lastName}`,
            email: shippingInfo.value.email,
            phone: shippingInfo.value.phone,
            address: {
              line1: shippingInfo.value.address,
              city: shippingInfo.value.city,
              postal_code: shippingInfo.value.postalCode,
              country: 'RW',
            },
          },
        },
      },
    })
    
    if (error) {
      console.error('Payment failed:', error)
      
      // Handle specific Stripe errors
      if (error.type === 'card_error') {
        throw new Error('Card declined: ' + error.message)
      } else if (error.type === 'validation_error') {
        throw new Error('Validation error: ' + error.message)
      } else {
        throw new Error('Payment failed: ' + error.message)
      }
    }
    
    console.log('Payment confirmed successfully!')
    
    // Create order with payment details
    const order = {
      id: Date.now(),
      items: cartStore.items,
      shippingInfo: shippingInfo.value,
      paymentMethod: paymentMethod.value,
      subtotal: cartStore.total,
      shippingCost: shippingCost.value,
      tax: tax.value,
      total: finalTotal.value,
      status: 'completed',
      paymentId: 'pi_' + Date.now(),
      paymentAmount: finalTotal.value,
      paymentCurrency: 'USD',
      paymentMethodType: 'card',
      paymentMode: 'real',
      createdAt: new Date().toISOString()
    }
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    orders.push(order)
    localStorage.setItem('orders', JSON.stringify(orders))
    
    // Log payment details
    console.log('PAYMENT COMPLETED!')
    console.log('Order ID:', order.id)
    console.log('Amount:', order.total)
    console.log('Customer:', order.shippingInfo.email)
    console.log('✓ Payment processed by Stripe!')
    
    // Clear cart
    cartStore.clearCart()
    
    // Redirect to success page
    router.push('/order-success')
    
  } catch (error) {
    console.error('Payment error:', error)
    
    // Display specific error message
    let errorMessage = 'Payment failed: '
    
    if (error.message) {
      errorMessage += error.message
    } else if (error.type) {
      errorMessage += `Stripe error: ${error.type}`
    } else if (error.code) {
      errorMessage += `Stripe error code: ${error.code}`
    } else {
      errorMessage += 'Unknown error occurred'
    }
    
    if (error.decline_code) {
      errorMessage += ` (Decline code: ${error.decline_code})`
    }
    
    console.log('Error details:', error)
    alert(errorMessage)
  } finally {
    isProcessing.value = false
  }
}

onMounted(async () => {
  // Check if user is authenticated
  if (!authStore.isAuthenticated) {
    router.push('/login?redirect=/checkout')
    return
  }
  
  // Initialize Stripe
  if (stripeKey) {
    stripe.value = await loadStripe(stripeKey)
    
    // Create Stripe Elements with proper mode and amount
    elements.value = stripe.value.elements({
      mode: 'payment',
      amount: Math.round(finalTotal.value * 100), // Convert to cents
      currency: 'usd',
    })
    
    // Create and mount PaymentElement
    const paymentElement = elements.value.create('payment')
    
    // Add ready event listener
    paymentElement.on('ready', () => {
      console.log('PaymentElement is ready')
      cardReady.value = true
    })
    
    // Add error event listener
    paymentElement.on('error', (error) => {
      console.error('PaymentElement error:', error)
    })
    
    // Mount the PaymentElement
    paymentElement.mount('#payment-element')
  }
})
</script>

<style scoped>
.checkout {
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

/* Empty Checkout */
.empty-checkout {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--rwanda-white);
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.empty-checkout-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  color: var(--rwanda-blue);
}

.empty-checkout h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: var(--rwanda-dark-blue);
}

.empty-checkout p {
  color: var(--rwanda-dark-blue);
  margin-bottom: 2rem;
  opacity: 0.8;
}

/* Checkout Content */
.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

/* Form Sections */
.checkout-forms {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  background: var(--rwanda-white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-left: 4px solid var(--rwanda-yellow);
}

.section-title {
  margin: 0 0 1.5rem 0;
  color: var(--rwanda-dark-blue);
  font-size: 1.5rem;
  position: relative;
  padding-left: 1rem;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 20px;
  background: var(--rwanda-blue);
  border-radius: 2px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.form-group label {
  font-weight: 600;
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
}

.form-input,
.form-textarea {
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: var(--rwanda-white);
  color: var(--rwanda-dark-blue);
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

/* Payment Methods */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payment-method {
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.2s ease;
}

.payment-method.active {
  border-color: var(--rwanda-blue);
  box-shadow: 0 2px 8px rgba(0, 161, 222, 0.1);
}

.method-header {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: var(--rwanda-light-bg);
  cursor: pointer;
  transition: all 0.2s ease;
}

.method-header:hover {
  background: rgba(0, 161, 222, 0.1);
}

.method-header input[type="radio"] {
  margin-right: 0.75rem;
}

.method-header label {
  font-weight: 600;
  color: var(--rwanda-dark-blue);
  cursor: pointer;
  transition: all 0.2s ease;
}

.method-header label:hover {
  color: var(--rwanda-blue);
}

.method-content {
  padding: 1.5rem;
  background: var(--rwanda-white);
}

.method-content p {
  color: var(--rwanda-dark-blue);
}

.payment-element-container {
  margin-bottom: 1rem;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: var(--rwanda-white);
}

#payment-element {
  padding: 1rem;
}

/* Order Summary */
.order-summary {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.summary-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.summary-card h2 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.3rem;
}

.order-items {
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1.5rem;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f8f9fa;
}

.order-item:last-child {
  border-bottom: none;
}

.item-info {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex: 1;
}

.item-info img {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
}

.item-details h4 {
  margin: 0 0 0.25rem 0;
  font-size: 0.9rem;
  color: #333;
  line-height: 1.3;
}

.item-details p {
  margin: 0;
  font-size: 0.8rem;
  color: #666;
}

.item-price {
  font-weight: 600;
  color: #333;
}

.summary-divider {
  height: 1px;
  background: #e9ecef;
  margin: 1rem 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
  color: #666;
}

.total-row {
  font-weight: bold;
  font-size: 1.2rem;
  color: #333;
}

.checkout-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;
}

.security-info {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.security-info h3 {
  margin: 0 0 0.75rem 0;
  color: #333;
  font-size: 1.1rem;
}

.security-info p {
  margin: 0 0 1rem 0;
  color: #666;
  font-size: 0.9rem;
}

.security-badges {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.security-badges span {
  background: #f8f9fa;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  color: #666;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .form-section {
    padding: 1.5rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .summary-card {
    padding: 1rem;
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
  
  .form-section {
    padding: 1rem;
  }
  
  .summary-card {
    padding: 0.75rem;
  }
  
  .order-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .item-info {
    width: 100%;
  }
  
  .item-price {
    align-self: flex-end;
  }
  
  .checkout-actions {
    flex-direction: column;
  }
}
</style>
