<script setup>
import InstagramPhoto from '@/Components/InstagramPhoto.vue';
const photos = [
    'images/wf-services/3.jpg',
    'images/wf-services/2.jpg',
    'images/wf-services/4.jpg',
    'images/wf-services/8.jpg',
    'images/wf-services/9.jpg',
    'images/wf-services/11.jpg',
    'images/wf-services/12.jpg',
    'images/wf-services/13.jpg',
    'images/wf-services/14.jpg',
    'images/wf-services/15.jpg',
]
</script>
<template>
    <section id="GalerySection" class="lg:h-svh">
        <div class="relative container pt-28 pb-32 overflow-hidden">
            <h2 class="font-display text-black md:text-center leading-none text-[5rem]">Galery</h2>
            <div class="grid grid-cols-3 lg:grid-cols-5 gap-3 mt-8">
                <InstagramPhoto v-for="(photo, index) in photos" :key="index" :image_url="photo" />
            </div>
        </div>
    </section>
</template>