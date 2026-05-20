<template>
  <div class="account-orders-all">
    <h2>🛒 Все заказы</h2>
    
    <div class="orders-filters">
      <input 
        type="text" 
        placeholder="🔍 Поиск по номеру заказа или клиенту..." 
        v-model="searchQuery"
        class="search-input"
      >
      <select v-model="statusFilter" class="status-filter">
        <option value="">Все статусы</option>
        <option value="Новый">Новый</option>
        <option value="В обработке">В обработке</option>
        <option value="Оплачен">Оплачен</option>
        <option value="Отправлен">Отправлен</option>
        <option value="Доставлен">Доставлен</option>
        <option value="Отменён">Отменён</option>
      </select>
    </div>
    
    <div class="orders-stats">
      <div class="stat-badge">Всего: {{ filteredOrders.length }}</div>
      <div class="stat-badge new">Новых: {{ ordersByStatus['Новый'] }}</div>
      <div class="stat-badge processing">В обработке: {{ ordersByStatus['В обработке'] }}</div>
      <div class="stat-badge paid">Оплаченных: {{ ordersByStatus['Оплачен'] }}</div>
      <div class="stat-badge delivered">Доставлено: {{ ordersByStatus['Доставлен'] }}</div>
    </div>
    
    <div class="orders-list">
      <div v-for="order in filteredOrders" :key="order.id" class="order-card-admin">
        <div class="order-header">
          <div class="order-number">Заказ #{{ order.id }}</div>
          <div class="order-date">{{ order.date }}</div>
          <div class="order-customer-name">{{ order.customer }}</div>
          <select v-model="order.status" class="status-select" :class="order.status" @change="updateOrderStatus(order)">
            <option value="Новый">Новый</option>
            <option value="В обработке">В обработке</option>
            <option value="Оплачен">Оплачен</option>
            <option value="Отправлен">Отправлен</option>
            <option value="Доставлен">Доставлен</option>
            <option value="Отменён">Отменён</option>
          </select>
        </div>
        
        <div class="order-customer">
          <span>📞 {{ order.phone }}</span>
          <span>📧 {{ order.email }}</span>
          <span>📍 {{ order.address || 'Не указан' }}</span>
        </div>
        
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item-row">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-quantity">{{ item.quantity }} шт</span>
            <span class="item-price">{{ formatPrice(item.price * item.quantity) }} ₽</span>
          </div>
        </div>
        
        <div class="order-footer">
          <div class="order-total">Итого: <strong>{{ formatPrice(order.total) }} ₽</strong></div>
          <button class="btn btn-outline btn-small" @click="viewOrderDetails(order)">Подробнее</button>
        </div>
      </div>
    </div>
    
    <div v-if="filteredOrders.length === 0" class="empty-state">
      <p>Заказы не найдены</p>
    </div>
    
    <!-- Модальное окно деталей заказа -->
    <div v-if="showOrderDetails" class="modal-overlay" @click.self="showOrderDetails = false">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Детали заказа #{{ selectedOrder?.id }}</h2>
          <button class="modal-close" @click="showOrderDetails = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="detail-section">
            <h3>Информация о клиенте</h3>
            <p><strong>Имя:</strong> {{ selectedOrder?.customer }}</p>
            <p><strong>Телефон:</strong> {{ selectedOrder?.phone }}</p>
            <p><strong>Email:</strong> {{ selectedOrder?.email }}</p>
            <p><strong>Адрес доставки:</strong> {{ selectedOrder?.address || 'Не указан' }}</p>
          </div>
          
          <div class="detail-section">
            <h3>Состав заказа</h3>
            <table class="order-detail-table">
              <thead>
                <tr><th>Товар</th><th>Кол-во</th><th>Цена</th><th>Сумма</th></tr>
              </thead>
              <tbody>
                <tr v-for="item in selectedOrder?.items" :key="item.id">
                  <td>{{ item.name }}</td>
                  <td>{{ item.quantity }}</td>
                  <td>{{ formatPrice(item.price) }} ₽</td>
                  <td>{{ formatPrice(item.price * item.quantity) }} ₽</td>
                </tr>
              </tbody>
              <tfoot>
                <tr><td colspan="3"><strong>Итого</strong></td><td><strong>{{ formatPrice(selectedOrder?.total) }} ₽</strong></td></tr>
              </tfoot>
            </table>
          </div>
          
          <div class="detail-section">
            <h3>Статус заказа</h3>
            <select v-model="selectedOrder.status" class="status-select-large" :class="selectedOrder?.status" @change="updateOrderStatus(selectedOrder)">
              <option value="Новый">Новый</option>
              <option value="В обработке">В обработке</option>
              <option value="Оплачен">Оплачен</option>
              <option value="Отправлен">Отправлен</option>
              <option value="Доставлен">Доставлен</option>
              <option value="Отменён">Отменён</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Временные данные заказов
