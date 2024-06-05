<template>
    <section class="bg-[#1E1E1E]/30 relative h-svh" id="HeroSection">
        <TopBar />
        <video 
            :src="`/videos/${MEDIUM[_mediumId]}-video.mp4`" 
            class="h-full w-full object-cover absolute inset-0 -z-10 transition-all "
            style="filter: brightness(.50) grayscale(100%);" 
            autoplay muted loop></video>
        
        <div class="container flex flex-col h-full">
            <div class="h-full flex items-end">
                <div class="flex-1 lg:flex-none lg:w-[40vw]">
                    <h1 class="text-white font-display leading-none text-[5rem] md:text-[17vh]">High Class Safety Protection</h1>
                    <div class="mt-4">
                        <a href="#SpecificationSection" class="primary_button">Look Inside</a>
                    </div>
                </div>
            </div>
            <div class="flex justify-center items-center h-32">
                <p class="text-white animate-bounce text-xl lg:text-4xl"><ph-arrow-down :size="32" /></p>
            </div>
        </div>
    </section>
</template>

<script setup>
    import { PhArrowDown } from "@phosphor-icons/vue";

    import TopBar from '@/Partials/V2/TopBar.vue';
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