<template>
  <div class="catalog container">
    <h1 class="section-title">Каталог <span class="accent">товаров</span></h1>
    <SearchBar v-model="searchQuery" />
    <div v-if="filteredProducts.length" class="products-grid">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id" 
        :product="product" 
      />
    </div>
    <div v-else class="empty-state">
      <p>😕 Товары не найдены</p>
      <button @click="searchQuery = ''" class="btn btn-outline">Сбросить поиск</button>
    </div>
  </div>
</template>

<script setup>
import { useProducts } from '../composables/useProducts'
import SearchBar from '../components/SearchBar.vue'
import ProductCard from '../components/ProductCard.vue'

const { products: filteredProducts, searchQuery } = useProducts()
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: var(--spacing-xl) 0;
  font-size: 1.2rem;
}
</style>