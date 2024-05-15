<template>
    <div class="flex justify-between" @click="_show = !_show">
        <p class="text-lg uppercase font-bold">{{ props.question }}</p>
        <button class="text-2xl uppercase">{{ _show ? '-' : '+' }}</button>
    </div>
    <div class="py-1" :class="{'hidden' : !_show }"  >
        <p class="text-sm">{{ props.answer }}</p>
    </div>
</template>


<script setup>
import { ref } from 'vue';

const props = defineProps({
    question : String,
    answer : String,

})

const _show = ref(false);

</script>