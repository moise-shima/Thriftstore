import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home.vue'),
    },
    {
      path: '/products',
      component: () => import('../views/ProductsLayout.vue'),
      children: [
        {
          path: '',
          component: () => import('../views/ProductsList.vue'),
        },
        {
          path: ':id',
          name: 'ProductDetail',
          component: () => import('../views/ProductDetail.vue'),
          props: true,
        },
        {
          path: 'category/:category',
          name: 'ProductsByCategory',
          component: () => import('../views/ProductsList.vue'),
          props: true,
        },
      ],
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/Cart.vue'),
    },
    {
      path: '/wishlist',
      name: 'wishlist',
      component: () => import('../views/Wishlist.vue'),
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('../views/Checkout.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/profile',
      component: () => import('../views/ProfileLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/profile/orders',
        },
        {
          path: 'orders',
          component: () => import('../views/ProfileOrders.vue'),
        },
        {
          path: 'wishlist',
          component: () => import('../views/ProfileWishlist.vue'),
        },
        {
          path: 'settings',
          component: () => import('../views/ProfileSettings.vue'),
        },
      ],
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/Register.vue'),
    },
    {
      path: '/order-success',
      name: 'order-success',
      component: () => import('../views/OrderSuccess.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue'),
    },
  ],
})

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router
