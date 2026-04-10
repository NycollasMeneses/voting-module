import { createRouter, createWebHistory } from 'vue-router'
import VotingView from '../views/VotingView.vue'
import ResultsView from '../views/ResultsView.vue'

const routes = [
  {
    path: '/',
    redirect: '/votar',
  },
  {
    path: '/votar',
    name: 'voting',
    component: VotingView,
  },
  {
    path: '/resultados',
    name: 'results',
    component: ResultsView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
