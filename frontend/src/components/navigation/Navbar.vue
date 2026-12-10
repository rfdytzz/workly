<script setup>
import { useAuth } from '@/stores/auth';
import { Bell, Bookmark, ChevronDown, Loader2, LogIn, LogOut, Settings, UserCircle } from '@lucide/vue';
import { storeToRefs } from 'pinia';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()
const showDetails = ref(false)
const toggleDetails = () => {
    showDetails.value = !showDetails.value
}

const { user, loading } = storeToRefs(useAuth())
const { logout } = useAuth()

const handleLogout = () => {
    logout()
}
</script>

<template>
    <div class="flex items-center justify-between w-full h-20 px-10 fixed z-20 bg-white/80 backdrop-blur">
        <div class="flex items-center gap-10">
            <h1 class="text-2xl font-semibold">Work<span class="text-blue-700">ly</span></h1>
            <nav class="flex items-center gap-5 font-medium">
                <router-link to="/" class="hover:text-blue-700 transition duration-100"
                    :class="route.path === '/' ? 'text-blue-700' : 'text-black/60'">Home</router-link>
                <router-link to="/jobs" class="hover:text-blue-700 transition duration-100"
                    :class="route.path === '/jobs' ? 'text-blue-700' : 'text-black/60'">Jobs</router-link>
                <router-link to="" class="hover:text-blue-700 transition duration-100"
                    :class="route.path === '/companies' ? 'text-blue-700' : 'text-black/60'">Companies</router-link>
                <router-link to="" class="hover:text-blue-700 transition duration-100"
                    :class="route.path === '/appointments' ? 'text-blue-700' : 'text-black/60'">Appointments</router-link>
            </nav>
        </div>
        <div v-if="user" class="flex items-center gap-5">
            <button>
                <Bell class="size-6" />
            </button>
            <div class="flex items-end relative justify-center flex-col">
                <button @click="toggleDetails" class="flex items-center gap-2 cursor-pointer">
                        <img v-if="user.avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsBnjNYQInagDkaYRsT0xTxXYUXRqonoHq8ppo9v0AyP-B1SWSj-jD97Xp&s=10"
                        class="w-9 h-9 object-cover rounded-full" alt="">
                        <div v-else class="w-9 h-9 bg-blue-700 rounded-full flex items-center justify-center text-white">
                            {{ user.name.charAt(0) }}
                        </div>
                        <span>{{ user.name }}</span>
                    <ChevronDown />
                </button>
                <nav v-if="showDetails" class="absolute mt-55 bg-white py-2 w-50 flex items-start flex-col rounded-md border border-gray-200">
                    <router-link to="" class="flex items-center gap-2 font-medium transition duration-100 hover:bg-blue-700/10 w-full py-1.5 px-4"><UserCircle class="size-5"/>Profile</router-link>
                    <router-link to="" class="flex items-center gap-2 font-medium transition duration-100 hover:bg-blue-700/10 w-full py-1.5 px-4"><Bookmark class="size-5"/>Bookmark</router-link>
                    <router-link to="" class="flex items-center gap-2 font-medium transition duration-100 hover:bg-blue-700/10 w-full py-1.5 px-4"><Settings class="size-5"/>Settings</router-link>
                    <button @click="handleLogout" :disabled="loading" class="flex items-center gap-2 font-medium transition duration-100 hover:bg-red-700/10 w-full py-1.5 px-4"><Loader2 v-if="loading" class="size-5 animate-spin"/><LogOut v-else class="size-5"/>Log out</button>
                </nav>
            </div>
        </div>
        <div v-else class="">
            <router-link to="/login"
                class="flex items-center gap-2 px-3 py-1 bg-blue-700 text-white rounded-md font-medium cursor-pointer hover:bg-blue-800 transition duration-100">
                <LogIn class="size-4" />Log in
            </router-link>
        </div>
    </div>
</template>