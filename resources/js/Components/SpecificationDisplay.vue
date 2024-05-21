<template>
    <div :class="displayPositionClasses" class="flex absolute inset-x-0 transition-all duration-1000">
        <div class="flex-1">
            <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ vlt[_selectedLevel] }}%</h1>
            <p class="text-xl text-center leading-relaxed">Visible Light Transmission</p>
            <div class="flex mt-3 gap-12 mx-4">
                <div class="flex-1 grid place-items-center" v-for="(level, index) in Object.entries(vlt)" :key="index">
                    <button class="w-full text-2xl aspect-square rounded-full grid place-items-center hover:bg-black hover:text-white hover:border-transparent transition-all" 
                    @click="_selectedLevel = level[0]" 
                    :class="{
                        'bg-white text-black': _selectedLevel != level[0],
                        'bg-black text-white': _selectedLevel == level[0]
                    }">{{ level[0] }}</button>
                </div>
            </div>
        </div>
        <div class="flex-1">
            <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ uvr }}%</h1>
            <p class="text-xl text-center leading-relaxed">UV Rejection</p>
        </div>
        <div class="flex-1">
            <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ irr }}%</h1>
            <p class="text-xl text-center leading-relaxed">IR Rejection</p>
        </div>
        <div class="flex-1">
            <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ tser }}%</h1>
            <p class="text-xl text-center leading-relaxed">Total Solar Energy Rejection</p>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';

const props = defineProps({
    vlt: Object,
    uvr: Number,
    irr: Number,
    tser: Number,
})

const _selectedLevel = ref(40);

onMounted(() => {
    displayPositionClasses.value = '-bottom-[100%]'
    setTimeout(function () {
        displayPositionClasses.value = 'bottom-0'
    }, (1.7 * 1000));
});

const displayPositionClasses = ref('');

</script>