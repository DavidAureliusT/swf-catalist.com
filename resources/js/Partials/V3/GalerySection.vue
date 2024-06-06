<script setup>
import InstagramPhoto from '@/Components/V3/InstagramPhoto.vue';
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
    <section :class="[
        'h-svh relative flex items-center pb-[10vh]',
        'bg-gradient-to-r from-dark/70 to-transpaent']" id="Galery">
        <div :class="[
            'px-[70px] w-full',
            'grid grid-cols-5 gap-[25px]',
            ]">
            <div :class="['col-span-5']">
                <h3 class="text-lg font-bold text-white uppercase">Galery</h3>
            </div>
            <div :class="['col-span-4 row-span-2 aspect-[4/2.09] overflow-y-scroll']">
                <div class="grid grid-cols-4 gap-[25px]">
                    <InstagramPhoto v-for="(photo, index) in photos" :key="index" :image_url="photo" />
                </div>
            </div>
        </div>
    </section>
</template>