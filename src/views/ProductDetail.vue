<template>
  <div class="product-detail">
    <div v-if="productsStore.isLoading" class="loading-container">
      <LoadingSpinner message="Loading product details..." />
    </div>
    
    <div v-else-if="!product" class="error-container">
      <h3>Product Not Found</h3>
      <p>The product you're looking for doesn't exist or has been removed.</p>
      <router-link to="/products" class="btn btn-primary">Back to Products</router-link>
    </div>
    
    <div v-else class="product-container">
      <div class="product-breadcrumb">
        <router-link to="/" class="breadcrumb-link">Home</router-link>
        <span class="breadcrumb-separator">/</span>
        <router-link to="/products" class="breadcrumb-link">Products</router-link>
        <span class="breadcrumb-separator">/</span>
        <router-link :to="`/products/category/${product.category}`" class="breadcrumb-link">
          {{ formatCategoryName(product.category) }}
        </router-link>
        <span class="breadcrumb-separator">/</span>
        <span class="current">{{ product.title }}</span>
      </div>

      <div class="product-content">
        <!-- Product Images -->
        <div class="product-images">
          <div class="main-image">
            <img 
              :src="product.image" 
              :alt="product.title"
              @error="handleImageError"
            />
          </div>
        </div>

        <!-- Product Info -->
        <div class="product-info">
          <h1 class="product-title">{{ product.title }}</h1>
          
          <div class="product-meta">
            <div class="rating">
              <div class="stars">
                <span v-for="star in 5" :key="star" class="star">
                  {{ star <= Math.round(product.rating.rate) ? '⭐' : '☆' }}
                </span>
              </div>
              <span class="rating-text">{{ product.rating.rate }} ({{ product.rating.count }} reviews)</span>
            </div>
            
            <div class="category">
              <span class="category-label">Category:</span>
              <router-link :to="`/products/category/${product.category}`" class="category-link">
                {{ formatCategoryName(product.category) }}
              </router-link>
            </div>
          </div>

          <div class="product-price">
            <span class="price">${{ product.price.toFixed(2) }}</span>
            <span class="price-info">Free shipping on orders over $50</span>
          </div>

          <div class="product-description">
            <h3>Description</h3>
            <p>{{ product.description }}</p>
          </div>

          <div class="product-actions">
            <button
              @click="addToCart"
              class="btn btn-primary add-to-cart-btn"
              :disabled="isAddingToCart"
            >
              <span v-if="isAddingToCart">🔄 Adding...</span>
              <span v-else>🛒 Add to Cart</span>
            </button>
            
            <button
              @click="toggleWishlist"
              class="btn btn-outline-accent wishlist-btn"
              :class="{ 'in-wishlist': isInWishlist }"
            >
              <span v-if="isInWishlist">❤️ In Wishlist</span>
              <span v-else>🤍 Add to Wishlist</span>
            </button>
          </div>

          <div class="product-features">
            <h3>Features & Benefits</h3>
            <ul>
              <li>✓ High-quality materials</li>
              <li>✓ Fast and reliable shipping</li>
              <li>✓ 30-day return policy</li>
              <li>✓ Customer support available</li>
              <li>✓ Secure payment processing</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <div class="related-products">
        <h2 class="section-title">Related Products</h2>
        <div class="products-grid">
          <ProductCard
            v-for="relatedProduct in relatedProducts"
            :key="relatedProduct.id"
            :product="relatedProduct"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import ProductCard from '../components/ProductCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

interface Props {
  id?: string
}

const props = defineProps<Props>()
const route = useRoute()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()

const isAddingToCart = ref(false)

const productId = computed(() => {
  return props.id || route.params.id as string
})

const product = computed(() => {
  return productsStore.getProductById(Number(productId.value))
})

const isInWishlist = computed(() => 
  product.value ? wishlistStore.isInWishlist(product.value.id) : false
)

const relatedProducts = computed(() => {
  if (!product.value) return []
  
  return productsStore.products
    .filter(p => p.category === product.value!.category && p.id !== product.value!.id)
    .slice(0, 4)
})

const formatCategoryName = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/400x400?text=No+Image'
}

const addToCart = async () => {
  if (!product.value) return
  
  isAddingToCart.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 500)) // Simulate loading
    cartStore.addToCart(product.value)
  } finally {
    isAddingToCart.value = false
  }
}

