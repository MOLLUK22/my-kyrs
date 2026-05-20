<!-- страница избранного -->
<template>
  <div class="favorites-page container">
    <h1 class="section-title">Избранное</h1>
    <p class="section-subtitle">Товары, которые вам понравились</p>
    
    <div v-if="favorites.length" class="favorites-grid">
      <div v-for="product in favorites" :key="product.id" class="favorite-card">
        <div class="favorite-image">
          <span>{{ product.icon || '🖤' }}</span>
        </div>
        <div class="favorite-info">
          <h3 class="favorite-title">{{ product.name }}</h3>
          <p class="favorite-category">{{ product.category }}</p>
          <div class="favorite-price">{{ formatPrice(product.price) }} ₽</div>
        </div>
        <div class="favorite-actions">
          <button class="btn btn-primary btn-small" @click="addToCart(product)">В корзину</button>
          <button class="icon-btn" @click="removeFromFavorites(product.id)" title="Удалить из избранного">
            ✕
          </button>
        </div>
      </div>
    </div>
    
    <div v-else class="favorites-empty">
      <span class="empty-icon">♡</span>
      <h2>В избранном пока пусто</h2>
      <p>Добавляйте товары в избранное, чтобы не потерять их</p>
      <router-link to="/catalog" class="btn btn-primary">Перейти в каталог</router-link>
    </div>

    <!-- Похожие товары -->
    <div v-if="favorites.length" class="similar-section">
      <h2 class="section-title">Вам также может понравиться</h2>
      <div class="products-grid">
        <div v-for="product in similarProducts" :key="product.id" class="product-card">
          <div class="product-image">
            <span>{{ product.icon }}</span>
          </div>
          <h3 class="product-title">{{ product.name }}</h3>
          <p class="product-category">{{ product.category }}</p>
          <div class="product-price">{{ formatPrice(product.price) }} ₽</div>
          <div class="product-actions">
            <button class="btn btn-primary btn-small" @click="addToCart(product)">В корзину</button>
            <button class="icon-btn" @click="toggleFavorite(product)" :class="{ active: isFavorite(product.id) }">
              ♡
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useFavorites } from '../composables/useFavorites'
import { useCart } from '../composables/useCart'

const { favorites, removeFromFavorites, toggleFavorite, isFavorite } = useFavorites()
const { addToCart } = useCart()

// Похожие товары (для примера)
const similarProducts = ref([
  { id: 7, name: 'Картриджи для машинки', price: 1800, category: 'Расходники', icon: '💉' },
  { id: 8, name: 'Трансферная бумага', price: 750, category: 'Расходники', icon: '📄' },
  { id: 9, name: 'Вазелин', price: 350, category: 'Уход', icon: '🧴' },
  { id: 10, name: 'Наконечники', price: 450, category: 'Расходники', icon: '🔧' }
])

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
</script>

<style scoped>
.favorites-page {
  padding: var(--spacing-xl) 0;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--spacing-md);
  margin: var(--spacing-lg) 0;
}

.favorite-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  transition: all var(--transition-normal);
}

.favorite-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}

.favorite-image {
  width: 80px;
  height: 80px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.favorite-image span {
  font-size: 2rem;
  opacity: 0.7;
}

.favorite-info {
  flex: 1;
}

.favorite-title {
  font-size: 1.1rem;
  margin-bottom: 4px;
  color: var(--warm-sand);
}

.favorite-category {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.favorite-price {
  font-weight: 600;
  color: var(--text-primary);
}

.favorite-actions {
  display: flex;
  gap: var(--spacing-xs);
  align-items: center;
}

.favorites-empty {
  text-align: center;
  padding: var(--spacing-xl) 0;
  max-width: 400px;
  margin: 0 auto;
}

.empty-icon {
  font-size: 5rem;
  display: block;
  margin-bottom: var(--spacing-md);
  opacity: 0.5;
}

.favorites-empty h2 {
  margin-bottom: var(--spacing-sm);
}

.favorites-empty p {
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
}

.similar-section {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-xl);
  border-top: 1px solid var(--border-color);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.product-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  transition: all var(--transition-normal);
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: var(--warm-sand);
  box-shadow: var(--shadow-md);
}

.product-image {
  width: 100%;
  height: 150px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-sm);
}

.product-image span {
  font-size: 2.5rem;
  opacity: 0.7;
}

.product-title {
  font-size: 1rem;
  margin-bottom: 4px;
}

.product-category {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.product-price {
  font-weight: 600;
  color: var(--warm-sand);
  margin-bottom: var(--spacing-sm);
}

.product-actions {
  display: flex;
  gap: var(--spacing-xs);
}

.icon-btn.active {
  background: var(--bg-accent);
  color: var(--warm-sand);
  border-color: var(--warm-sand);
}
</style>