import axios from 'axios'

const API_BASE_URL = 'https://fakestoreapi.com'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('user')
    if (user) {
      const userData = JSON.parse(user)
      if (userData.token) {
        config.headers.Authorization = `Bearer ${userData.token}`
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Product API
export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id: number) => api.get(`/products/${id}`),
  getCategories: () => api.get('/products/categories'),
  getByCategory: (category: string) => api.get(`/products/category/${category}`),
  getLimited: (limit: number) => api.get(`/products?limit=${limit}`),
}

// User API (mock endpoints for demonstration)
export const userAPI = {
  login: (credentials: { email: string; password: string }) => {
    // Mock login - in real app this would be a real API call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (credentials.email && credentials.password) {
          resolve({
            data: {
              user: {
                id: 1,
                name: credentials.email.split('@')[0],
                email: credentials.email,
              },
              token: 'mock-jwt-token-' + Date.now(),
            },
          })
        } else {
          throw new Error('Invalid credentials')
        }
      }, 1000)
    })
  },
  
  register: (userData: { name: string; email: string; password: string }) => {
    // Mock registration
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            user: {
              id: Date.now(),
              name: userData.name,
              email: userData.email,
            },
            token: 'mock-jwt-token-' + Date.now(),
          },
        })
      }, 1000)
    })
  },
  
  getProfile: () => {
    // Mock getting user profile
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = localStorage.getItem('user')
        if (user) {
          resolve({ data: JSON.parse(user) })
        } else {
          throw new Error('User not found')
        }
      }, 500)
    })
  },
}

// Order API (mock endpoints)
export const orderAPI = {
  create: (orderData: any) => {
    // Mock order creation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            id: Date.now(),
            ...orderData,
            status: 'processing',
            createdAt: new Date().toISOString(),
          },
        })
      }, 1500)
    })
  },
  
  getUserOrders: () => {
    // Mock getting user orders
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]')
        resolve({ data: orders })
      }, 500)
    })
  },
  
  getById: (id: number) => {
    // Mock getting order by ID
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]')
        const order = orders.find((o: any) => o.id === id)
        if (order) {
          resolve({ data: order })
        } else {
          throw new Error('Order not found')
        }
      }, 500)
    })
  },
}

// Payment API (Stripe integration)
export const paymentAPI = {
  createPaymentIntent: (amount: number, currency: string = 'usd') => {
    // Mock payment intent creation
    // In real app, this would call your backend which creates a Stripe payment intent
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            clientSecret: 'pi_mock_' + Date.now() + '_secret_' + Date.now(),
            amount: amount * 100, // Stripe uses cents
            currency,
          },
        })
      }, 1000)
    })
  },
  
  confirmPayment: (paymentIntentId: string) => {
    // Mock payment confirmation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            status: 'succeeded',
            paymentIntentId,
          },
        })
      }, 2000)
    })
  },
}

export default api
