import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface WishlistItem {
  id: number
  title: string
  price: number
  image: string
  category: string
}

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref<WishlistItem[]>([])
  
  // Load wishlist from localStorage on initialization
  const loadWishlist = () => {
    const savedWishlist = localStorage.getItem('wishlist')
    if (savedWishlist) {
      items.value = JSON.parse(savedWishlist)
    }
  }
  
  // Save wishlist to localStorage
  const saveWishlist = () => {
    localStorage.setItem('wishlist', JSON.stringify(items.value))
  }
  
  const initWishlist = () => {
    loadWishlist()
  }
  
  const itemCount = computed(() => items.value.length)
  
  const isInWishlist = (productId: number) => {
    return items.value.some(item => item.id === productId)
  }
  
  const toggleWishlist = (product: any) => {
    const existingIndex = items.value.findIndex(item => item.id === product.id)
    
    if (existingIndex > -1) {
      items.value.splice(existingIndex, 1)
    } else {
      items.value.push({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category
      })
    }
    
    saveWishlist()
  }
  
  const removeFromWishlist = (productId: number) => {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
      saveWishlist()
    }
  }
  
  const clearWishlist = () => {
    items.value = []
    saveWishlist()
  }
  
  const moveToCart = (product: any, cartStore: any) => {
    cartStore.addToCart(product)
    removeFromWishlist(product.id)
  }
  
  return { 
    items, 
    itemCount, 
    isInWishlist,
    toggleWishlist, 
    removeFromWishlist, 
    clearWishlist,
    moveToCart,
    initWishlist
  }
})