const allOrders = ref([
  {
    id: 1001,
    date: '15.03.2026',
    customer: 'Иван Петров',
    phone: '+7 (999) 123-45-67',
    email: 'ivan@mail.ru',
    address: 'г. Москва, ул. Татуировочная, д. 1',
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
    address: 'г. Москва, ул. Красносельская, д. 10',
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
    address: 'г. Санкт-Петербург, Невский пр., д. 25',
    status: 'Оплачен',
    items: [
      { id: 4, name: 'Перчатки нитриловые', price: 600, quantity: 5 }
    ],
    total: 3000
  },
  {
    id: 1004,
    date: '12.03.2026',
    customer: 'Екатерина Волкова',
    phone: '+7 (999) 456-78-90',
    email: 'ekaterina@mail.ru',
    address: 'г. Казань, ул. Баумана, д. 5',
    status: 'Доставлен',
    items: [
      { id: 1, name: 'Тату-машинка Rotary', price: 8500, quantity: 1 },
      { id: 3, name: 'Пигмент черный 30мл', price: 900, quantity: 2 }
    ],
    total: 10300
  }
])

const searchQuery = ref('')
const statusFilter = ref('')
const showOrderDetails = ref(false)
const selectedOrder = ref(null)

const filteredOrders = computed(() => {
  let result = allOrders.value
  
  if (statusFilter.value) {
    result = result.filter(o => o.status === statusFilter.value)
  }
  
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(o => 
      o.id.toString().includes(q) || 
      o.customer.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q)
    )
  }
  
  return result
})

const ordersByStatus = computed(() => {
  const statuses = ['Новый', 'В обработке', 'Оплачен', 'Отправлен', 'Доставлен', 'Отменён']
  const counts = {}
  statuses.forEach(s => { counts[s] = 0 })
  allOrders.value.forEach(o => {
    if (counts[o.status] !== undefined) counts[o.status]++
  })
  return counts
})

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const updateOrderStatus = (order) => {
  // Здесь будет логика сохранения статуса
  console.log(`Статус заказа #${order.id} изменён на ${order.status}`)
}

const viewOrderDetails = (order) => {
  selectedOrder.value = order
  showOrderDetails.value = true
}
</script>

<style scoped>
.account-orders-all h2 {
  margin-bottom: var(--spacing-xs);
  color: var(--warm-sand);
}

.orders-filters {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.search-input,
.status-filter {
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-size: 0.95rem;
}

.search-input {
  flex: 1;
  min-width: 200px;
}

.orders-stats {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
}

.stat-badge {
  background: var(--bg-primary);
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}

.stat-badge.new { background: rgba(255, 193, 7, 0.1); color: #ffc107; border-color: #ffc107; }
.stat-badge.processing { background: rgba(33, 150, 243, 0.1); color: #2196f3; border-color: #2196f3; }
.stat-badge.paid { background: rgba(76, 175, 80, 0.1); color: #4caf50; border-color: #4caf50; }
.stat-badge.delivered { background: rgba(33, 150, 243, 0.1); color: #2196f3; border-color: #2196f3; }

.orders-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.order-card-admin {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
}

.order-header {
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
  font-size: 1.1rem;
  color: var(--warm-sand);
}

.order-date {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.order-customer-name {
  font-weight: 500;
  color: var(--text-primary);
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

.order-items {
  margin-bottom: var(--spacing-sm);
}

.order-item-row {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-xs) 0;
  font-size: 0.95rem;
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
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--warm-sand);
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
  max-width: 800px;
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

.detail-section {
  margin-bottom: var(--spacing-lg);
}

.detail-section h3 {
  margin-bottom: var(--spacing-sm);
  color: var(--warm-sand);
  font-size: 1.1rem;
}

.detail-section p {
  margin-bottom: var(--spacing-xs);
}

.order-detail-table {
  width: 100%;
  border-collapse: collapse;
}

.order-detail-table th,
.order-detail-table td {
  padding: var(--spacing-xs);
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.order-detail-table th {
  background: var(--bg-primary);
  color: var(--warm-sand);
}

.order-detail-table tfoot td {
  font-weight: 700;
  border-top: 2px solid var(--border-color);
}

.status-select-large {
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  font-size: 1rem;
  border: 1px solid;
  background: var(--bg-primary);
  cursor: pointer;
  width: 100%;
  max-width: 200px;
}
</style>