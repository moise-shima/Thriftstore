import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
  token: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  
  // Load user from localStorage on initialization
  const loadUser = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
  }
  
  // Save user to localStorage
  const saveUser = () => {
    if (user.value) {
      localStorage.setItem('user', JSON.stringify(user.value))
    } else {
      localStorage.removeItem('user')
    }
  }
  
  const initAuth = () => {
    loadUser()
  }
  
  const isAuthenticated = computed(() => !!user.value?.token)
  
  const login = async (email: string, password: string) => {
    isLoading.value = true
    
    try {
      // Mock authentication - in real app this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock successful login
      if (email && password) {
        user.value = {
          id: 1,
          name: email.split('@')[0],
          email: email,
          token: 'mock-jwt-token-' + Date.now()
        }
        saveUser()
        return { success: true }
      } else {
        throw new Error('Invalid credentials')
      }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Login failed' }
    } finally {
      isLoading.value = false
    }
  }
  
  const register = async (name: string, email: string, password: string) => {
    isLoading.value = true
    
    try {
      // Mock registration - in real app this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock successful registration
      user.value = {
        id: Date.now(),
        name: name,
        email: email,
        token: 'mock-jwt-token-' + Date.now()
      }
      saveUser()
      return { success: true }
    } catch (error) {
      return { success: false, error: error instanceof Error ? error.message : 'Registration failed' }
    } finally {
      isLoading.value = false
    }
  }
  
  const logout = () => {
    user.value = null
    saveUser()
  }
  
  return { 
    user, 
    isLoading,
    isAuthenticated, 
    login, 
    register, 
    logout,
    initAuth
  }
})
