import api from "@/lib/api";
import { defineStore } from "pinia";
import { ref } from "vue";
import { useRouter } from "vue-router";
import router from "@/router";

export const useAuth = defineStore('auth', () => {
    const loading = ref(false)
    const message = ref('')
    const user = ref(null)

    const fetchUser = async () => {
        try {
            message.value = ''
            user.value = ''

            const res = await api.get('/user')
            user.value = res.data
        } catch (error) {
            console.log(error?.response?.data?.message)
        } finally {
            loading.value = false
        }
    }

    const login = async (credentials) => {
        try {
            loading.value = true
            message.value = ''
            const res = await api.post('/login', credentials)

            message.value = res.data.message
            user.value = res.data.user
            localStorage.setItem('token', res.data.token)
            router.push('/')
        } catch (error) {
            console.log(error?.response?.data?.message)
            message.value = error?.response?.data?.message
        } finally {
            loading.value = false
        }
    }

    const logout = async () => {
        try {
            loading.value = true
            message.value = ''

            const res = await api.post('/logout')
            localStorage.removeItem('token')

            fetchUser()
        } catch (error) {
            console.log(error?.response?.data?.message)
        } finally {
            loading.value = false
        }
    }

    return {
        loading,
        message,
        user,
        fetchUser,
        login,
        logout
    }
})