<script setup>
import { useAuth } from '@/stores/auth';
import { Info, Loader2, X } from '@lucide/vue';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()

const showPw = ref(false)
const togglePw = () => {
    showPw.value = !showPw.value
}

const auth = useAuth()
const { loading, message, errorMessage } = storeToRefs(auth)
const { registerJobSeeker } = auth

const data = ref({
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
})

const handleRegister = () => {
    registerJobSeeker(data.value)
}

const closeMessage = () => {
    message.value = ''
    errorMessage.value = ''
}
</script>

<template>
    <div class="flex items-center justify-between w-fit h-20 px-10 fixed">
        <div class="flex items-center gap-5">
            <h1 class="text-2xl font-semibold">Work<span class="text-blue-700">ly</span></h1>
            <p class="font-medium italic">Your First Step to Success</p>
        </div>
    </div>
    <div class="flex w-full h-fit py-10 items-center justify-center">
        <div class="bg-white rounded-md border border-gray-200 w-md p-5 h-fit flex items-center flex-col">
            <h2 class="text-3xl font-semibold">Register</h2>

            <div class="w-full pt-5 grid grid-cols-2">
                <router-link to="/register" :class="route.path === '/register' ? 'bg-blue-700 text-white' : 'bg-gray-100'"
                    class="flex items-center justify-center p-2 rounded-l-full">Job Seeker</router-link>
                <router-link to="/register/employer"
                    :class="route.path === '/register/employer' ? 'bg-blue-700 text-white' : 'bg-gray-100'"
                    class="flex items-center justify-center p-2 rounded-r-full">Employer</router-link>
            </div>

            <form @submit.prevent="handleRegister" class="w-full mt-5 flex flex-col gap-5">
                <div v-if="message" class="px-4 py-3 justify-between rounded-md flex items-center bg-green-100 text-green-700">
                    <div class="flex items-center gap-2 text-sm">
                        <Info class="size-4" />
                        {{ message }}
                    </div>
                    <X @click="closeMessage" class="size-4 cursor-pointer" />
                </div>
                <div v-if="errorMessage" class="px-4 py-3 justify-between rounded-md flex items-center bg-red-100 text-red-700">
                    <div class="flex items-center gap-2 text-sm">
                        <Info class="size-4" />
                        {{ errorMessage }}
                    </div>
                    <X @click="closeMessage" class="size-4 cursor-pointer" />
                </div>
                <div class="flex flex-col gap-2">
                    <label for="" class="font-medium text-sm">Name <span class="text-blue-700">*</span></label>
                    <input type="text" placeholder="Enter your name" name="" id="" v-model="data.name"
                        class="px-4 py-2 focus:outline-0 border border-gray-200 rounded-md focus:border-blue-700 focus:ring-3 ring-blue-100 transition duration-100">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="" class="font-medium text-sm">Email <span class="text-blue-700">*</span></label>
                    <input type="text" placeholder="Enter your employer email" name="" id="" v-model="data.email"
                        class="px-4 py-2 focus:outline-0 border border-gray-200 rounded-md focus:border-blue-700 focus:ring-3 ring-blue-100 transition duration-100">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="" class="font-medium text-sm">Password <span class="text-blue-700">*</span></label>
                    <input :type="showPw ? 'text' : 'password'" placeholder="Enter your password" name="" id="" v-model="data.password"
                        class="px-4 py-2 focus:outline-0 border border-gray-200 rounded-md focus:border-blue-700 focus:ring-3 ring-blue-100 transition duration-100">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="" class="font-medium text-sm">Confirm Password <span class="text-blue-700">*</span></label>
                    <input :type="showPw ? 'text' : 'password'" placeholder="Enter your password" name="" id="" v-model="data.password_confirmation"
                        class="px-4 py-2 focus:outline-0 border border-gray-200 rounded-md focus:border-blue-700 focus:ring-3 ring-blue-100 transition duration-100">
                </div>
                <div class="flex gap-2">
                    <input @click="togglePw" type="checkbox" name="" id="togglePw">
                    <label for="togglePw" class="font-medium text-sm">Show password</label>
                </div>
                <button type="submit" :disabled="loading" :class="loading ? 'bg-blue-800' : 'bg-blue-700'"
                    class="w-full p-2 rounded-md text-white font-medium hover:bg-blue-800 cursor-pointer transition duration-100">
                    <div v-if="loading" class="flex items-center justify-center gap-2">
                        <loader2 class="animate-spin" />
                        <span>Registering...</span>
                    </div>
                    <span v-else>Register</span>
                </button>
                <div class="flex items-center justify-center">
                    <span class="text-sm">have an account? <router-link to="/register/employer"
                            class="text-blue-700 hover:underline">Log in</router-link></span>
                </div>
            </form>
        </div>
    </div>
</template>