<template>
    <div :class="displayPositionClasses" class="grid gap-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 transition-all duration-1000">
        <div class="col-span-1">
            <h1 class="font-display leading-none text-[6rem] md:text-[9rem] lg:text-[11rem] text-center">{{ vlt[_selectedLevel] }}%</h1>
            <p class="text-xl text-center leading-relaxed">Visible Light Transmission</p>
            <div class="flex gap-12 justify-center my-3 mx-4">
                <button v-for="(level, index) in Object.entries(vlt)" :key="index" 
                class="w-10 md:w-14 text-lg aspect-square rounded-full grid place-items-center hover:bg-black hover:text-white hover:border-transparent transition-all" 
                @click="_selectedLevel = level[0]" 
                :class="{
                    'bg-white text-black': _selectedLevel != level[0],
                    'bg-black text-white': _selectedLevel == level[0]
                }">{{ level[0] }}</button>
            </div>
        </div>
        <div class="col-span-1">
            <h1 class="font-display leading-none text-[6rem] md:text-[9rem] lg:text-[11rem] text-center">{{ uvr }}%</h1>
            <p class="text-xl text-center leading-relaxed">UV Rejection</p>
        </div>
        <div class="col-span-1">
            <h1 class="font-display leading-none text-[6rem] md:text-[9rem] lg:text-[11rem] text-center">{{ irr }}%</h1>
            <p class="text-xl text-center leading-relaxed">IR Rejection</p>
        </div>
        <div class="col-span-1">
            <h1 class="font-display leading-none text-[6rem] md:text-[9rem] lg:text-[11rem] text-center">{{ tser }}%</h1>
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