const toggleWishlist = () => {
  if (!product.value) return
  wishlistStore.toggleWishlist(product.value)
}

onMounted(async () => {
  if (productsStore.products.length === 0) {
    await productsStore.initProducts()
  }
  
  // Scroll to top
  window.scrollTo(0, 0)
})
</script>

<style scoped>
.product-detail {
  padding: 2rem 0;
}

.loading-container, .error-container {
  text-align: center;
  padding: 3rem;
}

.error-container h3 {
  color: #dc3545;
  margin-bottom: 1rem;
}

.error-container p {
  color: var(--rwanda-dark-blue);
  margin-bottom: 2rem;
}

.product-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Breadcrumb */
.product-breadcrumb {
  margin-bottom: 2rem;
  padding: 1rem;
  background: var(--rwanda-light-bg);
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
}

.breadcrumb-link {
  color: var(--rwanda-blue);
  text-decoration: none;
  transition: all 0.2s ease;
}

.breadcrumb-link:hover {
  color: var(--rwanda-yellow);
  transform: translateX(2px);
}

.breadcrumb-separator {
  color: var(--rwanda-dark-blue);
  opacity: 0.5;
}

.product-breadcrumb .current {
  color: var(--rwanda-dark-blue);
  font-weight: 500;
}

/* Product Content */
.product-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

.product-images {
  position: relative;
}

.main-image {
  background: var(--rwanda-light-bg);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 2px solid var(--rwanda-white);
}

.main-image img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.main-image:hover img {
  transform: scale(1.05);
}

/* Product Info */
.product-info {
  padding: 2rem;
}

.product-title {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--rwanda-dark-blue);
  line-height: 1.2;
}

.product-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-bottom: 2rem;
  align-items: center;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stars {
  display: flex;
  gap: 2px;
}

.star {
  font-size: 1rem;
  color: var(--rwanda-yellow);
}

.rating-text {
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  opacity: 0.8;
}

.category {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.category-label {
  font-weight: 500;
  color: var(--rwanda-dark-blue);
  opacity: 0.8;
}

.category-link {
  color: var(--rwanda-blue);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
}

.category-link:hover {
  color: var(--rwanda-yellow);
  transform: translateX(2px);
}

.product-price {
  margin-bottom: 2rem;
  display: flex;
  align-items: baseline;
  gap: 1rem;
}

.price {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--rwanda-blue);
}

.price-info {
  font-size: 0.9rem;
  color: var(--rwanda-dark-blue);
  background: var(--rwanda-green);
  color: var(--rwanda-white);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.product-description h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: var(--rwanda-dark-blue);
}

.product-description p {
  color: var(--rwanda-dark-blue);
  line-height: 1.6;
}

.product-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.add-to-cart-btn, .wishlist-btn {
  flex: 1;
  min-width: 200px;
  padding: 1rem;
  font-size: 1.1rem;
}

.wishlist-btn.in-wishlist {
  background: #ff4444;
  color: white;
  border-color: #ff4444;
}

.product-features {
  margin-top: 2rem;
}

.product-features h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--rwanda-dark-blue);
}

.product-features ul {
  list-style: none;
  padding: 0;
}

.product-features li {
  padding: 0.5rem 0;
  color: var(--rwanda-dark-blue);
  border-bottom: 1px solid rgba(0, 161, 222, 0.1);
  transition: all 0.2s ease;
}

.product-features li:hover {
  color: var(--rwanda-blue);
  transform: translateX(4px);
}

.product-features li:last-child {
  border-bottom: none;
}

.product-features li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--rwanda-yellow);
  font-weight: bold;
}

/* Related Products */
.related-products {
  margin-top: 3rem;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 2rem;
  color: var(--rwanda-dark-blue);
  text-align: center;
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 80px;
  height: 3px;
  background: var(--rwanda-yellow);
  margin: 1rem auto;
  border-radius: 2px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .product-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .main-image img {
    height: 400px;
  }
  
  .product-title {
    font-size: 1.5rem;
  }
  
  .price {
    font-size: 2rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 480px) {
  .product-container {
    padding: 0 0.5rem;
  }
  
  .product-content {
    padding: 1rem;
  }
  
  .product-breadcrumb {
    font-size: 0.8rem;
    flex-wrap: wrap;
  }
  
  .main-image {
    height: 250px;
  }
  
  .product-title {
    font-size: 1.3rem;
  }
  
  .price {
    font-size: 1.8rem;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
