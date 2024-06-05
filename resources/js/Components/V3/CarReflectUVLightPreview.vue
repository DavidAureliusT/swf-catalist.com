<template>
    <!-- <div class="absolute inset-0 z-10 bg-gradient-to-b from-black to-transparent">
    </div> -->
    <img src="@/../images/line-reflected.png" style="transform: scaleX(-1);" class="absolute top-0 left-[30%]" alt="">
    <div class="absolute top-0 aspect-square h-full w-full bg-gradient-to-b from-black via-black to-transparent transition-all duration-[1800ms] ease-out" :class="lineOverlayPositionClasses" ></div>
    <img src="@/../images/tesla.png" style="transform: scaleX(-1); filter: contrast(1.3) brightness(1.2);" class="absolute bottom-0 transition-all duration-1000 ease-out" :class="carPositionClasses"></img>
</template>

<script setup>
import { onMounted, ref } from 'vue';

onMounted(() => {
    carPositionClasses.value = '-left-[100%]'
    setTimeout(function () {
        carPositionClasses.value = '-left-40'
    }, (0.1 * 1000));
    lineOverlayPositionClasses.value = '-left-0'
    setTimeout(function () {
        lineOverlayPositionClasses.value = '-left-[100%]'
    }, (1 * 1000));
});

const carPositionClasses = ref('');
const lineOverlayPositionClasses = ref('');

</script>