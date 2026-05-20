<template>
  <div class="admin-page">
    <div class="container">
      <h1 class="section-title">Панель <span class="accent">администратора</span></h1>
      
      <!-- Проверка авторизации -->
      <div v-if="!isAuth" class="auth-warning">
        <span class="warning-icon">🔒</span>
        <h2>Необходима авторизация</h2>
        <p>Для доступа к панели администратора войдите в систему</p>
        <router-link to="/auth" class="btn btn-primary">Войти</router-link>
      </div>
      
      <div v-else-if="!isAdmin" class="auth-warning">
        <span class="warning-icon">⛔</span>
        <h2>Доступ запрещён</h2>
        <p>У вас нет прав администратора</p>
        <router-link to="/" class="btn btn-primary">На главную</router-link>
      </div>
      
      <!-- Админ-панель -->
      <div v-else class="admin-dashboard">
        <!-- Вкладки -->
        <div class="admin-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            class="tab-btn"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            <span class="tab-icon">{{ tab.icon }}</span>
            {{ tab.name }}
          </button>
        </div>
        
        <!-- Статистика -->
        <div v-if="activeTab === 'stats'" class="tab-content">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon">📦</div>
              <div class="stat-info">
                <span class="stat-value">{{ stats.total }}</span>
                <span class="stat-label">Всего товаров</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">✅</div>
              <div class="stat-info">
                <span class="stat-value">{{ stats.inStock }}</span>
                <span class="stat-label">В наличии</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">❌</div>
              <div class="stat-info">
                <span class="stat-value">{{ stats.outOfStock }}</span>
                <span class="stat-label">Нет в наличии</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">🏷️</div>
              <div class="stat-info">
                <span class="stat-value">{{ stats.categories }}</span>
                <span class="stat-label">Категорий</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">💰</div>
              <div class="stat-info">
                <span class="stat-value">{{ formatPrice(stats.totalValue) }} ₽</span>
                <span class="stat-label">Общая стоимость</span>
              </div>
            </div>
          </div>
          
          <!-- Последние добавленные товары -->
          <div class="admin-section">
            <h2>Последние добавленные товары</h2>
            <div class="recent-products">
              <div v-for="product in recentProducts" :key="product.id" class="recent-item">
                <span class="recent-icon">{{ product.image || '📦' }}</span>
                <div class="recent-info">
                  <strong>{{ product.name }}</strong>
                  <span>{{ product.category }}</span>
                </div>
                <span class="recent-price">{{ formatPrice(product.price) }} ₽</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Управление товарами -->
        <div v-if="activeTab === 'products'" class="tab-content">
          <div class="admin-actions">
            <button class="btn btn-primary" @click="openAddModal">
              ➕ Добавить товар
            </button>
            <div class="search-filter">
              <input 
                type="text" 
                placeholder="🔍 Поиск товаров..." 
                v-model="searchQuery"
                class="search-input"
              >
              <select v-model="categoryFilter" class="category-filter">
                <option value="">Все категории</option>
                <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
              </select>
            </div>
          </div>
          
          <div class="products-table-wrapper">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Товар</th>
                  <th>Категория</th>
                  <th>Цена</th>
                  <th>Статус</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in filteredAdminProducts" :key="product.id">
                  <td>#{{ product.id }}</td>
                  <td class="product-cell">
                    <span class="product-icon">{{ product.image || '📦' }}</span>
                    <div>
                      <strong>{{ product.name }}</strong>
                      <p class="product-desc-preview">{{ product.description?.slice(0, 50) }}...</p>
                    </div>
                  </td>
                  <td><span class="category-badge">{{ product.category }}</span></td>
                  <td class="price-cell">{{ formatPrice(product.price) }} ₽</td>
                  <td>
                    <button 
                      class="stock-toggle" 
                      :class="{ inStock: product.inStock, outStock: !product.inStock }"
                      @click="toggleStock(product.id)"
                    >
                      {{ product.inStock ? 'В наличии' : 'Нет в наличии' }}
                    </button>
                  </td>
                  <td class="actions-cell">
                    <button class="action-btn edit" @click="openEditModal(product)" title="Редактировать">✏️</button>
                    <button class="action-btn delete" @click="confirmDelete(product)" title="Удалить">🗑️</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div v-if="filteredAdminProducts.length === 0" class="empty-state">
            <p>Товары не найдены</p>
          </div>
        </div>
        
        <!-- Заказы -->
        <div v-if="activeTab === 'orders'" class="tab-content">
          <div class="admin-section">
            <h2>Заказы клиентов</h2>
            <div class="orders-list">
              <div v-for="order in orders" :key="order.id" class="order-card-admin">
                <div class="order-header">
                  <div class="order-number">Заказ #{{ order.id }}</div>
                  <div class="order-date">{{ order.date }}</div>
                  <select v-model="order.status" class="status-select" :class="order.status">
                    <option value="Новый">Новый</option>
                    <option value="В обработке">В обработке</option>
                    <option value="Оплачен">Оплачен</option>
                    <option value="Отправлен">Отправлен</option>
                    <option value="Доставлен">Доставлен</option>
                    <option value="Отменён">Отменён</option>
                  </select>
                </div>
                <div class="order-customer">
                  <span>👤 {{ order.customer }}</span>
                  <span>📞 {{ order.phone }}</span>
                  <span>📧 {{ order.email }}</span>
                </div>
                <div class="order-items-preview">
                  <div v-for="item in order.items.slice(0, 3)" :key="item.id" class="order-item-preview">
                    {{ item.name }} x{{ item.quantity }}
                  </div>
                  <span v-if="order.items.length > 3" class="more-items">+ ещё {{ order.items.length - 3 }}</span>
                </div>
                <div class="order-footer">
                  <span class="order-total">{{ formatPrice(order.total) }} ₽</span>
                  <button class="btn btn-small">Подробнее</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Пользователи -->
        <div v-if="activeTab === 'users'" class="tab-content">
          <div class="admin-section">
            <h2>Пользователи</h2>
            <table class="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Имя</th>
                  <th>Email</th>
                  <th>Роль</th>
                  <th>Дата регистрации</th>
                  <th>Действия</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in allUsers" :key="user.id">
                  <td>#{{ user.id }}</td>
                  <td>{{ user.name }}</td>
                  <td>{{ user.email }}</td>
                  <td><span class="role-badge" :class="user.role">{{ user.role === 'admin' ? 'Админ' : 'Пользователь' }}</span></td>
                  <td>{{ formatDate(user.createdAt) }}</td>
                  <td>
                    <button class="action-btn delete" @click="deleteUser(user.id)">🗑️</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Модальное окно добавления/редактирования товара -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ editingProduct ? 'Редактировать товар' : 'Добавить товар' }}</h2>
          <button class="modal-close" @click="closeModal">✕</button>
        </div>
        
        <form @submit.prevent="saveProduct" class="modal-form">
          <div class="form-group">
            <label>Название товара *</label>
            <input type="text" v-model="productForm.name" required>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Цена (₽) *</label>
              <input type="number" v-model="productForm.price" required min="0">
            </div>
            <div class="form-group">
              <label>Категория *</label>
              <select v-model="productForm.category" required>
                <option value="">Выберите категорию</option>
                <option value="Оборудование">Оборудование</option>
                <option value="Расходники">Расходники</option>
                <option value="Краски">Краски</option>
                <option value="Аксессуары">Аксессуары</option>
                <option value="Уход">Уход</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label>Иконка (эмодзи)</label>
            <input type="text" v-model="productForm.image" placeholder="⚙️" maxlength="2">
            <small>Введите эмодзи для товара, например: ⚙️, 🪡, 🎨</small>
          </div>
          
          <div class="form-group">
            <label>Описание</label>
            <textarea v-model="productForm.description" rows="4" placeholder="Подробное описание товара..."></textarea>
          </div>
          
          <div class="form-group checkbox">
            <input type="checkbox" id="inStock" v-model="productForm.inStock">
            <label for="inStock">Товар в наличии</label>
          </div>
          
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" @click="closeModal">Отмена</button>
            <button type="submit" class="btn btn-primary">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useProducts } from '../composables/useProducts'

