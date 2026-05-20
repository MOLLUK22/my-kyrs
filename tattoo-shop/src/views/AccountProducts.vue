<!-- тоже для админа если что -->
<template>
  <div class="account-products">
    <div class="products-header">
      <h2>📦 Управление товарами</h2>
      <button class="btn btn-primary" @click="openAddModal">➕ Добавить товар</button>
    </div>
    
    <div class="products-filters">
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
    
    <div class="products-stats">
      <div class="stat-badge">Всего: {{ filteredProducts.length }}</div>
      <div class="stat-badge">В наличии: {{ inStockCount }}</div>
      <div class="stat-badge">Нет в наличии: {{ outOfStockCount }}</div>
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
          <tr v-for="product in filteredProducts" :key="product.id">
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
                {{ product.inStock ? '✓ В наличии' : '✗ Нет в наличии' }}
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
    
    <!-- Модальное окно добавления/редактирования -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ editingProduct ? 'Редактировать товар' : 'Добавить товар' }}</h2>
          <button class="modal-close" @click="closeModal">✕</button>
        </div>
        
        <form @submit.prevent="saveProduct" class="modal-form">
          <div class="form-group">
            <label>Название товара *</label>
            <input type="text" v-model="productForm.name" required placeholder="Например: Тату-машинка Rotary">
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Цена (₽) *</label>
              <input type="number" v-model="productForm.price" required min="0" step="100">
            </div>
            <div class="form-group">
              <label>Категория *</label>
              <select v-model="productForm.category" required>
                <option value="">Выберите категорию</option>
                <option value="Оборудование">⚙️ Оборудование</option>
                <option value="Расходники">🪡 Расходники</option>
                <option value="Краски">🎨 Краски</option>
                <option value="Аксессуары">🔧 Аксессуары</option>
                <option value="Уход">💊 Уход</option>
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
import { useProducts } from '../composables/useProducts'

const { 
  allProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  toggleStock,
  categories
} = useProducts()

const searchQuery = ref('')
const categoryFilter = ref('')
const showModal = ref(false)
const editingProduct = ref(null)

const productForm = ref({
  name: '',
  price: '',
  category: '',
  image: '📦',
  description: '',
  inStock: true
})

const filteredProducts = computed(() => {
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

const inStockCount = computed(() => {
  return allProducts.value.filter(p => p.inStock).length
})

const outOfStockCount = computed(() => {
  return allProducts.value.filter(p => !p.inStock).length
})

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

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

const closeModal = () => {
  showModal.value = false
  editingProduct.value = null
}
</script>

<style scoped>
.account-products h2 {
  margin-bottom: var(--spacing-xs);
  color: var(--warm-sand);
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.products-filters {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-lg);
  flex-wrap: wrap;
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
  flex: 1;
  min-width: 200px;
}

.products-stats {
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

.products-table-wrapper {
  overflow-x: auto;
}

.admin-table {
  width: 100%;
  border-collapse: collapse;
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

.modal-form {
  padding: var(--spacing-md);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-md);
}

.form-group {
  margin-bottom: var(--spacing-md);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  font-weight: 500;
  color: var(--text-primary);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  border-radius: var(--radius-md);
  font-size: 1rem;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--warm-sand);
}

.form-group.checkbox {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.form-group.checkbox input {
  width: auto;
}

.form-group.checkbox label {
  margin: 0;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
}

@media (max-width: 768px) {
  .products-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .products-filters {
    flex-direction: column;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>