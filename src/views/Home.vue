<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Discover Tech Excellence in Rwanda</h1>
            <p class="hero-subtitle">Premium gadgets and electronics at unbeatable prices</p>
            <div class="hero-buttons">
              <router-link to="/products" class="btn btn-accent">Shop Now</router-link>
              <router-link to="/products" class="btn btn-outline">View Categories</router-link>
            </div>
          </div>
          <div class="hero-image">
            <img src="https://via.placeholder.com/600x400?text=Tech+Products" alt="Tech Products" />
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products">
      <div class="container">
        <h2 class="section-title">Featured Products</h2>
        <div v-if="productsStore.isLoading" class="loading-container">
          <LoadingSpinner message="Loading featured products..." />
        </div>
        <div v-else-if="productsStore.error" class="error-container">
          <p class="error-message">{{ productsStore.error }}</p>
          <button @click="productsStore.fetchProducts()" class="btn btn-primary">Retry</button>
        </div>
        <div v-else class="products-grid">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="categories">
      <div class="container">
        <h2 class="section-title">Shop by Category</h2>
        <div v-if="productsStore.isLoading" class="loading-container">
          <LoadingSpinner message="Loading categories..." size="small" />
        </div>
        <div v-else class="categories-grid">
          <router-link
            v-for="category in productsStore.categories"
            :key="category"
            :to="`/products/category/${category}`"
            class="category-card"
          >
            <div class="category-icon">
              {{ getCategoryIcon(category) }}
            </div>
            <h3>{{ formatCategoryName(category) }}</h3>
            <p>Explore our {{ category }} collection</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Special Offers -->
    <section class="special-offers">
      <div class="container">
        <h2 class="section-title">Special Offers</h2>
        <div class="offers-grid">
          <div class="offer-card">
            <div class="offer-badge">20% OFF</div>
            <h3>Electronics Sale</h3>
            <p>Get amazing deals on smartphones, laptops, and more</p>
            <router-link to="/products/category/electronics" class="btn btn-primary">Shop Now</router-link>
          </div>
          <div class="offer-card">
            <div class="offer-badge">FREE SHIPPING</div>
            <h3>Orders Over $50</h3>
            <p>Enjoy free delivery on all orders above $50</p>
            <router-link to="/products" class="btn btn-primary">Browse Products</router-link>
          </div>
          <div class="offer-card">
            <div class="offer-badge">NEW ARRIVALS</div>
            <h3>Fresh Collection</h3>
            <p>Check out the latest tech products in our store</p>
            <router-link to="/products" class="btn btn-primary">Discover More</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter">
      <div class="container">
        <div class="newsletter-content">
          <h2>Stay Updated</h2>
          <p>Subscribe to our newsletter for exclusive deals and new product updates</p>
          <form @submit.prevent="subscribeNewsletter" class="newsletter-form">
            <input
              v-model="email"
              type="email"
              placeholder="Enter your email"
              required
              class="newsletter-input"
            />
            <button type="submit" class="btn btn-primary" :disabled="isSubscribing">
              {{ isSubscribing ? 'Subscribing...' : 'Subscribe' }}
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProductsStore } from '../stores/products'
import ProductCard from '../components/ProductCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const productsStore = useProductsStore()
const email = ref('')
const isSubscribing = ref(false)

const featuredProducts = computed(() => productsStore.featuredProducts.slice(0, 8))

const formatCategoryName = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const getCategoryIcon = (category: string) => {
  const icons: { [key: string]: string } = {
    'electronics': '📱',
    'jewelery': '💎',
    "men's clothing": '👔',
    "women's clothing": '👗'
  }
  return icons[category] || '📦'
}

const subscribeNewsletter = async () => {
  isSubscribing.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    alert('Thank you for subscribing!')
    email.value = ''
  } catch (error) {
    alert('Subscription failed. Please try again.')
  } finally {
    isSubscribing.value = false
  }
}

onMounted(() => {
  if (productsStore.products.length === 0) {
    productsStore.initProducts()
  }
})
</script>

<style scoped>
.home {
  min-height: 100vh;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, var(--rwanda-blue) 0%, #0085c4 100%);
  color: var(--rwanda-white);
  padding: 5rem 0;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(229, 190, 1, 0.1) 50%, transparent 70%);
  pointer-events: none;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-text h1 {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  line-height: 1.2;
  color: var(--rwanda-white);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  font-weight: 800;
}

.hero-subtitle {
  font-size: 1.3rem;
  margin-bottom: 2rem;
  line-height: 1.6;
  color: var(--rwanda-yellow);
  font-weight: 500;
}

.hero-text p {
  font-size: 1.1rem;
  margin-bottom: 2rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
}

.hero-buttons {
  display: flex;
  gap: 1rem;
}

/* Section Styles */
.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: var(--rwanda-dark-blue);
  position: relative;
}

.section-title::after {
  content: '';
  display: block;
  width: 100px;
  height: 4px;
  background: var(--rwanda-yellow);
  margin: 1rem auto;
  border-radius: 2px;
}

/* Featured Products */
.featured-products {
  padding: 3rem 0;
  background: var(--rwanda-white);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.loading-container, .error-container {
  text-align: center;
  padding: 3rem;
}

.error-message {
  color: #dc3545;
  margin-bottom: 1rem;
}

/* Categories */
.categories {
  padding: 3rem 0;
  background: var(--rwanda-light-bg);
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
}

.category-card {
  background: var(--rwanda-white);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-top: 3px solid transparent;
}

.category-card:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  border-top-color: var(--rwanda-blue);
}

.category-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: var(--rwanda-blue);
}

.category-card h3 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: var(--rwanda-dark-blue);
}

.category-card p {
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
  opacity: 0.8;
}

/* Special Offers */
.special-offers {
  padding: 3rem 0;
  background: var(--rwanda-white);
}

.offers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.offer-card {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 161, 222, 0.15);
}

.offer-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: bold;
  font-size: 0.9rem;
  box-shadow: 0 2px 4px rgba(229, 190, 1, 0.3);
}

.offer-card h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--rwanda-yellow);
}

.offer-card p {
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.5;
}

/* Newsletter */
.newsletter {
  padding: 3rem 0;
  background: var(--rwanda-dark-blue);
  color: var(--rwanda-white);
}

.newsletter-content {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

.newsletter-content h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--rwanda-yellow);
}

.newsletter-content p {
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
}

.newsletter-form {
  display: flex;
  gap: 1rem;
}

.newsletter-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  color: var(--rwanda-dark-blue);
  background: rgba(255, 255, 255, 0.1);
}

.newsletter-input:focus {
  outline: none;
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .hero {
    padding: 2rem 0;
  }
  
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .hero-text h1 {
    font-size: 2.5rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
  
  .categories-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }
  
  .offers-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .newsletter-form {
    flex-direction: column;
    max-width: 300px;
  }
}

@media (max-width: 480px) {
  .hero-text h1 {
    font-size: 1.5rem;
  }
  
  .section-title {
    font-size: 1.5rem;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .newsletter-content h2 {
    font-size: 1.8rem;
  }
}
</style>
