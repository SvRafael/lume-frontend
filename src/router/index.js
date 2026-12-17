import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PoliticaCookiesView from '../views/PoliticaCookiesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/politica-de-cookies',
      name: 'politica-cookies',
      component: PoliticaCookiesView,
    },
  ],
})

export default router
