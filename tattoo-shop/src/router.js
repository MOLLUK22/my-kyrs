import { createRouter, createWebHistory } from 'vue-router'

// Основные страницы
import Home from './views/Home.vue'
import Catalog from './views/Catalog.vue'
import Contacts from './views/Contacts.vue'
import Delivery from './views/Delivery.vue'
import Auth from './views/Auth.vue'
import Cart from './views/Cart.vue'
import NotFound from './views/NotFound.vue'

// Новые страницы
import Brands from './views/Brands.vue'
import Articles from './views/Articles.vue'
import ArticleDetail from './views/ArticleDetail.vue'
import Favorites from './views/Favorites.vue'
import About from './views/About.vue'

// Личный кабинет и админка
import Account from './views/Account.vue'
import AccountOrders from './views/AccountOrders.vue'
import AccountProfile from './views/AccountProfile.vue'
import AccountUsers from './views/AccountUsers.vue'
import AccountProducts from './views/AccountProducts.vue'
import AccountOrdersAll from './views/AccountOrdersAll.vue'

// Салон
import Salon from './views/Salon.vue'
import Masters from './views/salon/Masters.vue'
import Portfolio from './views/salon/Portfolio.vue'
import Appointment from './views/salon/Appointment.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/catalog', name: 'catalog', component: Catalog },
  { path: '/brands', name: 'brands', component: Brands },
  { path: '/articles', name: 'articles', component: Articles },
  { path: '/articles/:id', name: 'article', component: ArticleDetail },
  { path: '/favorites', name: 'favorites', component: Favorites },
  { path: '/contacts', name: 'contacts', component: Contacts },
  { path: '/delivery', name: 'delivery', component: Delivery },
  { path: '/about', name: 'about', component: About },
  { path: '/auth', name: 'auth', component: Auth },
  { path: '/cart', name: 'cart', component: Cart },
  
  // Личный кабинет (общий для пользователя и админа)
  { 
    path: '/account', 
    name: 'account', 
    component: Account,
    children: [
      { path: '', name: 'account-profile', component: AccountProfile },
      { path: 'orders', name: 'account-orders', component: AccountOrders },
      { path: 'users', name: 'account-users', component: AccountUsers },
      { path: 'products', name: 'account-products', component: AccountProducts },
      { path: 'orders-all', name: 'account-orders-all', component: AccountOrdersAll }
    ]
  },
  
  // Салон
  { 
    path: '/salon', 
    name: 'salon', 
    component: Salon,
    children: [
      { path: '', name: 'masters', component: Masters },
      { path: 'masters', name: 'masters-list', component: Masters },
      { path: 'portfolio', name: 'portfolio-list', component: Portfolio },
      { path: 'appointment', name: 'appointment', component: Appointment }
    ]
  },
  
  { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

export default router