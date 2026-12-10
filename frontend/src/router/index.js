import EmployerLogin from '@/pages/auth/employerLogin.vue'
import Login from '@/pages/auth/Login.vue'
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
    { path: '/login/employer', component: EmployerLogin, meta: {guest: true} },

    { path: '/forbidden', component: Forbidden },

    { path: '/jobs', component: Jobs, meta: {auth: true, roles: 'job_seeker'} },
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
