<template>
  <div class="order-success">
    <div class="container">
      <div class="success-container">
        <div class="success-content">
          <div class="success-icon">🎉</div>
          <h1>Order Successful!</h1>
          <p>Thank you for your purchase. Your order has been received and is being processed.</p>
          
          <div class="order-details">
            <h2>Order Information</h2>
            <div class="order-info-grid">
              <div class="info-item">
                <span class="info-label">Order Number:</span>
                <span class="info-value">#{{ orderNumber }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Order Date:</span>
                <span class="info-value">{{ orderDate }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">Payment Method:</span>
                <span class="info-value">Credit Card</span>
              </div>
              <div class="info-item">
                <span class="info-label">Status:</span>
                <span class="info-value status-processing">Processing</span>
              </div>
            </div>
          </div>
          
          <div class="next-steps">
            <h2>What's Next?</h2>
            <div class="steps-list">
              <div class="step">
                <div class="step-icon">📧</div>
                <div class="step-content">
                  <h3>Confirmation Email</h3>
                  <p>You'll receive an email confirmation with your order details shortly.</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon">📦</div>
                <div class="step-content">
                  <h3>Order Processing</h3>
                  <p>Your order is being prepared and will be shipped within 1-2 business days.</p>
                </div>
              </div>
              <div class="step">
                <div class="step-icon">🚚</div>
                <div class="step-content">
                  <h3>Delivery</h3>
                  <p>You'll receive tracking information once your order has been shipped.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="action-buttons">
            <router-link to="/" class="btn btn-primary">Continue Shopping</router-link>
            <router-link to="/profile/orders" class="btn btn-outline">View Orders</router-link>
          </div>
        </div>
        
        <div class="summary-sidebar">
          <div class="summary-card">
            <h3>Order Summary</h3>
            <div class="summary-items">
              <div v-for="item in recentOrder?.items" :key="item.id" class="summary-item">
                <img :src="item.image" :alt="item.title" @error="handleImageError" />
                <div class="item-info">
                  <h4>{{ item.title }}</h4>
                  <p>{{ formatCategory(item.category) }}</p>
                  <p>Qty: {{ item.quantity }}</p>
                </div>
                <div class="item-price">
                  ${{ (item.price * item.quantity).toFixed(2) }}
                </div>
              </div>
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row">
              <span>Subtotal</span>
              <span>${{ recentOrder?.subtotal.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>{{ recentOrder?.shippingCost > 0 ? `$${recentOrder.shippingCost.toFixed(2)}` : 'FREE' }}</span>
            </div>
            <div class="summary-row">
              <span>Tax</span>
              <span>${{ recentOrder?.tax.toFixed(2) }}</span>
            </div>
            
            <div class="summary-divider"></div>
            
            <div class="summary-row total-row">
              <span>Total</span>
              <span>${{ recentOrder?.total.toFixed(2) }}</span>
            </div>
          </div>
          
          <div class="customer-support">
            <h3>Need Help?</h3>
            <p>If you have any questions about your order, our customer support team is here to help.</p>
            <div class="support-info">
              <div class="support-item">
                <span class="support-icon">📞</span>
                <span>+250 788 123 456</span>
              </div>
              <div class="support-item">
                <span class="support-icon">📧</span>
                <span>support@kigalitechstore.rw</span>
              </div>
              <div class="support-item">
                <span class="support-icon">💬</span>
                <span>Live Chat Available</span>
              </div>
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

const router = useRouter()

const orderNumber = computed(() => {
  return `KTS${Date.now().toString().slice(-8)}`
})

const orderDate = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})

const recentOrder = ref<any>(null)

const formatCategory = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/50x50?text=No+Image'
}

onMounted(() => {
  // Get the most recent order from localStorage
  const orders = JSON.parse(localStorage.getItem('orders') || '[]')
  if (orders.length > 0) {
    recentOrder.value = orders[orders.length - 1]
  }
})
</script>

<style scoped>
.order-success {
  padding: 2rem 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--rwanda-light-bg);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  width: 100%;
}