const { isAuth, isAdmin, user } = useAuth()
const { 
  allProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  toggleStock, 
  getStats,
  categories
} = useProducts()

// Состояние
const activeTab = ref('stats')
const searchQuery = ref('')
const categoryFilter = ref('')
const showModal = ref(false)
const editingProduct = ref(null)

const tabs = ref([
  { id: 'stats', name: 'Статистика', icon: '📊' },
  { id: 'products', name: 'Товары', icon: '📦' },
  { id: 'orders', name: 'Заказы', icon: '🛒' },
  { id: 'users', name: 'Пользователи', icon: '👥' }
])

// Форма товара
const productForm = ref({
  name: '',
  price: '',
  category: '',
  image: '📦',
  description: '',
  inStock: true
})

// Статистика
const stats = computed(() => getStats.value)

// Последние товары
const recentProducts = computed(() => {
  return [...allProducts.value]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)
})

// Фильтрованные товары для админки
const filteredAdminProducts = computed(() => {
  let result = allProducts.value
  
  if (categoryFilter.value) {
    result = result.filter(p => p.category === categoryFilter.value)
  }
  
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description?.toLowerCase().includes(q)
    )
  }
  
  return result
})

// Заказы (временные данные, потом можно подключить реальные)
const orders = ref([
  {
    id: 1001,
    date: '15.03.2026',
    customer: 'Иван Петров',
    phone: '+7 (999) 123-45-67',
    email: 'ivan@mail.ru',
    status: 'Новый',
    items: [
      { id: 1, name: 'Тату-машинка Rotary', price: 8500, quantity: 1 },
      { id: 2, name: 'Набор игл (20 шт)', price: 1200, quantity: 2 }
    ],
    total: 10900
  },
  {
    id: 1002,
    date: '14.03.2026',
    customer: 'Мария Смирнова',
    phone: '+7 (999) 234-56-78',
    email: 'maria@mail.ru',
    status: 'В обработке',
    items: [
      { id: 3, name: 'Пигмент черный 30мл', price: 900, quantity: 3 }
    ],
    total: 2700
  },
  {
    id: 1003,
    date: '13.03.2026',
    customer: 'Алексей Иванов',
    phone: '+7 (999) 345-67-89',
    email: 'alex@mail.ru',
    status: 'Оплачен',
    items: [
      { id: 4, name: 'Перчатки нитриловые', price: 600, quantity: 5 }
    ],
    total: 3000
  }
])

