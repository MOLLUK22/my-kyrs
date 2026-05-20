<template>
  <div class="site-wrapper">
    <header class="header">
      <div class="container header-container">
        <router-link to="/" class="logo">
          INK<span>TATTOO</span>
        </router-link>
        
        <nav class="nav">
          <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">Главная</router-link>
          <router-link to="/catalog" class="nav-link" :class="{ active: $route.path === '/catalog' }">Каталог</router-link>
          <router-link to="/brands" class="nav-link" :class="{ active: $route.path === '/brands' }">Бренды</router-link>
          <router-link to="/articles" class="nav-link" :class="{ active: $route.path === '/articles' }">Статьи</router-link>
          <router-link to="/contacts" class="nav-link" :class="{ active: $route.path === '/contacts' }">Контакты</router-link>
        </nav>
        
        <div class="user-actions">
          <router-link to="/favorites" class="icon-link">
            ♡ <span v-if="favoritesCount" class="fav-count">{{ favoritesCount }}</span>
          </router-link>
          <router-link to="/cart" class="icon-link">
            🛒 <span v-if="cartCount" class="cart-count">{{ cartCount }}</span>
          </router-link>
          <router-link v-if="!isAuth" to="/auth" class="btn btn-small">Войти</router-link>
          <router-link v-else to="/account" class="btn btn-small">Личный кабинет</router-link>
        </div>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-column">
            <h3>ИНФОРМАЦИЯ</h3>
            <ul>
              <li><router-link to="/about">О компании</router-link></li>
              <li><router-link to="/delivery">Доставка и оплата</router-link></li>
              <li><router-link to="/contacts">Контакты</router-link></li>
              <li><router-link to="/articles">Статьи</router-link></li>
              <li><router-link to="/brands">Бренды</router-link></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>ПОКУПАТЕЛЯМ</h3>
            <ul>
              <li><router-link to="/catalog">Каталог</router-link></li>
              <li><router-link to="/favorites">Избранное</router-link></li>
              <li><router-link to="/cart">Корзина</router-link></li>
              <li><router-link to="/account">Личный кабинет</router-link></li>
              <li><router-link to="/auth">Вход/Регистрация</router-link></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>ПРОДУКЦИЯ</h3>
            <ul>
              <li><router-link to="/catalog?category=machines">Тату машинки</router-link></li>
              <li><router-link to="/catalog?category=needles">Иглы</router-link></li>
              <li><router-link to="/catalog?category=pigments">Пигменты</router-link></li>
              <li><router-link to="/catalog?category=consumables">Расходные материалы</router-link></li>
              <li><router-link to="/catalog?category=accessories">Аксессуары</router-link></li>
            </ul>
          </div>
          
          <div class="footer-column">
            <h3>КОНТАКТЫ</h3>
            <ul>
              <li><a href="tel:+78002341272">+7 (800) 234-12-72</a></li>
              <li><a href="mailto:info@tattoo-shop.ru">info@tattoo-shop.ru</a></li>
              <li>Москва, м. Красносельская</li>
              <li>Пн-Пт: 10:00 - 20:00</li>
              <li>Сб-Вс: 10:00 - 18:00</li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>© 2026 INK TATTOO. Интернет-магазин тату товаров</p>
          <div class="payment-methods">
            <span>💳</span>
            <span>💰</span>
            <span>📱</span>
          </div>
          <div class="social-links">
            <a href="#" target="_blank">VK</a>
            <a href="#" target="_blank">TG</a>
            <a href="#" target="_blank">IG</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useAuth } from './composables/useAuth'
import { useCart } from './composables/useCart'
import { useFavorites } from './composables/useFavorites'

const { isAuth } = useAuth()
const { cartCount } = useCart()
const { favoritesCount } = useFavorites()
</script>