<template>
  <div class="not-found">
    <div class="container">
      <div class="not-found-content">
        <div class="error-animation">
          <div class="error-code">404</div>
          <div class="error-icon">🛍️</div>
        </div>
        
        <h1>Page Not Found</h1>
        <p>Oops! The page you're looking for doesn't exist or has been moved.</p>
        
        <div class="search-suggestions">
          <h3>What were you looking for?</h3>
          <div class="quick-links">
            <router-link to="/" class="quick-link">
              🏠 Home
            </router-link>
            <router-link to="/products" class="quick-link">
              📱 Products
            </router-link>
            <router-link to="/cart" class="quick-link">
              🛒 Shopping Cart
            </router-link>
            <router-link to="/wishlist" class="quick-link">
              ❤️ Wishlist
            </router-link>
            <router-link to="/profile" class="quick-link">
              👤 My Account
            </router-link>
          </div>
        </div>
        
        <div class="helpful-links">
          <h3>Helpful Links</h3>
          <div class="links-grid">
            <a href="#" class="help-link">
              <span class="link-icon">📞</span>
              <span>Contact Support</span>
            </a>
            <a href="#" class="help-link">
              <span class="link-icon">❓</span>
              <span>FAQ</span>
            </a>
            <a href="#" class="help-link">
              <span class="link-icon">📍</span>
              <span>Store Locator</span>
            </a>
            <a href="#" class="help-link">
              <span class="link-icon">📦</span>
              <span>Track Order</span>
            </a>
          </div>
        </div>
        
        <div class="action-buttons">
          <router-link to="/" class="btn btn-primary">
            🏠 Go to Homepage
          </router-link>
          <button @click="goBack" class="btn btn-outline">
            ⬅️ Go Back
          </button>
        </div>
        
        <div class="popular-products">
          <h3>Popular Products</h3>
          <div class="products-preview">
            <div v-for="product in popularProducts" :key="product.id" class="product-preview">
              <img :src="product.image" :alt="product.title" @error="handleImageError" />
              <h4>{{ truncateTitle(product.title) }}</h4>
              <p>${{ product.price.toFixed(2) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'

const router = useRouter()
const productsStore = useProductsStore()

const popularProducts = ref<any[]>([])

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://via.placeholder.com/150x150?text=No+Image'
}

const truncateTitle = (title: string) => {
  return title.length > 30 ? title.substring(0, 30) + '...' : title
}

const goBack = () => {
  router.go(-1)
}

onMounted(async () => {
  // Load some popular products for suggestions
  await productsStore.initProducts()
  popularProducts.value = productsStore.featuredProducts.slice(0, 4)
})
</script>

<style scoped>
.not-found {
  padding: 2rem 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--rwanda-light-bg);
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
  text-align: center;
}

.not-found-content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

/* Error Animation */
.error-animation {
  position: relative;
  margin-bottom: 2rem;
}

.error-code {
  font-size: 8rem;
  font-weight: bold;
  color: var(--rwanda-blue);
  opacity: 0.1;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
}

.error-icon {
  font-size: 6rem;
  position: relative;
  z-index: 2;
  color: var(--rwanda-yellow);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-20px);
  }
  60% {
    transform: translateY(-10px);
  }
}

.not-found-content h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: var(--rwanda-dark-blue);
  position: relative;
  z-index: 2;
}

.not-found-content > p {
  font-size: 1.2rem;
  color: var(--rwanda-dark-blue);
  margin-bottom: 1rem;
  position: relative;
  z-index: 2;
  opacity: 0.8;
}

/* Search Suggestions */
.search-suggestions h3,
.helpful-links h3,
.popular-products h3 {
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: var(--rwanda-dark-blue);
}

.quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}

.quick-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background: var(--rwanda-white);
  border-radius: 10px;
  text-decoration: none;
  color: var(--rwanda-dark-blue);
  font-weight: 500;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.quick-link:hover {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  transform: translateY(-1px);
}

/* Helpful Links */
.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
}

.help-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1.5rem;
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 15px;
  text-decoration: none;
  color: #333;
  transition: all 0.3s ease;
}

.help-link:hover {
  border-color: #006633;
  transform: translateY(-5px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.link-icon {
  font-size: 2rem;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

/* Popular Products */
.products-preview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
}

.product-preview {
  background: var(--rwanda-white);
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  cursor: pointer;
  text-decoration: none;
  color: var(--rwanda-dark-blue);
}

.product-preview:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
}

.product-preview img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.75rem;
}

.product-preview h4 {
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  color: var(--rwanda-dark-blue);
}

.product-preview p {
  font-size: 1rem;
  font-weight: bold;
  color: var(--rwanda-green);
  margin: 0;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .error-code {
    font-size: 6rem;
  }
  
  .error-icon {
    font-size: 4rem;
  }
  
  .not-found-content h1 {
    font-size: 2rem;
  }
  
  .not-found-content > p {
    font-size: 1rem;
  }
  
  .quick-links {
    gap: 0.75rem;
  }
  
  .quick-link {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
  
  .links-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
  
  .help-link {
    padding: 1rem;
  }
  
  .link-icon {
  font-size: 1.2rem;
  color: var(--rwanda-yellow);
}  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .action-buttons .btn {
    width: 100%;
    max-width: 300px;
  }
  
  .products-preview {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}

@media (max-width: 480px) {
  .error-code {
    font-size: 4rem;
  }
  
  .error-icon {
    font-size: 3rem;
  }
  
  .not-found-content h1 {
    font-size: 1.5rem;
  }
  
  .quick-links {
    flex-direction: column;
    align-items: center;
  }
  
  .quick-link {
    width: 100%;
    max-width: 250px;
    justify-content: center;
  }
  
  .links-grid {
    grid-template-columns: 1fr;
  }
  
  .products-preview {
    grid-template-columns: 1fr;
  }
}
</style>
