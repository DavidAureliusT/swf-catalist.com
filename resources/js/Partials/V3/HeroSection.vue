<template>
    <div class="h-svh relative">
        <header :class="[
            'bg-gradient-to-b from-zinc-800/100 to-zinc-800/0',
            'fixed top-0 inset-x-0 z-10'
            ]" >
            <div :class="[
                'h-[90px] px-[70px]',
                'grid grid-cols-5']">
                <div :class="[
                    'col-span-1',
                    'flex items-center',
                    ]">
                    <img src="@/../images/swf-logo.png" alt="scuto-windows-film-logo" class="h-[40px]">
                </div>
                <div :class="[
                    'col-start-5 col-span-1',
                    'flex flex-row-reverse gap-[24px] items-center']">
                    <PhFacebookLogo size="20" color="white" />
                    <PhInstagramLogo size="20" color="white" />
                    <PhWhatsappLogo size="20" color="white" />
                    <PhEnvelope size="20" color="white" />
                </div>
            </div>
        </header>
        <video :src="`/videos/${MEDIUM[_mediumId]}-video.mp4`" 
            class="h-full w-full object-cover absolute inset-0 -z-10 transition-all "
            style="filter: brightness(.40) grayscale(100%);" 
            autoplay muted loop></video>
            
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
            <div :class="[
                'relative',
                'col-start-5']">
                <div :class="[
                    'fixed inset-y-0 right-0 w-[25vw] mr-[70px]',
                    'flex flex-col items-end justify-center gap-[24px]',
                    'mb-[10vh]']">
                    <div class="text-xs text-white hover:text-white cursor-pointer uppercase border-r-4 border-primary px-[8px]">Home</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">Advantage</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">Performance</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">Installation</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">Warranty</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">Outlets</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">Galery</div>
                    <div class="text-xs text-white/50 hover:text-white cursor-pointer uppercase">FAQ</div> 
                    <button class="secondary_button absolute bottom-0">
                        <div class="flex items-center gap-[16px]">
                            <p>Request Support?</p>
                            <PhChats size="21" />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue';
    import { PhInstagramLogo, PhEnvelope, PhWhatsappLogo, PhFacebookLogo, PhChats } from "@phosphor-icons/vue";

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