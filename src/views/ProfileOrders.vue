<template>
  <div class="profile-orders">
    <h2>My Orders</h2>
    
    <div v-if="orders.length === 0" class="no-orders">
      <div class="no-orders-content">
        <div class="no-orders-icon">📦</div>
        <h3>No Orders Yet</h3>
        <p>You haven't placed any orders yet. Start shopping to see your order history here.</p>
        <router-link to="/products" class="btn btn-primary">Start Shopping</router-link>
      </div>
    </div>
    
    <div v-else class="orders-list">
      <div class="orders-header">
        <p>{{ orders.length }} order(s) found</p>
        <div class="filter-options">
          <select v-model="statusFilter" class="filter-select">
            <option value="">All Orders</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>
      
      <div class="orders-grid">
        <div
          v-for="order in filteredOrders"
          :key="order.id"
          class="order-card"
        >
          <div class="order-header">
            <div class="order-info">
              <h3>Order #{{ formatOrderNumber(order.id) }}</h3>
              <p class="order-date">{{ formatDate(order.createdAt) }}</p>
            </div>
            <div class="order-status">
              <span :class="getStatusClass(order.status)">
                {{ formatStatus(order.status) }}
              </span>
            </div>
          </div>
          
          <div class="order-items">
            <div
              v-for="(item, index) in order.items.slice(0, 3)"
              :key="item.id"
              class="order-item"
            >
              <img :src="item.image" :alt="item.title" @error="handleImageError" />
              <div class="item-details">
                <h4>{{ item.title }}</h4>
                <p>{{ formatCategory(item.category) }}</p>
                <p>Qty: {{ item.quantity }}</p>
              </div>
              <div class="item-price">
                ${{ (item.price * item.quantity).toFixed(2) }}
              </div>
            </div>
            
            <div v-if="order.items.length > 3" class="more-items">
              +{{ order.items.length - 3 }} more item(s)
            </div>
          </div>
          
          <div class="order-footer">
            <div class="order-total">
              <span class="total-label">Total:</span>
              <span class="total-amount">${{ order.total.toFixed(2) }}</span>
            </div>
            <button @click="toggleOrderDetails(order.id)" class="btn btn-outline">
              {{ expandedOrders.includes(order.id) ? 'Hide Details' : 'View Details' }}
            </button>
          </div>
          
          <div v-if="expandedOrders.includes(order.id)" class="order-details-expanded">
            <div class="details-section">
              <h4>Shipping Information</h4>
              <div class="shipping-info">
                <p><strong>Name:</strong> {{ order.shippingInfo.firstName }} {{ order.shippingInfo.lastName }}</p>
                <p><strong>Email:</strong> {{ order.shippingInfo.email }}</p>
                <p><strong>Phone:</strong> {{ order.shippingInfo.phone }}</p>
                <p><strong>Address:</strong> {{ order.shippingInfo.address }}</p>
                <p><strong>City:</strong> {{ order.shippingInfo.city }}</p>
                <p v-if="order.shippingInfo.postalCode"><strong>Postal Code:</strong> {{ order.shippingInfo.postalCode }}</p>
                <p v-if="order.shippingInfo.deliveryNotes"><strong>Delivery Notes:</strong> {{ order.shippingInfo.deliveryNotes }}</p>
              </div>
            </div>
            
            <div class="details-section">
              <h4>Order Summary</h4>
              <div class="summary-details">
                <div class="summary-row">
                  <span>Subtotal ({{ order.items.length }} items):</span>
                  <span>${{ order.subtotal.toFixed(2) }}</span>
                </div>
                <div class="summary-row">
                  <span>Shipping:</span>
                  <span>{{ order.shippingCost > 0 ? `$${order.shippingCost.toFixed(2)}` : 'FREE' }}</span>
                </div>
                <div class="summary-row">
                  <span>Tax:</span>
                  <span>${{ order.tax.toFixed(2) }}</span>
                </div>
                <div class="summary-row total-row">
                  <span>Total:</span>
                  <span>${{ order.total.toFixed(2) }}</span>
                </div>
              </div>
            </div>
            
            <div class="order-actions">
              <button class="btn btn-outline">Track Order</button>
              <button class="btn btn-outline">Download Invoice</button>
              <button
                v-if="order.status === 'processing'"
                class="btn btn-secondary"
                @click="cancelOrder(order.id)"
              >
                Cancel Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const orders = ref<any[]>([])
const expandedOrders = ref<number[]>([])
const statusFilter = ref('')

const filteredOrders = computed(() => {
  if (!statusFilter.value) return orders.value
  return orders.value.filter(order => order.status === statusFilter.value)
})

