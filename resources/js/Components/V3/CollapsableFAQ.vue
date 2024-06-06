<template>
    <div @click="_show = !_show" class="py-[24px] cursor-pointer border-b border-light/30">
        <div class="flex justify-between items-center">
            <p class="text-white font-bold uppercase">{{ props.question }}</p>
            <button class="text-white uppercase">
                <PhPlus v-show="!_show" />
                <PhMinus v-show="_show" />
            </button>
        </div>
        <div class="transition-all ease-in-out duration-700 overflow-hidden" :class="{
            'h-0 py-1 pr-10' : !_show,
            'h-[84px] py-1 pr-10' : _show,
        }"  >
            <p class="text-light">{{ props.answer }}</p>
        </div>
    </div>
</template>

<script setup>
import { PhPlus, PhMinus  } from "@phosphor-icons/vue";
import { ref } from 'vue';

const props = defineProps({
    question : String,
    answer : String,
})

const _show = ref(false);

</script>