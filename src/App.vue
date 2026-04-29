<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import { onMounted } from 'vue'
import { useCartStore } from './stores/cart'
import { useWishlistStore } from './stores/wishlist'
import { useAuthStore } from './stores/auth'
import { useProductsStore } from './stores/products'

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()
const productsStore = useProductsStore()

onMounted(async () => {
  // Initialize all stores
  cartStore.initCart()
  wishlistStore.initWishlist()
  authStore.initAuth()
  await productsStore.initProducts()
})
</script>

<template>
  <div id="app">
    <Header />
    <main class="main-content">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<style>
/* Rwanda Color System */
:root {
  --rwanda-blue: #00A1DE;
  --rwanda-yellow: #E5BE01;
  --rwanda-green: #20603D;
  --rwanda-dark-blue: #1A1A2E;
  --rwanda-light-bg: #F8FAFC;
  --rwanda-white: #FFFFFF;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #1A1A2E;
  background-color: #F8FAFC;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Global styles */
.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
  font-size: 0.95rem;
}

.btn-primary {
  background: var(--rwanda-green);
  color: var(--rwanda-white);
  box-shadow: 0 2px 8px rgba(32, 96, 61, 0.2);
}

.btn-primary:hover {
  background: #1a4d32;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(32, 96, 61, 0.3);
}

.btn-secondary {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  box-shadow: 0 2px 8px rgba(0, 161, 222, 0.2);
}

.btn-secondary:hover {
  background: #0085c4;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 161, 222, 0.3);
}

.btn-accent {
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  box-shadow: 0 2px 8px rgba(229, 190, 1, 0.2);
}

.btn-accent:hover {
  background: #d4a801;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(229, 190, 1, 0.3);
}

.btn-outline {
  background: transparent;
  color: var(--rwanda-blue);
  border: 2px solid var(--rwanda-blue);
}

.btn-outline:hover {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  transform: translateY(-1px);
}

.btn-outline-accent {
  background: transparent;
  color: var(--rwanda-yellow);
  border: 2px solid var(--rwanda-yellow);
}

.btn-outline-accent:hover {
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  transform: translateY(-1px);
}

.text-center {
  text-align: center;
}

.mb-1 { margin-bottom: 0.5rem; }
.mb-2 { margin-bottom: 1rem; }
.mb-3 { margin-bottom: 1.5rem; }
.mb-4 { margin-bottom: 2rem; }

.mt-1 { margin-top: 0.5rem; }
.mt-2 { margin-top: 1rem; }
.mt-3 { margin-top: 1.5rem; }
.mt-4 { margin-top: 2rem; }

.p-1 { padding: 0.5rem; }
.p-2 { padding: 1rem; }
.p-3 { padding: 1.5rem; }
.p-4 { padding: 2rem; }

/* Utility classes */
.text-primary { color: var(--rwanda-blue); }
.text-accent { color: var(--rwanda-yellow); }
.text-success { color: var(--rwanda-green); }
.text-dark { color: var(--rwanda-dark-blue); }
.text-secondary { color: #6c757d; }
.text-danger { color: #dc3545; }
.text-warning { color: #ffc107; }

.bg-primary { background-color: var(--rwanda-blue); }
.bg-accent { background-color: var(--rwanda-yellow); }
.bg-success { background-color: var(--rwanda-green); }
.bg-dark { background-color: var(--rwanda-dark-blue); }
.bg-light { background-color: var(--rwanda-light-bg); }
.bg-white { background-color: var(--rwanda-white); }

/* Card styles */
.card {
  background: var(--rwanda-white);
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

/* Form styles */
.form-input {
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.95rem;
  transition: all 0.2s ease;
  background: var(--rwanda-white);
  color: var(--rwanda-dark-blue);
}

.form-input:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px rgba(0, 161, 222, 0.1);
}

/* Responsive utilities */
@media (max-width: 768px) {
  .main-content {
    padding: 1rem 0;
  }
  
  .container {
    padding: 0 0.5rem;
  }
}
</style>