const formatOrderNumber = (id: number) => {
  return `KTS${id.toString().padStart(8, '0')}`
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatStatus = (status: string) => {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

const getStatusClass = (status: string) => {
  const statusClasses: { [key: string]: string } = {
    'processing': 'status-processing',
    'shipped': 'status-shipped',
    'delivered': 'status-delivered',
    'cancelled': 'status-cancelled'
  }
  return statusClasses[status] || 'status-processing'
}

const formatCategory = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/60x60?text=No+Image'
}

const toggleOrderDetails = (orderId: number) => {
  const index = expandedOrders.value.indexOf(orderId)
  if (index > -1) {
    expandedOrders.value.splice(index, 1)
  } else {
    expandedOrders.value.push(orderId)
  }
}

const cancelOrder = async (orderId: number) => {
  if (confirm('Are you sure you want to cancel this order?')) {
    // Find and update the order
    const orderIndex = orders.value.findIndex(order => order.id === orderId)
    if (orderIndex > -1) {
      orders.value[orderIndex].status = 'cancelled'
      
      // Update localStorage
      const allOrders = JSON.parse(localStorage.getItem('orders') || '[]')
      const globalOrderIndex = allOrders.findIndex((order: any) => order.id === orderId)
      if (globalOrderIndex > -1) {
        allOrders[globalOrderIndex].status = 'cancelled'
        localStorage.setItem('orders', JSON.stringify(allOrders))
      }
      
      alert('Order cancelled successfully')
    }
  }
}

onMounted(() => {
  // Load orders from localStorage
  const storedOrders = localStorage.getItem('orders')
  if (storedOrders) {
    orders.value = JSON.parse(storedOrders)
  }
})
</script>

<style scoped>
.profile-orders h2 {
  margin-bottom: 2rem;
  color: #333;
  font-size: 1.8rem;
}

/* No Orders */
.no-orders {
  text-align: center;
  padding: 3rem;
  background: #f8f9fa;
  border-radius: 15px;
}

.no-orders-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.no-orders h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #333;
}

.no-orders p {
  color: #666;
  margin-bottom: 2rem;
}

/* Orders List */
.orders-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.orders-header p {
  color: #666;
  font-size: 1rem;
}

.filter-select {
  padding: 0.5rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 0.9rem;
  background: white;
}

.orders-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Order Card */
.order-card {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 15px;
  overflow: hidden;
  transition: box-shadow 0.3s ease;
}

.order-card:hover {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #f8f9fa;
}

.order-info h3 {
  margin: 0 0 0.25rem 0;
  color: #333;
  font-size: 1.1rem;
}

.order-date {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.order-status span {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.status-processing {
  background: #fff3cd;
  color: #856404;
}

.status-shipped {
  background: #cce5ff;
  color: #004085;
}

.status-delivered {
  background: #d4edda;
  color: #155724;
}

.status-cancelled {
  background: #f8d7da;
  color: #721c24;
}

/* Order Items */
.order-items {
  padding: 1.5rem;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.order-item:last-child {
  margin-bottom: 0;
}

.order-item img {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
}

.item-details {
  flex: 1;
}

.item-details h4 {
  margin: 0 0 0.25rem 0;
  color: #333;
  font-size: 0.9rem;
  line-height: 1.3;
}

.item-details p {
  margin: 0;
  color: #666;
  font-size: 0.8rem;
}

.item-price {
  font-weight: 600;
  color: #333;
}

.more-items {
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #f8f9fa;
}

/* Order Footer */
.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-top: 1px solid #f8f9fa;
}

.order-total {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.total-label {
  color: #666;
  font-size: 0.9rem;
}

.total-amount {
  font-weight: bold;
  font-size: 1.2rem;
  color: #006633;
}

/* Order Details Expanded */
.order-details-expanded {
  border-top: 1px solid #f8f9fa;
  background: #f8f9fa;
}

.details-section {
  padding: 1.5rem;
  border-bottom: 1px solid #e9ecef;
}

.details-section:last-child {
  border-bottom: none;
}

.details-section h4 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.1rem;
}

.shipping-info p {
  margin: 0.5rem 0;
  color: #666;
  font-size: 0.9rem;
}

.summary-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  color: #666;
  font-size: 0.9rem;
}

.total-row {
  font-weight: bold;
  color: #333;
  font-size: 1rem;
  padding-top: 0.5rem;
  border-top: 1px solid #e9ecef;
}

.order-actions {
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.order-actions .btn {
  flex: 1;
  min-width: 150px;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .orders-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .order-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .order-footer {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .order-actions {
    flex-direction: column;
  }
  
  .order-actions .btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .order-item {
    gap: 0.75rem;
  }
  
  .order-item img {
    width: 50px;
    height: 50px;
  }
  
  .item-details h4 {
    font-size: 0.8rem;
  }
  
  .item-details p {
    font-size: 0.7rem;
  }
  
  .order-total {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>
