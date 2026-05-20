<template>
  <div class="home-page">
    <!-- Баннер как на tattoomarket.ru -->
    <section class="hero-banner">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Интернет-магазин тату товаров</h1>
            <p>Продукция именитых брендов по доступным ценам – все это «INK TATTOO»!</p>
            <div class="hero-buttons">
              <router-link to="/catalog" class="btn btn-primary btn-large">Перейти в каталог</router-link>
              <router-link to="/brands" class="btn btn-outline btn-large">Все бренды</router-link>
            </div>
          </div>
          <div class="hero-image">
            <span>⚡</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Бренды -->
    <section class="brands-section">
      <div class="container">
        <div class="brands-grid">
          <div class="brand-item" v-for="brand in brands" :key="brand.name">
            <span>{{ brand.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Популярные товары -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Популярные товары</h2>
        <p class="section-subtitle">Хиты продаж среди наших клиентов</p>
        
        <div class="products-grid">
          <div v-for="product in popularProducts" :key="product.id" class="product-card">
            <div class="product-badge">Хит</div>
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
        
        <div class="text-center">
          <router-link to="/catalog" class="btn btn-outline">Смотреть все товары</router-link>
        </div>
      </div>
    </section>

    <!-- Статьи и новости -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Полезные статьи</h2>
        <p class="section-subtitle">Советы и рекомендации от профессионалов</p>
        
        <div class="articles-grid">
          <div v-for="article in articles" :key="article.id" class="article-card">
            <div class="article-image">
              <span>{{ article.icon }}</span>
            </div>
            <div class="article-content">
              <div class="article-date">{{ article.date }}</div>
              <h3 class="article-title">{{ article.title }}</h3>
              <p class="article-excerpt">{{ article.excerpt }}</p>
              <router-link :to="'/articles/' + article.id" class="read-more">
                Читать далее →
              </router-link>
            </div>
          </div>
        </div>
        
        <div class="text-center">
          <router-link to="/articles" class="btn btn-outline">Все статьи</router-link>
        </div>
      </div>
    </section>

    <!-- Информационный блок -->
    <section class="info-block">
      <div class="container">
        <h2 class="text-center">Интернет-магазин тату товаров «INK TATTOO»</h2>
        <p class="text-center">
          Продукция именитых брендов по доступным ценам – все это «ТатуМаркет»! 
          Мы работаем с 1999 года и являемся первым интернет-магазином в России 
          по татуировке и пирсингу. Дорожим своей репутацией и клиентурой.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCart } from '../composables/useCart'
import { useFavorites } from '../composables/useFavorites'

const { addToCart } = useCart()
const { toggleFavorite, isFavorite } = useFavorites()

// Данные для брендов
const brands = ref([
  { name: 'Eternal' },
  { name: 'Intenze' },
  { name: 'Kuro Sumi' },
  { name: 'Dynamic' },
  { name: 'Starbrite' },
  { name: 'World Famous' }
])

// Популярные товары
const popularProducts = ref([
  { id: 1, name: 'Тату-машинка Rotary', price: 8500, category: 'Оборудование', icon: '⚙️' },
  { id: 2, name: 'Набор игл (20 шт)', price: 1200, category: 'Расходники', icon: '🪡' },
  { id: 3, name: 'Пигмент черный 30мл', price: 900, category: 'Краски', icon: '🖋️' },
  { id: 4, name: 'Перчатки нитриловые', price: 600, category: 'Расходники', icon: '🧤' },
  { id: 5, name: 'Блок питания', price: 4500, category: 'Оборудование', icon: '⚡' },
  { id: 6, name: 'Педаль', price: 2500, category: 'Аксессуары', icon: '🦶' }
])

// Статьи
const articles = ref([
  { 
    id: 1, 
    title: 'Как выбрать первую тату-машинку',
    excerpt: 'Подробное руководство для начинающих мастеров',
    date: '15.03.2026',
    icon: '📖'
  },
  { 
    id: 2, 
    title: 'Уход за свежей татуировкой',
    excerpt: 'Советы по заживлению и сохранению яркости',
    date: '10.03.2026',
    icon: '💊'
  },
  { 
    id: 3, 
    title: 'Топ-5 брендов пигментов',
    excerpt: 'Обзор лучших производителей красок',
    date: '05.03.2026',
    icon: '🎨'
  }
])

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
</script>

<style scoped>
.text-center {
  text-align: center;
  margin-top: var(--spacing-lg);
}

.icon-btn.active {
  background: var(--bg-accent);
  color: var(--warm-sand);
  border-color: var(--warm-sand);
}
</style>