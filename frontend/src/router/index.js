import EmployerLogin from '@/pages/auth/employerLogin.vue'
import Login from '@/pages/auth/Login.vue'
import Home from '@/pages/Home.vue'
import Jobs from '@/pages/Jobs.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/login/employer', component: EmployerLogin },

    { path: '/jobs', component: Jobs },
  ],
})

export default router
