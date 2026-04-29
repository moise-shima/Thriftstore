<template>
  <div class="wishlist">
    <div class="container">
      <h1>My Wishlist</h1>
      
      <div v-if="wishlistStore.items.length === 0" class="empty-wishlist">
        <div class="empty-wishlist-content">
          <div class="empty-wishlist-icon">❤️</div>
          <h2>Your wishlist is empty</h2>
          <p>Start adding products you love to keep track of them here.</p>
          <router-link to="/products" class="btn btn-primary">Browse Products</router-link>
        </div>
      </div>
      
      <div v-else class="wishlist-content">
        <div class="wishlist-header">
          <h2>{{ wishlistStore.itemCount }} items in your wishlist</h2>
          <button @click="clearWishlist" class="btn btn-outline">Clear Wishlist</button>
        </div>
        
        <div class="wishlist-items">
          <div v-for="item in wishlistStore.items" :key="item.id" class="wishlist-item">
            <div class="item-image">
              <img :src="item.image" :alt="item.title" @error="handleImageError" />
            </div>
            
            <div class="item-details">
              <router-link :to="`/products/${item.id}`" class="item-title">
                {{ item.title }}
              </router-link>
              <p class="item-category">{{ formatCategory(item.category) }}</p>
              <div class="item-price">
                <span class="price">${{ item.price.toFixed(2) }}</span>
              </div>
            </div>
            
            <div class="item-actions">
              <button
                @click="moveToCart(item)"
                class="btn btn-primary move-to-cart-btn"
              >
                🛒 Add to Cart
              </button>
              <button
                @click="removeFromWishlist(item.id)"
                class="btn btn-outline remove-btn"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
        
        <div class="wishlist-summary">
          <div class="summary-card">
            <h3>Wishlist Summary</h3>
            <div class="summary-stats">
              <div class="stat">
                <span class="stat-label">Total Items:</span>
                <span class="stat-value">{{ wishlistStore.itemCount }}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Total Value:</span>
                <span class="stat-value">${{ totalValue.toFixed(2) }}</span>
              </div>
              <div class="stat">
                <span class="stat-label">Average Price:</span>
                <span class="stat-value">${{ averagePrice.toFixed(2) }}</span>
              </div>
            </div>
            
            <div class="wishlist-actions">
              <router-link to="/products" class="btn btn-outline">Continue Shopping</router-link>
              <button @click="addAllToCart" class="btn btn-primary">Add All to Cart</button>
            </div>
          </div>
          
          <div class="wishlist-tips">
            <h4>💡 Wishlist Tips</h4>
            <ul>
              <li>Products in your wishlist are saved for future reference</li>
              <li>Check back for price drops and special offers</li>
              <li>Share your wishlist with friends and family</li>
              <li>Move items to cart when you're ready to purchase</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useWishlistStore } from '../stores/wishlist'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const wishlistStore = useWishlistStore()
const cartStore = useCartStore()

const totalValue = computed(() => {
  return wishlistStore.items.reduce((total, item) => total + item.price, 0)
})

const averagePrice = computed(() => {
  return wishlistStore.items.length > 0 ? totalValue.value / wishlistStore.items.length : 0
})

const formatCategory = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/120x120?text=No+Image'
}

const moveToCart = (item: any) => {
  wishlistStore.moveToCart(item, cartStore)
}

const removeFromWishlist = (itemId: number) => {
  wishlistStore.removeFromWishlist(itemId)
}

const clearWishlist = () => {
  if (confirm('Are you sure you want to clear your entire wishlist?')) {
    wishlistStore.clearWishlist()
  }
}

const addAllToCart = () => {
  const itemsToAdd = [...wishlistStore.items]
  itemsToAdd.forEach(item => {
    cartStore.addToCart(item)
  })
  wishlistStore.clearWishlist()
  
  if (itemsToAdd.length > 0) {
    alert(`Added ${itemsToAdd.length} items to your cart!`)
    router.push('/cart')
  }
}
</script>

<style scoped>
.wishlist {
  padding: 2rem 0;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
}

/* Empty Wishlist */
.empty-wishlist {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.empty-wishlist-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-wishlist h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #333;
}

.empty-wishlist p {
  color: #666;
  margin-bottom: 2rem;
}

/* Wishlist Content */
.wishlist-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
}

/* Wishlist Header */
.wishlist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding: 1rem;
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.wishlist-header h2 {
  margin: 0;
  color: #333;
}

/* Wishlist Items */
.wishlist-items {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.wishlist-item {
  display: grid;
  grid-template-columns: 120px 1fr auto;
  gap: 1.5rem;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #f8f9fa;
  transition: background-color 0.3s ease;
}

.wishlist-item:hover {
  background-color: #f8f9fa;
}

.wishlist-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 120px;
  height: 120px;
  overflow: hidden;
  border-radius: 10px;
  background: #f8f9fa;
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
  color: #333;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-title:hover {
  color: #006633;
}

.item-category {
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.item-price {
  margin-top: 0.5rem;
}

.price {
  font-size: 1.3rem;
  font-weight: bold;
  color: #006633;
}

.item-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 150px;
}

.move-to-cart-btn,
.remove-btn {
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  text-align: center;
}

/* Wishlist Summary */
.wishlist-summary {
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

.summary-card h3 {
  margin: 0 0 1.5rem 0;
  color: #333;
  font-size: 1.3rem;
}

.summary-stats {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.stat-label {
  color: #666;
  font-weight: 500;
}

.stat-value {
  color: #333;
  font-weight: bold;
  font-size: 1.1rem;
}

.wishlist-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.wishlist-tips {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.wishlist-tips h4 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.1rem;
}

.wishlist-tips ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.wishlist-tips li {
  color: #666;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  padding-left: 1.5rem;
  position: relative;
}

.wishlist-tips li::before {
  content: '💡';
  position: absolute;
  left: 0;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .wishlist-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .wishlist-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  
  .wishlist-item {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
    padding: 1rem;
  }
  
  .item-image {
    width: 80px;
    height: 80px;
  }
  
  .item-actions {
    grid-column: 1 / 3;
    flex-direction: row;
    min-width: auto;
  }
  
  .move-to-cart-btn,
  .remove-btn {
    flex: 1;
  }
  
  .wishlist-actions {
    flex-direction: row;
    gap: 1rem;
  }
  
  .wishlist-actions .btn {
    flex: 1;
  }
}

@media (max-width: 480px) {
  h1 {
    font-size: 2rem;
  }
  
  .wishlist-item {
    padding: 0.75rem;
  }
  
  .item-image {
    width: 60px;
    height: 60px;
  }
  
  .item-title {
    font-size: 1rem;
  }
  
  .price {
    font-size: 1.1rem;
  }
  
  .item-actions {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .wishlist-actions {
    flex-direction: column;
  }
  
  .wishlist-tips {
    padding: 1rem;
  }
}
</style>
