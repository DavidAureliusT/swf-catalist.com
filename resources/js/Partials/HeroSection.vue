<template>
    <section class="bg-[#1E1E1E]/50 relative" id="HeroSection">
        <div class="h-full w-full object-cover absolute inset-0 -z-20 bg-black"></div>
        <video :src="`/videos/${MEDIUM[_mediumId]}-video.mp4`" class="h-full w-full object-cover absolute inset-0 -z-10 transition-all" autoplay muted loop></video>
        <div class="relative mx-auto 
            max-w-xs md:max-w-3xl lg:max-w-4xl 
            pb-14">
            <div class="container">
                <div class="top-0 inset-x-0 h-16 md:h-[72px] lg:h-[88px] transition-all"></div>
                <!-- Main -->
                <div class="grid place-items-center mt-10">
                    <img src="../../images/scuto-windows-film.svg" alt="Scuto-Windows-Film-Logo" class="w-full lg:h-[40vh]">
                    <p class="text-center font-bold text-white">WINDOWS FILM TERBAIK UNTUK INDONESIA</p>
                </div>
                <!-- Call To Action -->
                <div class="grid place-items-center gap-3 mt-10 md:grid-flow-col md:justify-center">
                    <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Seputar%20Produk" target="_blank" 
                    class="primary_button">Dapatkan Penawaran</a>
                    <a href="#perbandinganSection" class="secondary_button">CEK SPESIFIKASI PRODUK</a>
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