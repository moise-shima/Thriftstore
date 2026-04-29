<template>
  <div class="products-layout">
    <div class="container">
      <div class="products-header">
        <h1>Products</h1>
        <p>Discover our wide range of tech products and accessories</p>
      </div>
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
// Layout component for products pages
</script>

<style scoped>
.products-layout {
  min-height: 100vh;
  padding: 2rem 0;
}

.products-header {
  text-align: center;
  margin-bottom: 3rem;
}

.products-header h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #333;
}

.products-header p {
  font-size: 1.1rem;
  color: #666;
}
</style>
