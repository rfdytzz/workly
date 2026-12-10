<script setup lang="ts">
import Navbar from '@/components/navigation/Navbar.vue';
import { Search } from '@lucide/vue';

</script>

<template>
    <Navbar />
    <div class="flex items-center gap-4 px-10 pt-25 pb-5 mb-10 bg-blue-700">
        <input type="text" placeholder="Seek jobs, position, or company..." class="focus:outline-0 border flex-1 border-gray-200 px-4 py-2 bg-white rounded-md" name="" id="">
        <button class="bg-white py-2 px-4 rounded-md flex items-center gap-2"><Search class="size-5"/>Seek</button>
    </div>
    <div class="px-10 ">
        <div class="grid grid-cols-1 md:grid-cols-3 pb-5 gap-5">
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
</template>