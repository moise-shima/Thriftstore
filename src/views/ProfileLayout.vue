<template>
  <div class="profile-layout">
    <div class="container">
      <div class="profile-header">
        <h1>My Account</h1>
        <p>Welcome back, {{ authStore.user?.name }}!</p>
      </div>
      
      <div class="profile-content">
        <!-- Profile Navigation -->
        <div class="profile-nav">
          <div class="user-info">
            <div class="user-avatar">
              {{ getUserInitials() }}
            </div>
            <div class="user-details">
              <h3>{{ authStore.user?.name }}</h3>
              <p>{{ authStore.user?.email }}</p>
            </div>
          </div>
          
          <nav class="nav-menu">
            <router-link
              to="/profile/orders"
              class="nav-item"
              :class="{ active: $route.path.includes('/orders') }"
            >
              📦 My Orders
            </router-link>
            <router-link
              to="/profile/wishlist"
              class="nav-item"
              :class="{ active: $route.path.includes('/wishlist') }"
            >
              ❤️ Wishlist
            </router-link>
            <router-link
              to="/profile/settings"
              class="nav-item"
              :class="{ active: $route.path.includes('/settings') }"
            >
              ⚙️ Account Settings
            </router-link>
          </nav>
          
          <div class="quick-actions">
            <button @click="authStore.logout" class="btn btn-outline logout-btn">
              🚪 Logout
            </button>
          </div>
        </div>
        
        <!-- Profile Content -->
        <div class="profile-main">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const getUserInitials = () => {
  if (!authStore.user?.name) return 'U'
  const names = authStore.user.name.split(' ')
  return names.map(name => name.charAt(0).toUpperCase()).join('').slice(0, 2)
}
</script>

<style scoped>
.profile-layout {
  padding: 2rem 0;
  min-height: 100vh;
  background: var(--rwanda-light-bg);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.profile-header {
  text-align: center;
  margin-bottom: 3rem;
}

.profile-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--rwanda-dark-blue);
}

.profile-header p {
  color: var(--rwanda-dark-blue);
  font-size: 1.1rem;
  opacity: 0.8;
}

.profile-content {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
}

/* Profile Navigation */
.profile-nav {
  background: var(--rwanda-white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  height: fit-content;
  position: sticky;
  top: 2rem;
  border-left: 4px solid var(--rwanda-yellow);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.user-avatar {
  width: 60px;
  height: 60px;
  background: var(--rwanda-blue);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--rwanda-white);
  font-size: 1.5rem;
  font-weight: bold;
}

.user-details h3 {
  margin: 0 0 0.25rem 0;
  color: var(--rwanda-dark-blue);
  font-size: 1.1rem;
}

.user-details p {
  margin: 0;
  color: var(--rwanda-dark-blue);
  font-size: 0.9rem;
  opacity: 0.8;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  color: var(--rwanda-dark-blue);
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-item:hover {
  background: var(--rwanda-light-bg);
  color: var(--rwanda-blue);
  transform: translateX(2px);
}

.nav-item.active {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
}

.quick-actions {
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
}

.logout-btn {
  width: 100%;
  justify-content: center;
}

.logout-btn:hover {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  transform: translateY(-1px);
}

/* Profile Main */
.profile-main {
  background: var(--rwanda-white);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  min-height: 500px;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .profile-content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .profile-nav {
    position: static;
    padding: 1.5rem;
  }
  
  .user-info {
    margin-bottom: 1.5rem;
  }
  
  .nav-menu {
    margin-bottom: 1.5rem;
  }
  
  .profile-main {
    padding: 1.5rem;
  }
}

@media (max-width: 480px) {
  .profile-header h1 {
    font-size: 2rem;
  }
  
  .profile-nav {
    padding: 1rem;
  }
  
  .user-avatar {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }
  
  .user-details h3 {
    font-size: 1rem;
  }
  
  .user-details p {
    font-size: 0.8rem;
  }
  
  .nav-item {
    padding: 0.6rem 0.8rem;
    font-size: 0.9rem;
  }
  
  .profile-main {
    padding: 1rem;
  }
}
</style>