// Пользователи
const allUsers = ref([
  { id: 1, name: 'Администратор', email: 'admin@tattoo.ru', role: 'admin', createdAt: '2024-01-01' },
  { id: 2, name: 'Иван Петров', email: 'ivan@mail.ru', role: 'user', createdAt: '2026-01-15' },
  { id: 3, name: 'Мария Смирнова', email: 'maria@mail.ru', role: 'user', createdAt: '2026-02-01' }
])

// Форматирование
const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('ru-RU')
}

// Методы для товаров
const openAddModal = () => {
  editingProduct.value = null
  productForm.value = {
    name: '',
    price: '',
    category: '',
    image: '📦',
    description: '',
    inStock: true
  }
  showModal.value = true
}

const openEditModal = (product) => {
  editingProduct.value = product
  productForm.value = {
    name: product.name,
    price: product.price,
    category: product.category,
    image: product.image || '📦',
    description: product.description || '',
    inStock: product.inStock
  }
  showModal.value = true
}

const saveProduct = () => {
  if (!productForm.value.name || !productForm.value.price || !productForm.value.category) {
    alert('Заполните обязательные поля')
    return
  }
  
  const productData = {
    name: productForm.value.name,
    price: Number(productForm.value.price),
    category: productForm.value.category,
    image: productForm.value.image || '📦',
    description: productForm.value.description,
    inStock: productForm.value.inStock
  }
  
  if (editingProduct.value) {
    updateProduct(editingProduct.value.id, productData)
  } else {
    addProduct(productData)
  }
  
  closeModal()
}

const confirmDelete = (product) => {
  if (confirm(`Удалить товар "${product.name}"?`)) {
    deleteProduct(product.id)
  }
}

const deleteUser = (userId) => {
  if (confirm('Удалить пользователя?')) {
    allUsers.value = allUsers.value.filter(u => u.id !== userId)
  }
}

const closeModal = () => {
  showModal.value = false
  editingProduct.value = null
}
</script>

<style scoped>
.admin-page {
  padding: var(--spacing-xl) 0;
  min-height: 70vh;
}

.auth-warning {
  text-align: center;
  padding: var(--spacing-xl);
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  max-width: 500px;
  margin: 0 auto;
}

.warning-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: var(--spacing-md);
}

