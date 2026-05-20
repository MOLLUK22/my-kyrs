import { ref, watch } from 'vue'

const STORAGE_KEY = 'auth-user'
const USERS_KEY = 'registered-users'

// Админские данные
const ADMIN_EMAIL = 'admin@tattoo.ru'
const ADMIN_PASSWORD = 'admin123'
const ADMIN_NAME = 'Администратор'

const user = ref(null)
const isAuth = ref(false)
const isAdmin = ref(false)

const loadFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      user.value = parsed
      isAuth.value = true
      isAdmin.value = parsed.email === ADMIN_EMAIL
    } catch (e) {
      console.error('Ошибка парсинга auth:', e)
      localStorage.removeItem(STORAGE_KEY)
    }
  }
}
loadFromStorage()

watch(user, (newVal) => {
  if (newVal) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
    isAuth.value = true
    isAdmin.value = newVal.email === ADMIN_EMAIL
  } else {
    localStorage.removeItem(STORAGE_KEY)
    isAuth.value = false
    isAdmin.value = false
  }
}, { deep: true })

export function useAuth() {
  const register = (email, password, name) => {
    if (email === ADMIN_EMAIL) {
      alert('Этот email занят')
      return false
    }
    
    let users = []
    const storedUsers = localStorage.getItem(USERS_KEY)
    if (storedUsers) {
      try {
        users = JSON.parse(storedUsers)
      } catch (e) {
        console.error('Ошибка парсинга users')
      }
    }
    const existing = users.find(u => u.email === email)
    if (existing) {
      alert('Пользователь с таким email уже существует')
      return false
    }
    const newUser = { 
      id: Date.now(), 
      email, 
      password, 
      name, 
      role: 'user',
      avatar: '👤',
      createdAt: new Date().toISOString(),
      orders: []
    }
    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    user.value = { 
      id: newUser.id, 
      email: newUser.email, 
      name: newUser.name, 
      role: 'user',
      avatar: '👤'
    }
    return true
  }

  const login = (email, password) => {
    // Проверка админа
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      user.value = { 
        id: 0, 
        email: ADMIN_EMAIL, 
        name: ADMIN_NAME, 
        role: 'admin',
        avatar: '👑'
      }
      return true
    }
    
    // Проверка обычных пользователей
    const storedUsers = localStorage.getItem(USERS_KEY)
    if (!storedUsers) {
      alert('Неверный email или пароль')
      return false
    }
    try {
      const users = JSON.parse(storedUsers)
      const found = users.find(u => u.email === email && u.password === password)
      if (found) {
        user.value = { 
          id: found.id, 
          email: found.email, 
          name: found.name, 
          role: found.role || 'user',
          avatar: '👤'
        }
        return true
      } else {
        alert('Неверный email или пароль')
        return false
      }
    } catch (e) {
      console.error('Ошибка при входе')
      return false
    }
  }

  const logout = () => {
    user.value = null
  }

  // Получить всех пользователей (только для админа)
  const getAllUsers = () => {
    const storedUsers = localStorage.getItem(USERS_KEY)
    if (storedUsers) {
      try {
        return JSON.parse(storedUsers)
      } catch (e) {
        return []
      }
    }
    return []
  }

  // Удалить пользователя (только для админа)
  const deleteUser = (userId) => {
    let users = getAllUsers()
    users = users.filter(u => u.id !== userId)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    return true
  }

  return {
    user,
    isAuth,
    isAdmin,
    userName: user.value?.name || '',
    userEmail: user.value?.email || '',
    userRole: user.value?.role || '',
    userAvatar: user.value?.avatar || '👤',
    register,
    login,
    logout,
    getAllUsers,
    deleteUser
  }
}