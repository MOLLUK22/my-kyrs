import { ref, computed, watch } from 'vue'

const PRODUCTS_KEY = 'shop-products'

// Начальные товары
const defaultProducts = [
  { 
    id: 1, 
    name: 'Тату-машинка Rotary', 
    price: 8500, 
    category: 'Оборудование',
    image: '⚙️',
    description: 'Профессиональная роторная машинка для тату. Бесшумная, мощная, с плавной регулировкой.',
    inStock: true,
    popular: true,
    createdAt: new Date().toISOString()
  },
  { 
    id: 2, 
    name: 'Набор игл (20 шт)', 
    price: 1200, 
    category: 'Расходники',
    image: '🪡',
    description: 'Стерильные иглы разных размеров. Индивидуальная упаковка, одноразовые.',
    inStock: true,
    popular: true,
    createdAt: new Date().toISOString()
  },
  { 
    id: 3, 
    name: 'Пигмент черный 30мл', 
    price: 900, 
    category: 'Краски',
    image: '🖋️',
    description: 'Высококачественный черный пигмент. Насыщенный цвет, гипоаллергенный.',
    inStock: true,
    popular: true,
    createdAt: new Date().toISOString()
  },
  { 
    id: 4, 
    name: 'Перчатки нитриловые (100 шт)', 
    price: 600, 
    category: 'Расходники',
    image: '🧤',
    description: 'Прочные нитриловые перчатки. Размер M/L, медицинского класса.',
    inStock: true,
    popular: false,
    createdAt: new Date().toISOString()
  }
]

// Загрузка товаров из localStorage
const loadProducts = () => {
  const stored = localStorage.getItem(PRODUCTS_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (e) {
      console.error('Ошибка парсинга товаров')
      return defaultProducts
    }
  }
  return defaultProducts
}

const products = ref(loadProducts())

// Сохраняем при изменении
watch(products, (newVal) => {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(newVal))
}, { deep: true })

export function useProducts() {
  const searchQuery = ref('')
  const selectedCategory = ref('')
  const categories = computed(() => {
    const cats = [...new Set(products.value.map(p => p.category))]
    return ['Все', ...cats]
  })

  const filteredProducts = computed(() => {
    let result = products.value
    
    // Фильтр по категории
    if (selectedCategory.value && selectedCategory.value !== 'Все') {
      result = result.filter(p => p.category === selectedCategory.value)
    }
    
    // Поиск
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      )
    }
    
    return result
  })

  const getProductById = (id) => {
    return products.value.find(p => p.id === id)
  }

  // Админские методы
  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      ...product,
      createdAt: new Date().toISOString(),
      inStock: true
    }
    products.value.push(newProduct)
    return newProduct
  }

  const updateProduct = (id, updatedData) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updatedData }
      return products.value[index]
    }
    return null
  }

  const deleteProduct = (id) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value.splice(index, 1)
      return true
    }
    return false
  }

  const toggleStock = (id) => {
    const product = getProductById(id)
    if (product) {
      product.inStock = !product.inStock
      return product
    }
    return null
  }

  const getStats = computed(() => {
    return {
      total: products.value.length,
      inStock: products.value.filter(p => p.inStock).length,
      outOfStock: products.value.filter(p => !p.inStock).length,
      categories: categories.value.length - 1,
      totalValue: products.value.reduce((sum, p) => sum + p.price, 0)
    }
  })

  return {
    products: filteredProducts,
    allProducts: products,
    searchQuery,
    selectedCategory,
    categories,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleStock,
    getStats
  }
}