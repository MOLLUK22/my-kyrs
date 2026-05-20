<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>{{ isLoginMode ? 'Вход' : 'Регистрация' }}</h2>
      <form @submit.prevent="handleSubmit">
        <div v-if="!isLoginMode" class="form-group">
          <label>Имя</label>
          <input type="text" v-model="form.name" required>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="form.email" required>
        </div>
        <div class="form-group">
          <label>Пароль</label>
          <input type="password" v-model="form.password" required>
        </div>
        <button type="submit" class="btn btn-primary btn-large">
          {{ isLoginMode ? 'Войти' : 'Зарегистрироваться' }}
        </button>
      </form>
      <p class="toggle-mode">
        {{ isLoginMode ? 'Нет аккаунта?' : 'Уже есть аккаунт?' }}
        <button @click="toggleMode" class="link-btn">
          {{ isLoginMode ? 'Зарегистрируйтесь' : 'Войдите' }}
        </button>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useRouter } from 'vue-router'

const router = useRouter()
const { register, login } = useAuth()
const isLoginMode = ref(true)
const form = reactive({ name: '', email: '', password: '' })

const toggleMode = () => {
  isLoginMode.value = !isLoginMode.value
  form.name = ''
}

const handleSubmit = () => {
  if (isLoginMode.value) {
    if (login(form.email, form.password)) {
      router.push({ name: 'home' })
    }
  } else {
    if (register(form.email, form.password, form.name)) {
      router.push({ name: 'home' })
    }
  }
}
</script>

<style scoped>
.link-btn {
  background: none;
  border: none;
  color: var(--neon-pink);
  text-decoration: underline;
  cursor: pointer;
  font-size: 1rem;
  margin-left: 0.5rem;
}
.link-btn:hover {
  color: var(--neon-blue);
}
</style>