.success-container {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 3rem;
  background: var(--rwanda-white);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.success-content {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.success-icon {
  font-size: 4rem;
  text-align: center;
  margin-bottom: 1.5rem;
  color: var(--rwanda-green);
  animation: bounce 1s ease-in-out;
}

.success-content h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: var(--rwanda-blue);
  text-align: center;
}

.success-content > p {
  font-size: 1.1rem;
  color: var(--rwanda-dark-blue);
  text-align: center;
  margin-bottom: 2rem;
  line-height: 1.6;
  opacity: 0.8;
}

/* Order Details */
.order-details {
  background: var(--rwanda-white);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid var(--rwanda-yellow);
}

.order-details h2 {
  margin: 0 0 1rem 0;
  color: var(--rwanda-dark-blue);
  font-size: 1.3rem;
}

.order-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-label {
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  font-weight: 500;
  opacity: 0.8;
}

.info-value {
  font-size: 1rem;
  color: var(--rwanda-dark-blue);
  font-weight: 600;
}

.status-processing {
  color: var(--rwanda-yellow);
  background: rgba(229, 190, 1, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.9rem;
  text-align: center;
}

/* Next Steps */
.next-steps {
  margin-bottom: 2rem;
}

.next-steps h2 {
  margin-bottom: 1.5rem;
  color: var(--rwanda-dark-blue);
  font-size: 1.3rem;
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.step {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.step-icon {
  font-size: 2rem;
  min-width: 60px;
  height: 60px;
  background: var(--rwanda-blue);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--rwanda-white);
}

.step-content h3 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: var(--rwanda-dark-blue);
}

.step-content p {
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
  line-height: 1.5;
  opacity: 0.8;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}

.action-buttons .btn-primary {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 161, 222, 0.2);
}

.action-buttons .btn-primary:hover {
  background: #0085c4;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 161, 222, 0.3);
}

.action-buttons .btn-outline {
  background: transparent;
  color: var(--rwanda-blue);
  border: 2px solid var(--rwanda-blue);
  padding: 0.75rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-buttons .btn-outline:hover {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  transform: translateY(-1px);
}

/* Summary Sidebar */
.summary-sidebar {
  background: var(--rwanda-light-bg);
  border-radius: 12px;
  padding: 2rem;
  height: fit-content;
}

.summary-card {
  background: var(--rwanda-white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-top: 3px solid var(--rwanda-dark-blue);
}

.summary-card h3 {
  margin-bottom: 1.5rem;
  color: var(--rwanda-dark-blue);
  font-size: 1.3rem;
}

.summary-items {
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 1rem;
}

.summary-item {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.summary-item:last-child {
  border-bottom: none;
}

.summary-item img {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  object-fit: cover;
}

.item-info {
  flex: 1;
}

.item-info h4 {
  margin: 0 0 0.25rem 0;
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  line-height: 1.3;
}

.item-info p {
  margin: 0;
  font-size: 0.7rem;
  opacity: 0.8;
}

.item-price {
  font-weight: 600;
  color: #FFD700;
}

.summary-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.2);
  margin: 1rem 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.total-row {
  font-weight: bold;
  font-size: 1.1rem;
  color: #FFD700;
}

/* Customer Support */
.customer-support {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
}

.customer-support h3 {
  margin-bottom: 1rem;
  color: var(--rwanda-yellow);
}

.customer-support p {
  margin-bottom: 1.5rem;
  line-height: 1.6;
  opacity: 0.9;
}

.support-info {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}

.support-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.75rem 1rem;
  border-radius: 8px;
}

.support-icon {
  font-size: 1.2rem;
  color: var(--rwanda-yellow);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .success-container {
    grid-template-columns: 1fr;
    gap: 0;
    border-radius: 15px;
  }
  
  .success-content {
    padding: 2rem;
  }
  
  .success-icon {
    font-size: 3rem;
  }
  
  .success-content h1 {
    font-size: 2rem;
  }
  
  .order-info-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
  
  .summary-sidebar {
    padding: 2rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .action-buttons .btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .success-content {
    padding: 1.5rem;
  }
  
  .success-icon {
    font-size: 2.5rem;
  }
  
  .success-content h1 {
    font-size: 1.5rem;
  }
  
  .order-details {
    padding: 1rem;
  }
  
  .step {
    gap: 0.75rem;
  }
  
  .step-icon {
    font-size: 1.5rem;
    min-width: 50px;
    height: 50px;
  }
  
  .summary-sidebar {
    padding: 1.5rem;
  }
  
  .summary-card {
    padding: 1rem;
  }
}
</style>
