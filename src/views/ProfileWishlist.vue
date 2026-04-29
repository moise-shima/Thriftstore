<template>
  <div class="profile-wishlist">
    <h2>My Wishlist</h2>
    
    <div v-if="wishlistStore.items.length === 0" class="empty-wishlist">
      <div class="empty-wishlist-content">
        <div class="empty-wishlist-icon">❤️</div>
        <h3>Your Wishlist is Empty</h3>
        <p>Start adding products you love to keep track of them here.</p>
        <router-link to="/products" class="btn btn-primary">Browse Products</router-link>
      </div>
    </div>
    
    <div v-else class="wishlist-content">
      <div class="wishlist-header">
        <p>{{ wishlistStore.itemCount }} items in your wishlist</p>
        <button @click="clearWishlist" class="btn btn-outline">Clear Wishlist</button>
      </div>
      
      <div class="wishlist-grid">
        <div
          v-for="item in wishlistStore.items"
          :key="item.id"
          class="wishlist-item-card"
        >
          <div class="item-image">
            <img :src="item.image" :alt="item.title" @error="handleImageError" />
            <div class="item-actions">
              <button
                @click="removeFromWishlist(item.id)"
                class="remove-btn"
                aria-label="Remove from wishlist"
              >
                🗑️
              </button>
            </div>
          </div>
          
          <div class="item-details">
            <router-link :to="`/products/${item.id}`" class="item-title">
              {{ item.title }}
            </router-link>
            <p class="item-category">{{ formatCategory(item.category) }}</p>
            <div class="item-price">
              <span class="price">${{ item.price.toFixed(2) }}</span>
            </div>
            
            <div class="item-availability">
              <span class="availability-badge in-stock">In Stock</span>
            </div>
            
            <div class="item-actions-bottom">
              <button
                @click="moveToCart(item)"
                class="btn btn-primary add-to-cart-btn"
              >
                🛒 Add to Cart
              </button>
              <router-link
                :to="`/products/${item.id}`"
                class="btn btn-outline view-details-btn"
              >
                View Details
              </router-link>
            </div>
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
  img.src = 'https://via.placeholder.com/200x200?text=No+Image'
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
.profile-wishlist h2 {
  margin-bottom: 2rem;
  color: #333;
  font-size: 1.8rem;
}

/* Empty Wishlist */
.empty-wishlist {
  text-align: center;
  padding: 3rem;
  background: #f8f9fa;
  border-radius: 15px;
}

.empty-wishlist-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-wishlist h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #333;
}

.empty-wishlist p {
  color: #666;
  margin-bottom: 2rem;
}

/* Wishlist Content */
.wishlist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.wishlist-header p {
  color: #666;
  font-size: 1rem;
}

.wishlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

/* Wishlist Item Card */
.wishlist-item-card {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 15px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.wishlist-item-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.item-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #f8f9fa;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.wishlist-item-card:hover .item-image img {
  transform: scale(1.05);
}

.item-actions {
  position: absolute;
  top: 10px;
  right: 10px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.wishlist-item-card:hover .item-actions {
  opacity: 1;
}

.remove-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  background: rgba(220, 53, 69, 0.9);
  color: white;
  transition: all 0.3s ease;
}

.remove-btn:hover {
  background: #dc3545;
  transform: scale(1.1);
}

.item-details {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.item-title {
  color: #333;
  text-decoration: none;
  font-weight: 600;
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
  margin: 0.5rem 0;
}

.price {
  font-size: 1.5rem;
  font-weight: bold;
  color: #006633;
}

.item-availability {
  margin: 0.5rem 0;
}

.availability-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
}

.in-stock {
  background: #d4edda;
  color: #155724;
}

.item-actions-bottom {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.add-to-cart-btn,
.view-details-btn {
  padding: 0.75rem;
  font-size: 0.9rem;
  text-align: center;
  text-decoration: none;
}

/* Wishlist Summary */
.wishlist-summary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.summary-card {
  background: white;
  border: 1px solid #e9ecef;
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
  background: linear-gradient(135deg, #006633 0%, #004d26 100%);
  color: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.wishlist-tips h4 {
  margin: 0 0 1rem 0;
  color: #FFD700;
  font-size: 1.1rem;
}

.wishlist-tips ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.wishlist-tips li {
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.4;
}

.wishlist-tips li::before {
  content: '💡';
  position: absolute;
  left: 0;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .wishlist-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .wishlist-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
  
  .wishlist-summary {
    grid-template-columns: 1fr;
    gap: 1.5rem;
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
  .wishlist-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .item-image {
    height: 180px;
  }
  
  .item-details {
    padding: 1rem;
  }
  
  .price {
    font-size: 1.3rem;
  }
  
  .wishlist-actions {
    flex-direction: column;
  }
  
  .wishlist-tips {
    padding: 1rem;
  }
}
</style>
