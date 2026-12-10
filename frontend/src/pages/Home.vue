<script setup lang="ts">
import Navbar from '@/components/navigation/Navbar.vue';
import { Search } from '@lucide/vue';

</script>

<template>
    <Navbar />
    <div class="h-fit pt-25 px-10 w-full">
        <div class="w-full h-50 rounded-xl flex-col bg-blue-600 flex items-start justify-center p-10 text-white">
            <p class="text-3xl font-light">Wellcome Back,</p>
            <h1 class="text-4xl font-bold">Find your job or talent</h1>
            <p class="mt-3 max-w-2xl">Access over 130K Skilled Professionals Ready to Join Fast-Growinng Startups and
                Leading Companies</p>
        </div>
    </div>
    <!-- <div class="px-10 py-5 mt-7 mb-4 sticky top-20 z-10 bg-blue-600 backdrop-blur flex flex-col items-start gap-4 w-full">
        <div class="flex items-center gap-2 w-full">
            <input type="text" placeholder="Cari pekerjaan, posisi, atau perusahaan..."
                class="focus:outline-0 py-2.5 px-4 flex-1 bg-white transition duration-100 border rounded-md border-gray-300"
                name="" id="">
            <button class="px-4 py-2.5 font-medium bg-white rounded-md text-blue-700 flex items-center gap-2">
                <Search class="size-4" />Seek
            </button>
        </div>
    </div> -->
    <div class="h-fit w-full px-10 py-5">
        <div class="flex w-full items-center justify-between">
            <h2 class="font-medium text-2xl">Latest Post Jobs</h2>
            <router-link to="" class="text-blue-700 text-sm hover:underline">View All</router-link>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 2xl:grid-cols-4 xl py-5 gap-5">
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex items-center gap-3">
                        <img class="w-9 h-9"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iq1rjeI1_G4jRG6O_uENX1rCbgsQeCAMw5ySJBerjQ&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Google LLC.</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                    <span class="text-sm text-blue-700 font-medium">Hybrid</span>
                </div>
                <div class="flex flex-col items-start px-5 gap-1">
                    <h2 class="font-medium  text-sm">Head of Design at San Fransisco, CA</h2>
                    <p class="text-xs text-black/60">Posted 17 Agustus 2026</p>
                </div>
                <div class="flex py-4 px-5 border-t border-slate-200 mt-5 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">Budget</p>
                        <p class="text-black/60">10.000 ($) Total cost</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Details</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex items-center gap-3">
                        <img class="w-9 h-9"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR219NyRGtXLVUBJC_dNea7ZjYjhB-WxZfIo_khbnNCxA&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Microsoft Corporation</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                    <span class="text-sm text-blue-700 font-medium">Full time</span>
                </div>
                <div class="flex flex-col items-start px-5 gap-1">
                    <h2 class="font-medium  text-sm">Senior Backend Developer at Orlando, FL</h2>
                    <p class="text-xs text-black/60">Posted 20 November 2026</p>
                </div>
                <div class="flex py-4 px-5 border-t border-slate-200 mt-5 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">Budget</p>
                        <p class="text-black/60">5.000 ($) Total cost</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Details</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex items-center gap-3">
                        <img class="w-9 h-9"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxKgD3q3UhJM1fnTeKADmORqpgJmGEDjutW83YOePaA&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Vercel Inc.</span>
                            <h3 class="font-medium text-sm">Cloud & Frontend Infrastructure</h3>
                        </div>
                    </div>
                    <span class="text-sm text-blue-700 font-medium">Full time</span>
                </div>
                <div class="flex flex-col items-start px-5 gap-1">
                    <h2 class="font-medium  text-sm">Fullstack Software Engineer at San Fransisco, CA</h2>
                    <p class="text-xs text-black/60">Posted 16 September 2026 </p>
                </div>
                <div class="flex py-4 px-5 border-t border-slate-200 mt-5 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">Budget</p>
                        <p class="text-black/60">14.000 ($) Total cost</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Details</button>
                </div>
            </div>
        </div>
        <div class="grid grid-cols-3 pb-5 gap-5">
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex items-center gap-3">
                        <img class="w-9 h-9"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iq1rjeI1_G4jRG6O_uENX1rCbgsQeCAMw5ySJBerjQ&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Google LLC.</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                    <span class="text-sm text-blue-700 font-medium">Hybrid</span>
                </div>
                <div class="flex flex-col items-start px-5 gap-1">
                    <h2 class="font-medium  text-sm">Head of Design at San Fransisco, CA</h2>
                    <p class="text-xs text-black/60">Posted 17 Agustus 2026</p>
                </div>
                <div class="flex py-4 px-5 border-t border-slate-200 mt-5 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">Budget</p>
                        <p class="text-black/60">10.000 ($) Total cost</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Details</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex items-center gap-3">
                        <img class="w-9 h-9"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR219NyRGtXLVUBJC_dNea7ZjYjhB-WxZfIo_khbnNCxA&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Microsoft Corporation</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                    <span class="text-sm text-blue-700 font-medium">Full time</span>
                </div>
                <div class="flex flex-col items-start px-5 gap-1">
                    <h2 class="font-medium  text-sm">Senior Backend Developer at Orlando, FL</h2>
                    <p class="text-xs text-black/60">Posted 20 November 2026</p>
                </div>
                <div class="flex py-4 px-5 border-t border-slate-200 mt-5 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">Budget</p>
                        <p class="text-black/60">5.000 ($) Total cost</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Details</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex items-center gap-3">
                        <img class="w-9 h-9"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxKgD3q3UhJM1fnTeKADmORqpgJmGEDjutW83YOePaA&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Vercel Inc.</span>
                            <h3 class="font-medium text-sm">Cloud & Frontend Infrastructure</h3>
                        </div>
                    </div>
                    <span class="text-sm text-blue-700 font-medium">Full time</span>
                </div>
                <div class="flex flex-col items-start px-5 gap-1">
                    <h2 class="font-medium  text-sm">Fullstack Software Engineer at San Fransisco, CA</h2>
                    <p class="text-xs text-black/60">Posted 16 September 2026 </p>
                </div>
                <div class="flex py-4 px-5 border-t border-slate-200 mt-5 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">Budget</p>
                        <p class="text-black/60">14.000 ($) Total cost</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Details</button>
                </div>
            </div>
        </div>
    </div>
    <div class="h-fit w-full px-10 py-5">
        <div class="flex w-full items-center justify-between">
            <h2 class="font-medium text-2xl">Companies</h2>
            <router-link to="" class="text-blue-700 text-sm hover:underline">View All</router-link>
        </div>
        <div class="grid grid-cols-5 py-5 gap-5">
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex flex-col items-start gap-3">
                        <img class="w-13 h-13"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iq1rjeI1_G4jRG6O_uENX1rCbgsQeCAMw5ySJBerjQ&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Google LLC.</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                </div>
                <div class="flex py-4 px-5 border-t border-gray-200 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">312 Jobs</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Views</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex flex-col items-start gap-3">
                        <img class="w-13 h-13"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR219NyRGtXLVUBJC_dNea7ZjYjhB-WxZfIo_khbnNCxA&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Microsoft Corporation</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                </div>
                <div class="flex py-4 px-5 border-t border-gray-200 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">132 Jobs</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Views</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex flex-col items-start gap-3">
                        <img class="w-13 h-13"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxKgD3q3UhJM1fnTeKADmORqpgJmGEDjutW83YOePaA&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Vercel Inc.</span>
                            <h3 class="font-medium text-sm">Cloud & Frontend Infrastructure</h3>
                        </div>
                    </div>
                </div>
                <div class="flex py-4 px-5 border-t border-gray-200 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">213 Jobs</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Views</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex flex-col items-start gap-3">
                        <img class="w-13 h-13"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iq1rjeI1_G4jRG6O_uENX1rCbgsQeCAMw5ySJBerjQ&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Google LLC.</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                </div>
                <div class="flex py-4 px-5 border-t border-gray-200 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">312 Jobs</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Views</button>
                </div>
            </div>
            <div class="bg-white rounded-xl border border-slate-200">
                <div class="flex items-center justify-between px-5 py-4">
                    <div class="flex flex-col items-start gap-3">
                        <img class="w-13 h-13"
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7iq1rjeI1_G4jRG6O_uENX1rCbgsQeCAMw5ySJBerjQ&s=10"
                            alt="">
                        <div class="flex flex-col items-start justify-center gap-1">
                            <span class="text-xs">Google LLC.</span>
                            <h3 class="font-medium text-sm">Global Technology Company</h3>
                        </div>
                    </div>
                </div>
                <div class="flex py-4 px-5 border-t border-gray-200 items-center justify-between">
                    <div class="flex flex-col text-xs">
                        <p class="text-sm font-medium">312 Jobs</p>
                    </div>
                    <button
                        class="rounded-full px-4 py-2 cursor-pointer transition duration-100 hover:bg-blue-800 text-sm bg-blue-700 text-white">Views</button>
                </div>
            </div>
        </div>
    </div>
</template>