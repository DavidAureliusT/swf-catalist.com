<template>
    <div class="absolute inset-0 -z-10">
        <img src="../../images/tesla.png" class="absolute top-0 transition-all duration-1000 ease-out" :class="carPositionClasses"></img>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

onMounted(() => {
    carPositionClasses.value = '-right-[100%]'
    setTimeout(function () {
        carPositionClasses.value = '-right-56'
    }, (0.1 * 1000));
});

const carPositionClasses = ref('');


</script>