<template>
  <div class="cart container">
    <h1 class="section-title">Корзина</h1>
    <div v-if="items.length" class="cart-items">
      <div v-for="item in items" :key="item.id" class="cart-item">
        <div class="cart-item-image">
          <div class="image-placeholder">{{ item.icon || '🛒' }}</div>
        </div>
        <div class="cart-item-info">
          <h3>{{ item.name }}</h3>
          <p class="cart-item-price">{{ formatPrice(item.price) }} ₽</p>
          <div class="quantity-controls">
            <button @click="updateQuantity(item.id, item.quantity - 1)" class="qty-btn">−</button>
            <span class="quantity">{{ item.quantity }}</span>
            <button @click="updateQuantity(item.id, item.quantity + 1)" class="qty-btn">+</button>
          </div>
        </div>
        <button class="remove-btn" @click="removeFromCart(item.id)">✕</button>
      </div>
      <div class="cart-total">
        <strong>Итого: {{ formatPrice(totalPrice) }} ₽</strong>
      </div>
      <button class="btn btn-primary btn-large" @click="checkout">Оформить заказ</button>
    </div>
    <div v-else class="empty-cart">
      <p>🛒 Корзина пуста</p>
      <router-link :to="{ name: 'catalog' }" class="btn btn-primary">Перейти в каталог</router-link>
    </div>
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart'

const { items, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart()

const formatPrice = (price) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const checkout = () => {
  alert('✨ Заказ оформлен! (демо-режим)')
  clearCart()
}
</script>

<style scoped>
.cart-item {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
  margin-bottom: var(--spacing-sm);
  background: var(--bg-secondary);
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  position: relative;
}
.cart-item-image {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.cart-item-info {
  flex: 1;
}
.cart-item-price {
  font-weight: 700;
  color: var(--neon-pink);
  margin: var(--spacing-xs) 0;
}
.quantity-controls {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}
.qty-btn {
  width: 30px;
  height: 30px;
  background: var(--bg-primary);
  border: 2px solid var(--neon-pink);
  color: var(--text-primary);
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-weight: 700;
}
.qty-btn:hover {
  background: var(--neon-pink);
  color: var(--bg-primary);
}
.quantity {
  min-width: 30px;
  text-align: center;
  font-weight: 700;
}
.remove-btn {
  background: var(--bg-accent);
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  font-weight: 700;
  position: absolute;
  top: -10px;
  right: -10px;
}
.remove-btn:hover {
  background: #ff4444;
  transform: scale(1.1);
}
.cart-total {
  text-align: right;
  font-size: 1.5rem;
  margin: var(--spacing-md) 0;
  padding-top: var(--spacing-md);
  border-top: 2px solid var(--border-color);
}
.empty-cart {
  text-align: center;
  padding: var(--spacing-xl) 0;
}
.empty-cart p {
  margin-bottom: var(--spacing-md);
  font-size: 1.5rem;
}
</style>