<template>
  <div class="products-list">
    <!-- Filters Section -->
    <div class="filters-section">
      <div class="filters-container">
        <div class="filter-group">
          <label for="category-filter">Category:</label>
          <select id="category-filter" v-model="selectedCategory" @change="applyFilters" class="filter-select">
            <option value="">All Categories</option>
            <option v-for="category in productsStore.categories" :key="category" :value="category">
              {{ formatCategoryName(category) }}
            </option>
          </select>
        </div>
        <div class="filter-group">
          <label for="sort-filter">Sort by:</label>
          <select id="sort-filter" v-model="sortBy" @change="applyFilters" class="filter-select">
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="name">Name A-Z</option>
          </select>
        </div>
        <div class="filter-group">
          <label for="search-filter">Search:</label>
          <input
            id="search-filter"
            v-model="searchQuery"
            @input="debouncedSearch"
            type="text"
            placeholder="Search products..."
            class="search-input"
          />
        </div>
        <div class="price-filter">
          <label>Price Range:</label>
          <div class="price-inputs">
            <input
              v-model="priceRange.min"
              @input="applyFilters"
              type="number"
              placeholder="Min"
              min="0"
              class="price-input"
            />
            <span>-</span>
            <input
              v-model="priceRange.max"
              @input="applyFilters"
              type="number"
              placeholder="Max"
              min="0"
              class="price-input"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Results Info -->
    <div class="results-info">
      <p v-if="filteredProducts.length > 0">
        Showing {{ filteredProducts.length }} of {{ productsStore.products.length }} products
      </p>
      <p v-else-if="searchQuery || selectedCategory">
        No products found matching your criteria. 
        <button @click="clearFilters" class="btn-link">Clear filters</button>
      </p>
    </div>

    <!-- Products Grid -->
    <div v-if="productsStore.isLoading" class="loading-container">
      <LoadingSpinner message="Loading products..." />
    </div>
    <div v-else-if="productsStore.error" class="error-container">
      <p class="error-message">{{ productsStore.error }}</p>
      <button @click="productsStore.fetchProducts()" class="btn btn-primary">Retry</button>
    </div>
    <div v-else-if="filteredProducts.length === 0" class="no-products">
      <h3>No products found</h3>
      <p>Try adjusting your filters or search terms.</p>
      <button @click="clearFilters" class="btn btn-primary">Clear All Filters</button>
    </div>
    <div v-else class="products-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import ProductCard from '../components/ProductCard.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()

const selectedCategory = ref('')
const sortBy = ref('default')
const searchQuery = ref('')
const priceRange = ref({ min: 0, max: 1000 })
const searchTimeout = ref<NodeJS.Timeout>()

const filteredProducts = computed(() => productsStore.filteredProducts)

const formatCategoryName = (category: string) => {
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/'/g, '')
}

const applyFilters = () => {
  productsStore.setCategory(selectedCategory.value)
  productsStore.setSortBy(sortBy.value)
  productsStore.setSearchQuery(searchQuery.value)
  productsStore.setPriceRange(priceRange.value.min, priceRange.value.max)
  
  updateURL()
}

const clearFilters = () => {
  selectedCategory.value = ''
  sortBy.value = 'default'
  searchQuery.value = ''
  priceRange.value = { min: 0, max: 1000 }
  
  productsStore.clearFilters()
  updateURL()
}

const debouncedSearch = () => {
  clearTimeout(searchTimeout.value)
  searchTimeout.value = setTimeout(() => {
    applyFilters()
  }, 500)
}

const updateURL = () => {
  const query: any = {}
  
  if (selectedCategory.value) query.category = selectedCategory.value
  if (searchQuery.value) query.search = searchQuery.value
  if (sortBy.value !== 'default') query.sort = sortBy.value
  if (priceRange.value.min > 0) query.minPrice = priceRange.value.min
  if (priceRange.value.max < 1000) query.maxPrice = priceRange.value.max
  
  router.push({ path: route.path, query })
}

const loadFiltersFromURL = () => {
  const query = route.query
  
  if (query.category) {
    selectedCategory.value = query.category as string
  }
  
  if (query.search) {
    searchQuery.value = query.search as string
  }
  
  if (query.sort) {
    sortBy.value = query.sort as string
  }
  
  if (query.minPrice) {
    priceRange.value.min = Number(query.minPrice)
  }
  
  if (query.maxPrice) {
    priceRange.value.max = Number(query.maxPrice)
  }
  
  applyFilters()
}

// Watch for route changes
watch(() => route.query, () => {
  loadFiltersFromURL()
}, { immediate: true })

onMounted(async () => {
  await productsStore.initProducts()
  loadFiltersFromURL()
})
</script>

<style>
/* Section Styles */
.products-list {
  padding: 0;
  background: var(--rwanda-light-bg);
}

.filters-section {
  background: var(--rwanda-white);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
}

.filters-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: flex-start;
}

.filter-group {
  flex: 1;
  min-width: 250px;
}

.filter-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--rwanda-dark-blue);
}

.filter-select {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  background: var(--rwanda-white);
  color: var(--rwanda-dark-blue);
  transition: all 0.2s ease;
}

.filter-select:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

.price-filter {
  flex: 1;
  min-width: 300px;
}

.price-inputs {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.price-input {
  width: 100px;
  padding: 0.5rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  background: var(--rwanda-white);
  color: var(--rwanda-dark-blue);
  transition: all 0.2s ease;
}

.price-input:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

.search-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: none;
  outline: none;
  font-size: 1rem;
  color: var(--rwanda-dark-blue);
  background: var(--rwanda-white);
  transition: all 0.2s ease;
}

.search-input::placeholder {
  color: #999;
}

.search-input:focus {
  outline: none;
  border-color: var(--rwanda-blue);
  box-shadow: 0 0 0 3px var(--rwanda-blue);
}

/* Results Info */
.results-info {
  padding: 1rem;
  text-align: center;
}

.results-info p {
  margin: 0;
  color: var(--rwanda-dark-blue);
}

.btn-outline {
  background: transparent;
  color: var(--rwanda-blue);
  border: 2px solid var(--rwanda-blue);
  transition: all 0.2s ease;
}

.btn-outline:hover {
  background: var(--rwanda-blue);
  color: var(--rwanda-white);
  transform: translateY(-1px);
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

.products-grid .product-card {
  transform: scale(1);
  transition: all 0.2s ease;
}

.products-grid .product-card:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .filters-section {
    padding: 1.5rem;
  }
  
  .filters-container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .filter-group {
    min-width: 100%;
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1.5rem;
  }
  
  .products-grid .product-card {
    transform: scale(1);
  }
  
  .products-grid .product-card:hover {
    transform: scale(1.03);
  }
}

@media (max-width: 480px) {
  .filters-section {
    padding: 1rem;
  }
  
  .price-inputs {
    justify-content: center;
  }
  
  .price-inputs input {
    width: 70px;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
