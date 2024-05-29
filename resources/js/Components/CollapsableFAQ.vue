<template>
    <div @click="_show = !_show" class="border-b-2 py-10 cursor-pointer">
        <div class="flex justify-between items-start">
            <p class="text-lg font-bold uppercase">{{ props.question }}</p>
            <button class="text-2xl uppercase">{{ _show ? '-' : '+' }}</button>
        </div>
        <div class="py-1 pr-10" :class="{'hidden' : !_show }"  >
            <p>{{ props.answer }}</p>
        </div>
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