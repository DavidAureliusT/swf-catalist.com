<template>
    <section class="h-svh relative" id="Home">
        <video :src="`/videos/${MEDIUM[_mediumId]}-video.mp4`" 
            class="h-full w-full object-cover absolute inset-0 -z-10 transition-all "
            style="filter: brightness(.40) grayscale(100%);" 
            autoplay muted loop></video>
        <div class="absolute bottom-0 inset-x-0 h-[10vh] bg-gradient-to-t from-black/70 to-transparent"></div>
        <div :class="[
            'absolute pb-[10vh] inset-0',
            'w-[1292px] px-[70px]',
            'grid grid-cols-5 gap-[25px]']">
            <div :class="['col-span-4']">
                <div class="flex flex-col justify-end h-full">
                    <h2 class="text-2xl font-display leading-none text-white">High-Class Safety Protection</h2>
                    <p class="text-base font-sans leading-none text-white">Specifically designed for Indonesia since 2019.</p>
                    <div class="mt-[48px] flex items-center gap-[20px]">
                        <button class="primary_button">Get Protection</button>
                        <p class="text-sm text-white"><span class="font-bold uppercase tracking-wider">1.900 Customers</span> protected by Scuto Windows Film</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
    import { ref, onMounted } from 'vue';

    const TIME_INTERVAL = 6;
    const MEDIUM = ['car', 'building', 'house'];

    const _tick = ref(0);
    const _mediumId = ref(0);

    function updateTick() {
        setTimeout(() => {
        if(_tick.value == TIME_INTERVAL) {
            _mediumId.value == MEDIUM.length - 1 ? _mediumId.value = 0 : _mediumId.value++;
            _tick.value = 0;
        } else _tick.value++;
        updateTick();
        }, 1000 - new Date().getMilliseconds());
    }

    onMounted(() => {
        updateTick();
    })
</script>