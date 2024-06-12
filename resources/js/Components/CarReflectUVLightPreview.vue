<template>
    <div class="absolute inset-0 -z-10 bg-gradient-to-b from-[#FFFF] to-transparent">
        <img src="../../images/line-reflected.png" class="absolute -top-24 right-[25vw] w-[80vw] h-[55%] object-contain transition-all duration-1000" alt="">
        <div class="absolute top-0 aspect-square h-full w-full bg-gradient-to-b from-[#FFFF] via-[#FFFF] to-transparent transition-all duration-[1800ms] ease-out" :class="lineOverlayPositionClasses" ></div>
        <img src="../../images/tesla.png" class="absolute top-10 transition-all duration-1000 ease-out h-[40vh]" :class="carPositionClasses"></img>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

onMounted(() => {
    carPositionClasses.value = '-right-[100%]'
    setTimeout(function () {
        carPositionClasses.value = '-right-[10vw]'
    }, (0.1 * 1000));
    lineOverlayPositionClasses.value = '-right-0'
    setTimeout(function () {
        lineOverlayPositionClasses.value = '-right-[100%]'
    }, (1 * 1000));
});


const carPositionClasses = ref('');
const lineOverlayPositionClasses = ref('');


</script>