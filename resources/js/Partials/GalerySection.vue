<script setup>
import InstagramPhoto from '@/Components/InstagramPhoto.vue';
const photos = [
    'images/wf-services/3.jpg',
    'images/wf-services/2.jpg',
    'images/wf-services/4.jpg',
    'images/wf-services/9.jpg',
    'images/wf-services/11.jpg',
    'images/wf-services/14.jpg',
]
</script>
<template>
    <section id="GalerySection">
        <div class="relative pt-28 pb-32 overflow-hidden container">
            <h2 class="font-display text-[5rem] text-black md:text-center leading-none">Galery</h2>
            <div class="gap-3 grid grid-cols-3 lg:grid-cols-5 mt-8">
                <InstagramPhoto v-for="(photo, index) in photos" :key="index" :image_url="photo" />
            </div>
        </div>
    </section>
</template>