import Contact from '@/pages/Contact.vue'
import Home from '@/pages/Home.vue'
import Service from '@/pages/Service.vue'
import { createRouter, createWebHistory } from 'vue-router'


const routes = [
  { path: '/', component: Home },
  { path: '/services', component: Service },
  { path: '/contact', component: Contact },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router