<!-- это у нас страница отдельной статьи -->
 <template>
  <div class="article-detail-page container">
    <div v-if="article" class="article-detail">
      <!-- Кнопка назад -->
      <router-link to="/articles" class="back-link">
        ← Все статьи
      </router-link>
      
      <!-- Заголовок -->
      <h1 class="article-title">{{ article.title }}</h1>
      
      <!-- Мета информация -->
      <div class="article-meta">
        <span class="article-date">{{ article.date }}</span>
        <span class="article-category">{{ article.category }}</span>
        <span class="article-views">👁 {{ article.views }}</span>
      </div>
      
      <!-- Изображение -->
      <div class="article-image-large">
        <span>{{ article.icon }}</span>
      </div>
      
      <!-- Содержание -->
      <div class="article-content">
        <p class="article-lead">{{ article.excerpt }}</p>
        
        <div v-for="(section, index) in article.sections" :key="index" class="article-section">
          <h2>{{ section.title }}</h2>
          <p v-for="(paragraph, pIndex) in section.content" :key="pIndex">{{ paragraph }}</p>
        </div>
        
        <!-- Теги -->
        <div class="article-tags">
          <span v-for="tag in article.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
      
      <!-- Похожие статьи -->
      <div class="related-articles">
        <h3>Похожие статьи</h3>
        <div class="related-grid">
          <div v-for="related in relatedArticles" :key="related.id" class="related-card">
            <div class="related-image">
              <span>{{ related.icon }}</span>
            </div>
            <div class="related-info">
              <h4>{{ related.title }}</h4>
              <router-link :to="'/articles/' + related.id" class="read-more">
                Читать →
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="not-found">
      <h2>Статья не найдена</h2>
      <router-link to="/articles" class="btn btn-primary">Вернуться к статьям</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const articleId = computed(() => parseInt(route.params.id))

// Данные статей (в реальном проекте вынесли бы в отдельный файл)
const articles = ref([
  { 
    id: 1, 
    title: 'Как выбрать первую тату-машинку',
    excerpt: 'Подробное руководство для начинающих мастеров. Рассказываем о типах машинок, их особенностях и на что обратить внимание при выборе.',
    date: '15.03.2026',
    category: 'Обучение',
    views: 1234,
    icon: '⚙️',
    tags: ['оборудование', 'новичкам', 'выбор'],
    sections: [
      {
        title: 'Типы тату-машинок',
        content: [
          'Существует два основных типа тату-машинок: индукционные и роторные. Каждый тип имеет свои преимущества и особенности.',
          'Индукционные машинки - классический выбор многих мастеров. Они мощные, надежные и позволяют создавать четкие контуры.',
          'Роторные машинки более современные, они тише работают и обеспечивают более плавный ход иглы. Идеально подходят для закрасов и теней.'
        ]
      },
      {
        title: 'На что обратить внимание',
        content: [
          'Вес машинки - важно, чтобы вам было комфортно работать длительное время.',
          'Регулировка вылета иглы - возможность настроить под разные техники.',
          'Совместимость с картриджами - современные машинки часто работают с картриджными системами.'
        ]
      }
    ]
  },
  { 
    id: 2, 
    title: 'Уход за свежей татуировкой',
    excerpt: 'Советы по заживлению и сохранению яркости. Правильный уход - залог красивой татуировки на долгие годы.',
    date: '10.03.2026',
    category: 'Уход',
    views: 2345,
    icon: '💊',
    tags: ['уход', 'заживление', 'советы'],
    sections: [
      {
        title: 'Первые дни',
        content: [
          'В первые 24 часа держите повязку, которую наложил мастер.',
          'Затем аккуратно промойте татуировку теплой водой с антибактериальным мылом.',
          'Нанесите тонкий слой заживляющей мази.'
        ]
      }
    ]
  },
  { 
    id: 3, 
    title: 'Топ-5 брендов пигментов',
    excerpt: 'Обзор лучших производителей красок для тату. Сравнение характеристик, стойкости и цветовой палитры.',
    date: '05.03.2026',
    category: 'Обзоры',
    views: 3456,
    icon: '🎨',
    tags: ['пигменты', 'бренды', 'обзор'],
    sections: [
      {
        title: 'Eternal',
        content: [
          'Американский бренд с многолетней историей. Отличается насыщенными цветами и отличной стойкостью.'
        ]
      },
      {
        title: 'Intenze',
        content: [
          'Пигменты премиум-класса от легендарного мастера Марио Барта. Широкая цветовая палитра.'
        ]
      }
    ]
  }
])

const article = computed(() => {
  return articles.value.find(a => a.id === articleId.value)
})

const relatedArticles = computed(() => {
  if (!article.value) return []
  return articles.value
    .filter(a => a.id !== article.value.id)
    .slice(0, 3)
})
</script>

<style scoped>
.article-detail-page {
  padding: var(--spacing-xl) 0;
}

.back-link {
  display: inline-block;
  margin-bottom: var(--spacing-md);
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}

.back-link:hover {
  color: var(--warm-sand);
}

.article-title {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-sm);
  color: var(--warm-sand);
}

.article-meta {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  color: var(--text-secondary);
  font-size: 0.95rem;
  flex-wrap: wrap;
}

.article-image-large {
  width: 100%;
  height: 400px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--spacing-lg);
}

.article-image-large span {
  font-size: 6rem;
  opacity: 0.7;
}

.article-content {
  max-width: 800px;
  margin: 0 auto;
}

.article-lead {
  font-size: 1.2rem;
  line-height: 1.8;
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
}

.article-section {
  margin-bottom: var(--spacing-xl);
}

.article-section h2 {
  color: var(--warm-sand);
  margin-bottom: var(--spacing-md);
  font-size: 1.5rem;
}

.article-section p {
  margin-bottom: var(--spacing-sm);
  line-height: 1.8;
  color: var(--text-primary);
}

.article-tags {
  display: flex;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
  margin: var(--spacing-xl) 0;
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--border-color);
}

.tag {
  background: var(--bg-secondary);
  padding: 6px 12px;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
}

.related-articles {
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-xl);
  border-top: 1px solid var(--border-color);
}

.related-articles h3 {
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
}

.related-card {
  display: flex;
  gap: var(--spacing-sm);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: var(--spacing-sm);
  transition: all var(--transition-normal);
}

.related-card:hover {
  transform: translateY(-2px);
  border-color: var(--warm-sand);
}

.related-image {
  width: 60px;
  height: 60px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.related-image span {
  font-size: 1.5rem;
}

.related-info {
  flex: 1;
}

.related-info h4 {
  font-size: 1rem;
  margin-bottom: 4px;
}

.read-more {
  color: var(--warm-sand);
  font-size: 0.9rem;
}

.not-found {
  text-align: center;
  padding: var(--spacing-xl) 0;
}

.not-found h2 {
  margin-bottom: var(--spacing-lg);
}

@media (max-width: 768px) {
  .article-image-large {
    height: 250px;
  }
  
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>