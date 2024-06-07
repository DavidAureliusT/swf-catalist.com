<script setup>
import { PhCamera } from "@phosphor-icons/vue";
</script>

<template>
    <section :class="[
        'h-svh relative flex items-start pt-[120px] pb-[10vh]',
        'bg-gradient-to-r from-dark/70 to-transparent']" id="Advantage">
        <div :class="[
            'px-[70px]',
            'grid grid-cols-5 gap-[25px]']">
            <div :class="['col-span-4']">
                <h3 class="text-lg font-bold text-white uppercase">Advantage</h3>
            </div>
            <div :class="[
                'col-span-2 row-span-2 aspect-square',
                'bg-light/20',
                'flex flex-col']">
                <div class="flex-1 grid place-items-center"><PhCamera size="52" color="white" class="opacity-20" /></div>
                <div class="flex-none p-[16px] bg-white/10 backdrop-blur-[25px]">
                    <p class="text-white font-bold uppercase">Extra Protection</p>
                    <p class="text-white">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                </div>
            </div>
            <div :class="[
                'col-span-1 aspect-square',
                'bg-light/20',
                'flex flex-col']">
                <div class="flex-1 grid place-items-center"><PhCamera size="52" color="white" class="opacity-20" /></div>
                <div class="flex-none p-[16px] bg-white/10 backdrop-blur-[25px]">
                    <p class="text-white font-bold uppercase">Anti-Glare</p>
                </div>
            </div>
            <div :class="[
                'col-span-1 aspect-square',
                'bg-light/20',
                'flex flex-col']">
                <div class="flex-1 grid place-items-center"><PhCamera size="52" color="white" class="opacity-20" /></div>
                <div class="flex-none p-[16px] bg-white/10 backdrop-blur-[25px]">
                    <p class="text-white font-bold uppercase">Fuel Efficiency</p>
                </div>
            </div>
            <div :class="[
                'col-start-3 col-span-1 aspect-square',
                'bg-light/20',
                'flex flex-col']">
                <div class="flex-1 grid place-items-center"><PhCamera size="52" color="white" class="opacity-20" /></div>
                <div class="flex-none p-[16px] bg-white/10 backdrop-blur-[25px]">
                    <p class="text-white font-bold uppercase">Enhanced UV Block</p>
                </div>
            </div>
            
            <div :class="[
                'col-span-1 aspect-square',
                'bg-light/20',
                'flex flex-col']">
                <div class="flex-1 grid place-items-center"><PhCamera size="52" color="white" class="opacity-20" /></div>
                <div class="flex-none p-[16px] bg-white/10 backdrop-blur-[25px]">
                    <p class="text-white font-bold uppercase">Heat Reduction</p>
                </div>
            </div>
        </div>
    </section>
</template>