<template>
  <div class="delivery container">
    <h1 class="section-title">Доставка и <span class="accent">оплата</span></h1>
    
    <div class="delivery-grid">
      <div class="delivery-card card">
        <h2>🚚 Способы доставки</h2>
        <ul>
          <li><strong>Самовывоз из салона</strong> - бесплатно</li>
          <li><strong>Курьером по городу</strong> - 300₽ (бесплатно от 5000₽)</li>
          <li><strong>Почта России</strong> - от 400₽ (3-7 дней)</li>
          <li><strong>СДЭК</strong> - от 350₽ (2-5 дней)</li>
        </ul>
      </div>
      
      <div class="delivery-card card">
        <h2>💳 Способы оплаты</h2>
        <ul>
          <li><strong>Наличными</strong> при получении</li>
          <li><strong>Банковской картой</strong> онлайн</li>
          <li><strong>Переводом на карту</strong> (СБП)</li>
        </ul>
      </div>
      
      <div class="delivery-card card">
        <h2>🛡️ Гарантия</h2>
        <p>На все товары гарантия 6 месяцев. Возврат в течение 14 дней, если товар не был в использовании.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.delivery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}
.delivery-card {
  background: var(--bg-secondary);
}
.delivery-card h2 {
  color: var(--neon-pink);
  margin-bottom: var(--spacing-md);
}
.delivery-card ul {
  list-style: none;
}
.delivery-card li {
  margin-bottom: var(--spacing-sm);
  padding-left: var(--spacing-sm);
  border-left: 3px solid var(--neon-pink);
}
</style>