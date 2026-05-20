<!-- профиль пользователя -->
 <template>
  <div class="account-profile">
    <h2>Профиль пользователя</h2>
    
    <form @submit.prevent="updateProfile" class="profile-form">
      <div class="form-group">
        <label>Имя</label>
        <input type="text" v-model="profile.name" required>
      </div>
      
      <div class="form-group">
        <label>Email</label>
        <input type="email" v-model="profile.email" required disabled>
        <small class="field-note">Email нельзя изменить</small>
      </div>
      
      <div class="form-group">
        <label>Телефон</label>
        <input type="tel" v-model="profile.phone" placeholder="+7 (___) ___-__-__">
      </div>
      
      <div class="form-group">
        <label>Дата рождения</label>
        <input type="date" v-model="profile.birthday">
      </div>
      
      <h3>Смена пароля</h3>
      
      <div class="form-group">
        <label>Текущий пароль</label>
        <input type="password" v-model="passwordData.current">
      </div>
      
      <div class="form-group">
        <label>Новый пароль</label>
        <input type="password" v-model="passwordData.new">
      </div>
      
      <div class="form-group">
        <label>Подтверждение пароля</label>
        <input type="password" v-model="passwordData.confirm">
      </div>
      
      <div class="form-actions">
        <button type="submit" class="btn btn-primary">Сохранить изменения</button>
      </div>
    </form>
    
    <div v-if="showSuccess" class="success-message">
      ✓ Данные успешно обновлены
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuth } from '../composables/useAuth'

const { user } = useAuth()
const showSuccess = ref(false)

const profile = reactive({
  name: user.value?.name || '',
  email: user.value?.email || '',
  phone: user.value?.phone || '',
  birthday: user.value?.birthday || ''
})

const passwordData = reactive({
  current: '',
  new: '',
  confirm: ''
})

const updateProfile = () => {
  // Здесь будет логика обновления профиля
  console.log('Обновление профиля:', profile)
  
  if (passwordData.new) {
    if (passwordData.new !== passwordData.confirm) {
      alert('Пароли не совпадают')
      return
    }
    console.log('Смена пароля')
  }
  
  showSuccess.value = true
  setTimeout(() => {
    showSuccess.value = false
  }, 3000)
  
  // Очистка полей пароля
  passwordData.current = ''
  passwordData.new = ''
  passwordData.confirm = ''
}
</script>

<style scoped>
.account-profile h2 {
  margin-bottom: var(--spacing-lg);
  color: var(--warm-sand);
}

.account-profile h3 {
  margin: var(--spacing-lg) 0 var(--spacing-md);
  font-size: 1.2rem;
  color: var(--text-primary);
}

.profile-form {
  max-width: 500px;
}

.form-group {
  margin-bottom: var(--spacing-md);
}

.form-group label {
  display: block;
  margin-bottom: var(--spacing-xs);
  color: var(--text-primary);
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: var(--spacing-sm);
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  border-radius: var(--radius-md);
  font-size: 1rem;
}

.form-group input:focus {
  outline: none;
  border-color: var(--warm-sand);
}

.form-group input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.field-note {
  display: block;
  margin-top: 4px;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.form-actions {
  margin-top: var(--spacing-lg);
}

.success-message {
  margin-top: var(--spacing-md);
  padding: var(--spacing-sm);
  background: var(--bg-accent);
  color: var(--warm-sand);
  border: 1px solid var(--warm-sand);
  border-radius: var(--radius-md);
  text-align: center;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>