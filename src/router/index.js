import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Divination from '../views/Divination.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/divination', name: 'Divination', component: Divination }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router