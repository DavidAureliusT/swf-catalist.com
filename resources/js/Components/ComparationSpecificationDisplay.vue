<template>
    <div style="background-image: url('images/road.jpg');" class="bg-cover w-full md:aspect-[8/7] aspect-[8/10]" :style="`filter: brightness(${default_brightness-(_selectedLevel/3)}%);`"></div>
    <div class="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mt-4">
        <div class="col-span-1">
            <p class="font-display leading-none text-[4rem] text-center">{{ vlt[_selectedLevel] }}%</p>
            <p class="text-[0.6rem] text-center">Visible Light Transmission</p>
            <div class="flex gap-6 my-2">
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
            <p class="font-display leading-none text-[4rem] text-center">{{ uvr }}%</p>
            <p class="text-[0.6rem] text-center">UV Rejection</p>
        </div>
        <div class="col-span-1">
            <p class="font-display leading-none text-[4rem] text-center">{{ irr }}%</p>
            <p class="text-[0.6rem] text-center">IR Rejection</p>
        </div>
        <div class="col-span-1">
            <p class="font-display leading-none text-[4rem] text-center">{{ tser }}%</p>
            <p class="text-[0.6rem] text-center">Total Solar Energy Rejection</p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
    default_brightness: Number,
    vlt: Object,
    uvr: Number,
    irr: Number,
    tser: Number,
})

const _selectedLevel = ref(40);

</script>