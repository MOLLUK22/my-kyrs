<template>
  <div class="account-page container">
    <h1 class="section-title">
      <span v-if="isAdmin">Панель управления</span>
      <span v-else>Личный кабинет</span>
    </h1>
    
    <div v-if="!isAuth" class="not-auth">
      <p>Для доступа к личному кабинету необходимо войти</p>
      <router-link to="/auth" class="btn btn-primary">Войти</router-link>
      <router-link to="/auth?mode=register" class="btn btn-outline">Зарегистрироваться</router-link>
    </div>
    
    <div v-else class="account-grid">
      <!-- Боковое меню (разное для пользователя и админа) -->
      <div class="account-sidebar">
        <div class="user-info">
          <div class="user-avatar">
            {{ userAvatar }}
          </div>
          <div class="user-details">
            <h3>{{ userName }}</h3>
            <p>{{ userEmail }}</p>
            <span v-if="isAdmin" class="admin-badge">Администратор</span>
          </div>
        </div>
        
        <!-- Меню для обычного пользователя -->
        <ul v-if="!isAdmin" class="account-menu">
          <li>
            <router-link to="/account" :class="{ active: $route.path === '/account' }">
              📋 Профиль
            </router-link>
          </li>
          <li>
            <router-link to="/account/orders" :class="{ active: $route.path === '/account/orders' }">
              📦 Мои заказы
            </router-link>
          </li>
          <li>
            <router-link to="/favorites" :class="{ active: $route.path === '/favorites' }">
              ♡ Избранное
            </router-link>
          </li>
          <li>
            <a href="#" @click.prevent="logout">🚪 Выйти</a>
          </li>
        </ul>
        
        <!-- Меню для администратора -->
        <ul v-else class="account-menu admin-menu">
          <li>
            <router-link to="/account" :class="{ active: $route.path === '/account' }">
              👑 Админ-панель
            </router-link>
          </li>
          <li>
            <router-link to="/account/users" :class="{ active: $route.path === '/account/users' }">
              👥 Пользователи
            </router-link>
          </li>
          <li>
            <router-link to="/account/products" :class="{ active: $route.path === '/account/products' }">
              📦 Управление товарами
            </router-link>
          </li>
          <li>
            <router-link to="/account/orders-all" :class="{ active: $route.path === '/account/orders-all' }">
              🛒 Все заказы
            </router-link>
          </li>
          <li>
            <a href="#" @click.prevent="logout">🚪 Выйти</a>
          </li>
        </ul>
      </div>
      
      <!-- Контент -->
      <div class="account-content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useRouter } from 'vue-router'

const router = useRouter()
const { isAuth, isAdmin, user, userName, userEmail, userAvatar, logout } = useAuth()

const handleLogout = () => {
  logout()
  router.push('/')
}
</script>

<style scoped>
.account-page {
  padding: var(--spacing-xl) 0;
  min-height: 70vh;
}

.not-auth {
  text-align: center;
  padding: var(--spacing-xl) 0;
  max-width: 400px;
  margin: 0 auto;
}

.not-auth p {
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.not-auth .btn {
  margin: 0 var(--spacing-xs);
}

.account-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: var(--spacing-lg);
}

.account-sidebar {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  height: fit-content;
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
  margin-bottom: var(--spacing-lg);
}

.user-avatar {
  width: 60px;
  height: 60px;
  background: var(--bg-accent);
  border: 2px solid var(--warm-sand);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
}

.user-details h3 {
  margin-bottom: 4px;
  font-size: 1.1rem;
}

.user-details p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.admin-badge {
  display: inline-block;
  margin-top: 6px;
  padding: 2px 8px;
  background: rgba(255, 193, 7, 0.2);
  color: #ffc107;
  border-radius: var(--radius-full);
  font-size: 0.7rem;
  font-weight: 600;
}

.account-menu {
  list-style: none;
}

.account-menu li {
  margin-bottom: var(--spacing-xs);
}

.account-menu a {
  display: block;
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  transition: all var(--transition-fast);
  cursor: pointer;
}

.account-menu a:hover,
.account-menu a.active {
  background: var(--bg-accent);
  color: var(--warm-sand);
}

.admin-menu a {
  font-weight: 500;
}

.account-content {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  min-height: 500px;
}

@media (max-width: 768px) {
  .account-grid {
    grid-template-columns: 1fr;
  }
}
</style>