.auth-warning h2 {
  margin-bottom: var(--spacing-sm);
}

.auth-warning p {
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
}

/* Вкладки */
.admin-tabs {
  display: flex;
  gap: var(--spacing-xs);
  background: var(--bg-secondary);
  padding: var(--spacing-xs);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.tab-btn {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  color: var(--text-primary);
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  transition: all var(--transition-fast);
}

.tab-icon {
  font-size: 1.2rem;
}

.tab-btn:hover {
  background: var(--bg-accent);
}

.tab-btn.active {
  background: var(--bg-accent);
  color: var(--warm-sand);
}

/* Статистика */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
}

.stat-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.stat-icon {
  font-size: 2.5rem;
  background: var(--bg-primary);
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--warm-sand);
}

.stat-label {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Админ действия */
.admin-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.search-filter {
  display: flex;
  gap: var(--spacing-sm);
}

.search-input,
.category-filter {
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.95rem;
}

.search-input {
  width: 250px;
}

/* Таблица товаров */
.products-table-wrapper {
  overflow-x: auto;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.admin-table th,
.admin-table td {
  padding: var(--spacing-sm);
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.admin-table th {
  background: var(--bg-primary);
  color: var(--warm-sand);
  font-weight: 600;
}

.product-cell {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.product-icon {
  font-size: 1.5rem;
}

.product-desc-preview {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0;
}

.category-badge {
  background: var(--bg-primary);
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
}

.price-cell {
  font-weight: 600;
  color: var(--warm-sand);
}

.stock-toggle {
  padding: 4px 12px;
  border: none;
  border-radius: var(--radius-full);
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all var(--transition-fast);
}

.stock-toggle.inStock {
  background: rgba(76, 175, 80, 0.2);
  color: #4caf50;
  border: 1px solid #4caf50;
}

.stock-toggle.outStock {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}

.actions-cell {
  display: flex;
  gap: var(--spacing-xs);
}

.action-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 1rem;
  transition: all var(--transition-fast);
}

.action-btn.edit {
  background: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.action-btn.edit:hover {
  background: var(--bg-accent);
  color: var(--warm-sand);
  border-color: var(--warm-sand);
}

.action-btn.delete {
  background: rgba(244, 67, 54, 0.2);
  color: #f44336;
  border: 1px solid #f44336;
}

.action-btn.delete:hover {
  background: #f44336;
  color: white;
}

/* Заказы */
.order-card-admin {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-sm);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-sm);
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--border-color);
}

.order-number {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--warm-sand);
}

.order-date {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.status-select {
  padding: 4px 8px;
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  border: 1px solid;
  background: var(--bg-primary);
  cursor: pointer;
}

.status-select.Новый { color: #ffc107; border-color: #ffc107; }
.status-select.В\ обработке { color: #2196f3; border-color: #2196f3; }
.status-select.Оплачен { color: #4caf50; border-color: #4caf50; }
.status-select.Отправлен { color: #9c27b0; border-color: #9c27b0; }
.status-select.Доставлен { color: #4caf50; border-color: #4caf50; }
.status-select.Отменён { color: #f44336; border-color: #f44336; }

.order-customer {
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
  margin-bottom: var(--spacing-sm);
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.order-items-preview {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
  margin-bottom: var(--spacing-sm);
  font-size: 0.9rem;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: var(--spacing-sm);
  padding-top: var(--spacing-sm);
  border-top: 1px solid var(--border-color);
}

.order-total {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--warm-sand);
}

/* Роли */
.role-badge {
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
}

.role-badge.admin {
  background: rgba(255, 193, 7, 0.2);
  color: #ffc107;
}

.role-badge.user {
  background: rgba(33, 150, 243, 0.2);
  color: #2196f3;
}

/* Модальное окно */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  border: 1px solid var(--border-color);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
}

.modal-header h2 {
  margin: 0;
  color: var(--warm-sand);
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary);
}

.modal-close:hover {
  color: var(--warm-sand);
}

.modal-form {
  padding: var(--spacing-md);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}

.recent-products {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.recent-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
}

.recent-icon {
  font-size: 1.5rem;
}

.recent-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.recent-info span {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.recent-price {
  font-weight: 600;
  color: var(--warm-sand);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .admin-actions {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-filter {
    flex-direction: column;
  }
  
  .search-input,
  .category-filter {
    width: 100%;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .order-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>