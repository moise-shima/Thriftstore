import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const categories = ref<string[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  
  // Filter states
  const selectedCategory = ref<string>('')
  const searchQuery = ref<string>('')
  const priceRange = ref<{ min: number; max: number }>({ min: 0, max: 1000 })
  const sortBy = ref<string>('default')
  
  // Fetch all products
  const fetchProducts = async () => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await axios.get('https://fakestoreapi.com/products')
      products.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch products'
      console.error('Error fetching products:', err)
    } finally {
      isLoading.value = false
    }
  }
  
  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products/categories')
      categories.value = response.data
    } catch (err) {
      console.error('Error fetching categories:', err)
    }
  }
  
  // Fetch products by category
  const fetchProductsByCategory = async (category: string) => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/category/${category}`)
      products.value = response.data
    } catch (err) {
      error.value = 'Failed to fetch products for this category'
      console.error('Error fetching products by category:', err)
    } finally {
      isLoading.value = false
    }
  }
  
  // Get product by ID
  const getProductById = (id: number) => {
    return products.value.find(product => product.id === id)
  }
  
  // Filtered products
  const filteredProducts = computed(() => {
    let filtered = [...products.value]
    
    // Filter by category
    if (selectedCategory.value) {
      filtered = filtered.filter(product => product.category === selectedCategory.value)
    }
    
    // Filter by search query
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      )
    }
    
    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange.value.min && product.price <= priceRange.value.max
    )
    
    // Sort products
    switch (sortBy.value) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating.rate - a.rating.rate)
        break
      case 'name':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
    }
    
    return filtered
  })
  
  // Featured products (top rated)
  const featuredProducts = computed(() => {
    return [...products.value]
      .sort((a, b) => b.rating.rate - a.rating.rate)
      .slice(0, 8)
  })
  
  // Products by category for homepage
  const getProductsByCategory = (category: string, limit: number = 4) => {
    return products.value
      .filter(product => product.category === category)
      .slice(0, limit)
  }
  
  // Set filters
  const setCategory = (category: string) => {
    selectedCategory.value = category
  }
  
  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }
  
  const setPriceRange = (min: number, max: number) => {
    priceRange.value = { min, max }
  }
  
  const setSortBy = (sort: string) => {
    sortBy.value = sort
  }
  
  // Clear filters
  const clearFilters = () => {
    selectedCategory.value = ''
    searchQuery.value = ''
    priceRange.value = { min: 0, max: 1000 }
    sortBy.value = 'default'
  }
  
  // Initialize store
  const initProducts = async () => {
    await Promise.all([
      fetchProducts(),
      fetchCategories()
    ])
  }
  
  return {
    products,
    categories,
    isLoading,
    error,
    selectedCategory,
    searchQuery,
    priceRange,
    sortBy,
    filteredProducts,
    featuredProducts,
    fetchProducts,
    fetchProductsByCategory,
    getProductById,
    getProductsByCategory,
    setCategory,
    setSearchQuery,
    setPriceRange,
    setSortBy,
    clearFilters,
    initProducts
  }
})
