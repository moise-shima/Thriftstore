<template>
  <header class="header" :class="{ 'header-scrolled': isScrolled }">
    <div class="container">
      <div class="header-content">
        <!-- Logo -->
        <router-link to="/" class="logo">
          <span class="logo-icon">🇷🇼</span>
          <h1>Kigali Tech Store</h1>
        </router-link>

        <!-- Navigation -->
        <nav class="nav">
          <ul class="nav-list">
            <li>
              <router-link to="/" class="nav-link">Home</router-link>
            </li>
            <li>
              <router-link to="/products" class="nav-link">Products</router-link>
            </li>
            <li>
              <router-link to="/cart" class="nav-link cart-link">
                🛒 Cart
                <span v-if="cartStore.itemCount > 0" class="cart-count">
                  {{ cartStore.itemCount }}
                </span>
              </router-link>
            </li>
            <li>
              <router-link to="/wishlist" class="nav-link wishlist-link">
                ❤️ Wishlist
                <span v-if="wishlistStore.itemCount > 0" class="wishlist-count">
                  {{ wishlistStore.itemCount }}
                </span>
              </router-link>
            </li>
            <li v-if="authStore.isAuthenticated">
              <router-link to="/profile" class="nav-link">
                👤 {{ authStore.user?.name }}
              </router-link>
            </li>
            <li v-if="!authStore.isAuthenticated">
              <router-link to="/login" class="nav-link login-btn">Login</router-link>
            </li>
            <li v-if="!authStore.isAuthenticated">
              <router-link to="/register" class="nav-link register-btn">Register</router-link>
            </li>
          </ul>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button
          @click="toggleMobileMenu"
          class="mobile-menu-toggle"
          aria-label="Toggle mobile menu"
        >
          ☰
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <div class="mobile-nav-list">
          <router-link @click="closeMobileMenu" to="/" class="mobile-nav-link">
            🏠 Home
          </router-link>
          <router-link @click="closeMobileMenu" to="/products" class="mobile-nav-link">
            📱 Products
          </router-link>
          <router-link @click="closeMobileMenu" to="/cart" class="mobile-nav-link">
            🛒 Cart
            <span v-if="cartStore.itemCount > 0" class="mobile-badge">({{ cartStore.itemCount }})</span>
          </router-link>
          <router-link @click="closeMobileMenu" to="/wishlist" class="mobile-nav-link">
            ❤️ Wishlist
            <span v-if="wishlistStore.itemCount > 0" class="mobile-badge">({{ wishlistStore.itemCount }})</span>
          </router-link>
          <div v-if="!authStore.isAuthenticated" class="mobile-auth">
            <router-link @click="closeMobileMenu" to="/login" class="mobile-nav-link login-btn">
              Login
            </router-link>
            <router-link @click="closeMobileMenu" to="/register" class="mobile-nav-link register-btn">
              Register
            </router-link>
          </div>
          <router-link v-else @click="closeMobileMenu" to="/profile" class="mobile-nav-link">
            👤 {{ authStore.user?.name }}
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useWishlistStore } from '../stores/wishlist'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const authStore = useAuthStore()

const searchQuery = ref('')
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({
      path: '/products',
      query: { search: searchQuery.value.trim() }
    })
    closeMobileMenu()
  }
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 10
}

onMounted(() => {
  cartStore.initCart()
  wishlistStore.initWishlist()
  authStore.initAuth()
  
  window.addEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.header {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  padding: 1rem 0;
  box-shadow: 0 2px 12px rgba(0, 161, 222, 0.15);
  position: sticky;
  top: 0;
  z-index: 1000;
  transition: all 0.2s ease;
}

.header-scrolled {
  box-shadow: 0 4px 20px rgba(0, 161, 222, 0.25);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.logo {
  text-decoration: none;
  color: var(--rwanda-white);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.2s ease;
}

.logo:hover {
  transform: scale(1.05);
}

.logo-icon {
  font-size: 1.8rem;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.logo h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--rwanda-white);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.nav {
  flex-shrink: 0;
}

.nav-list {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 1rem;
}

.nav-link {
  text-decoration: none;
  color: var(--rwanda-white);
  font-weight: 500;
  padding: 0.6rem 1.2rem;
  border-radius: 12px;
  transition: all 0.2s ease;
  position: relative;
  font-size: 0.95rem;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--rwanda-yellow);
  transform: translateX(-50%);
  transition: width 0.2s ease;
}

.nav-link:hover::after {
  width: 80%;
}

.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.router-link-active::after {
  width: 80%;
}

.cart-link, .wishlist-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
}

.cart-count, .wishlist-count {
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  font-size: 0.75rem;
  padding: 0.2rem 0.4rem;
  border-radius: 12px;
  font-weight: bold;
  min-width: 24px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(229, 190, 1, 0.3);
}

.login-btn {
  background: transparent;
  border: 2px solid var(--rwanda-white);
  color: var(--rwanda-white);
}

.login-btn:hover {
  background: var(--rwanda-white);
  color: var(--rwanda-blue);
}

.register-btn {
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  border: 2px solid var(--rwanda-yellow);
}

.register-btn:hover {
  background: #d4a801;
  border-color: #d4a801;
  transform: translateY(-1px);
}

.mobile-menu-toggle {
  display: none;
  background: none;
  border: none;
  color: var(--rwanda-white);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.mobile-menu-toggle:hover {
  background: rgba(255, 255, 255, 0.1);
}

.mobile-menu {
  display: none;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  background: var(--rwanda-blue);
}

.mobile-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--rwanda-white);
  font-weight: 500;
  padding: 1rem 1.2rem;
  border-radius: 12px;
  transition: all 0.2s ease;
  font-size: 1rem;
}

.mobile-nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(4px);
}

.mobile-auth {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-badge {
  background: var(--rwanda-yellow);
  color: var(--rwanda-dark-blue);
  font-size: 0.75rem;
  padding: 0.2rem 0.4rem;
  border-radius: 12px;
  font-weight: bold;
  min-width: 24px;
  text-align: center;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .header-content {
    gap: 1rem;
  }
  
  .nav {
    display: none;
  }
  
  .mobile-menu-toggle {
    display: block;
  }
  
  .mobile-menu {
    display: block;
  }
}

@media (max-width: 480px) {
  .logo h1 {
    font-size: 1.2rem;
  }
  
  .logo-icon {
    font-size: 1.5rem;
  }
  
  .nav-link {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
  
  .mobile-nav-link {
    padding: 0.8rem 1rem;
    font-size: 0.9rem;
  }
}
</style>
