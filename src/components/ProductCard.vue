<template>
  <div class="product-card">
    <div class="product-image-container">
      <img 
        :src="product.image" 
        :alt="product.title"
        class="product-image"
        @error="handleImageError"
      />
      <div class="product-actions">
        <button
          @click="toggleWishlist"
          class="action-btn wishlist-btn"
          :class="{ 'in-wishlist': isInWishlist }"
          :aria-label="isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'"
        >
          ❤️
        </button>
      </div>
    </div>
    
    <div class="product-info">
      <router-link :to="`/products/${product.id}`" class="product-link">
        <h3 class="product-title">{{ product.title }}</h3>
      </router-link>
      
      <p class="product-category">{{ formatCategory(product.category) }}</p>
      
      <div class="product-rating">
        <div class="stars">
          <span v-for="star in 5" :key="star" class="star">
            {{ star <= Math.round(product.rating.rate) ? '⭐' : '☆' }}
          </span>
        </div>
        <span class="rating-text">({{ product.rating.count }})</span>
      </div>
      
      <div class="product-price">
        <span class="price">${{ product.price.toFixed(2) }}</span>
      </div>
      
      <div class="product-description">
        <p>{{ truncateDescription(product.description) }}</p>
      </div>
      
      <button
        @click="addToCart"
        class="add-to-cart-btn"
        :disabled="isLoading"
        aria-label="Add to cart"
      >
        <span v-if="isLoading">🔄 Adding...</span>
        <span v-else>🛒 Add to Cart</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import type { Product } from '../stores/products'

interface Props {
  product: Product
}

const props = defineProps<Props>()
const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const isLoading = ref(false)
const imageError = ref(false)

const isInWishlist = computed(() => 
  wishlistStore.isInWishlist(props.product.id)
)

const formatCategory = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const truncateDescription = (description: string) => {
  return description.length > 100 ? description.substring(0, 100) + '...' : description
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/300x300?text=No+Image'
  imageError.value = true
}

const addToCart = async () => {
  isLoading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 300)) // Simulate loading
    cartStore.addToCart(props.product)
  } finally {
    isLoading.value = false
  }
}

const toggleWishlist = () => {
  wishlistStore.toggleWishlist(props.product)
}
</script>

<style scoped>
.product-card {
  background: var(--rwanda-white);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-top: 3px solid transparent;
}

.product-card:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-top-color: var(--rwanda-blue);
}

.product-image-container {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  background: var(--rwanda-light-bg);
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-actions {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.action-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.action-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.wishlist-btn {
  background: rgba(255, 255, 255, 0.95);
}

.wishlist-btn.in-wishlist {
  background: var(--rwanda-green);
  color: var(--rwanda-white);
  box-shadow: 0 2px 8px rgba(32, 96, 61, 0.3);
}

.product-info {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-link {
  text-decoration: none;
  color: inherit;
}

.product-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
  color: var(--rwanda-dark-blue);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-category {
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  margin: 0 0 0.75rem 0;
  text-transform: capitalize;
  opacity: 0.8;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.stars {
  display: flex;
  gap: 2px;
}

.star {
  font-size: 0.9rem;
  color: var(--rwanda-yellow);
}

.rating-text {
  font-size: 0.8rem;
  color: var(--rwanda-dark-blue);
  opacity: 0.7;
}

.product-price {
  margin-bottom: 1rem;
}

.price {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--rwanda-blue);
}

.product-description {
  flex: 1;
  margin-bottom: 1rem;
}

.product-description p {
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  line-height: 1.5;
  margin: 0;
  opacity: 0.8;
}

.add-to-cart-btn {
  background: var(--rwanda-green);
  color: var(--rwanda-white);
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: 0 2px 8px rgba(32, 96, 61, 0.2);
}

.add-to-cart-btn:hover:not(:disabled) {
  background: #1a4d32;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(32, 96, 61, 0.3);
}

.add-to-cart-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .product-card {
    margin-bottom: 1rem;
  }
  
  .product-image-container {
    height: 200px;
  }
  
  .product-info {
    padding: 1rem;
  }
  
  .product-title {
    font-size: 1rem;
  }
  
  .price {
    font-size: 1.3rem;
  }
}

@media (max-width: 480px) {
  .product-image-container {
    height: 180px;
  }
  
  .product-info {
    padding: 0.75rem;
  }
  
  .product-title {
    font-size: 0.9rem;
  }
  
  .add-to-cart-btn {
    padding: 0.6rem 1rem;
    font-size: 0.9rem;
  }
}
</style>
