import EmployerRegister from '@/pages/auth/EmployerRegister.vue'
import Login from '@/pages/auth/Login.vue'
import Register from '@/pages/auth/Register.vue'
import Forbidden from '@/pages/Forbidden.vue'
import Home from '@/pages/Home.vue'
import Jobs from '@/pages/Jobs.vue'
import { useAuth } from '@/stores/auth'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Home },
    { path: '/login', component: Login, meta: {guest: true} },
    { path: '/register', component: Register, meta: {guest: true} },
    { path: '/register/employer', component: EmployerRegister, meta: {guest: true} },

    { path: '/forbidden', component: Forbidden },

    { path: '/jobs', component: Jobs },
  ],
})

router.beforeEach(async (to) => {
  const token = localStorage.getItem('token')
  const auth = useAuth()

  if (token && !auth.user)  {
    await auth.fetchUser()
  }

  if (to.meta.guest && auth.user) {
    return '/'
  }

  if (to.meta.auth && !auth.user) {
    return '/login'
  }

  if (to.meta.roles && !to.meta.roles.includes(auth.user.role)) {
    return '/forbidden'
  }
})

export default router
