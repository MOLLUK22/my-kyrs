<!-- херня для админа -->
<template>
  <div class="account-users">
    <h2>👥 Управление пользователями</h2>
    <p class="users-count">Всего зарегистрировано: {{ users.length }} пользователей</p>
    
    <div class="users-table-wrapper">
      <table class="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Аватар</th>
            <th>Имя</th>
            <th>Email</th>
            <th>Дата регистрации</th>
            <th>Заказов</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>#{{ user.id }}</td>
            <td class="avatar-cell">{{ user.avatar || '👤' }}</td>
            <td><strong>{{ user.name }}</strong></td>
            <td>{{ user.email }}</td>
            <td>{{ formatDate(user.createdAt) }}</td>
            <td>{{ user.orders?.length || 0 }}</td>
            <td class="actions-cell">
              <button class="action-btn view" @click="viewUserOrders(user)" title="Заказы пользователя">📋</button>
              <button class="action-btn delete" @click="confirmDeleteUser(user)" title="Удалить пользователя">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div v-if="users.length === 0" class="empty-state">
      <p>Нет зарегистрированных пользователей</p>
    </div>
    
    <!-- Модальное окно с заказами пользователя -->
    <div v-if="showUserOrders" class="modal-overlay" @click.self="showUserOrders = false">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Заказы пользователя {{ selectedUser?.name }}</h2>
          <button class="modal-close" @click="showUserOrders = false">✕</button>
        </div>
        <div class="modal-body">
          <div v-if="selectedUser?.orders?.length" class="user-orders-list">
            <div v-for="order in selectedUser.orders" :key="order.id" class="user-order-card">
              <div class="user-order-header">
                <span class="order-number">Заказ #{{ order.id }}</span>
                <span class="order-date">{{ order.date }}</span>
                <span class="order-status" :class="order.status">{{ order.status }}</span>
              </div>
              <div class="order-items-list">
                <div v-for="item in order.items" :key="item.id" class="order-item-row">
                  <span>{{ item.name }}</span>
                  <span>{{ item.quantity }} шт</span>
                  <span>{{ formatPrice(item.price * item.quantity) }} ₽</span>
                </div>
              </div>
              <div class="order-total">Итого: {{ formatPrice(order.total) }} ₽</div>
            </div>
          </div>
          <div v-else class="empty-orders">
            <p>У пользователя пока нет заказов</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuth } from '../composables/useAuth'

const { getAllUsers, deleteUser } = useAuth()
const users = ref([])
const showUserOrders = ref(false)
const selectedUser = ref(null)

const loadUsers = () => {
  users.value = getAllUsers()
}

const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('ru-RU')
}

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const viewUserOrders = (user) => {
  selectedUser.value = user
  showUserOrders.value = true
}

const confirmDeleteUser = (user) => {
  if (confirm(`Удалить пользователя "${user.name}"? Все данные пользователя будут удалены.`)) {
    deleteUser(user.id)
    loadUsers()
  }
}

onMounted(() => {
  loadUsers()
})
</script>

<style scoped>
.account-users h2 {
  margin-bottom: var(--spacing-xs);
  color: var(--warm-sand);
}

.users-count {
  color: var(--text-secondary);
  margin-bottom: var(--spacing-lg);
}

.users-table-wrapper {
  overflow-x: auto;
}

.users-table {
  width: 100%;
  border-collapse: collapse;
}

.users-table th,
.users-table td {
  padding: var(--spacing-sm);
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.users-table th {
  background: var(--bg-primary);
  color: var(--warm-sand);
  font-weight: 600;
}

.avatar-cell {
  font-size: 1.5rem;
  text-align: center;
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

.action-btn.view {
  background: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.action-btn.view:hover {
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

.empty-state {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--text-secondary);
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
  max-width: 700px;
  max-height: 80vh;
  overflow-y: auto;
  border: 1px solid var(--border-color);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  background: var(--bg-secondary);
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

.modal-body {
  padding: var(--spacing-md);
}

.user-order-card {
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  border: 1px solid var(--border-color);
}

.user-order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  padding-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--border-color);
  margin-bottom: var(--spacing-sm);
}

.order-number {
  font-weight: 700;
  color: var(--warm-sand);
}

.order-date {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.order-status {
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  font-weight: 500;
}

.order-status.Новый { background: rgba(255, 193, 7, 0.2); color: #ffc107; }
.order-status.Оплачен { background: rgba(76, 175, 80, 0.2); color: #4caf50; }
.order-status.Доставлен { background: rgba(33, 150, 243, 0.2); color: #2196f3; }

.order-items-list {
  margin-bottom: var(--spacing-sm);
}

.order-item-row {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-xs) 0;
  font-size: 0.95rem;
}

.order-total {
  text-align: right;
  font-weight: 700;
  padding-top: var(--spacing-sm);
  border-top: 1px solid var(--border-color);
  color: var(--warm-sand);
}

.empty-orders {
  text-align: center;
  padding: var(--spacing-xl);
  color: var(--text-secondary);
}
</style>