<script setup>
    import CarReflectUVLightPreview from '@/Components/V3/CarReflectUVLightPreview.vue';
    import { PhCamera } from "@phosphor-icons/vue";
    import { onMounted, ref } from 'vue';

    const SPEC_TABLE = { 
        'Savvy Black 40' : { type: 'Savvy Black', level: 40, vlt: 30, uvr: 100, irr: 90, tser: 58 },
        'Savvy Black 60' : { type: 'Savvy Black', level: 60, vlt: 14, uvr: 100, irr: 90, tser: 58 },
        'Savvy Black 80' : { type: 'Savvy Black', level: 80, vlt: 6, uvr: 100, irr: 90, tser: 58 },
        'Signature Black 40' : { type: 'Signature Black', level: 40, vlt: 35, uvr: 100, irr: 99, tser: 65 },
        'Signature Black 60' : { type: 'Signature Black', level: 60, vlt: 20, uvr: 100, irr: 99, tser: 65 },
        'Signature Black 80' : { type: 'Signature Black', level: 80, vlt: 10, uvr: 100, irr: 99, tser: 65 },
    };
    
    const _activeType = ref('Signature Black 40')
</script>

<template>
    <section :class="[
        'h-svh relative flex items-center',
        'bg-gradient-to-r from-dark/70 to-transparent',]" id="Performance">
        <!-- <div class="absolute right-0 left-0 top-0 bottom-0 -z-10" style="filter: brightness(.20) grayscale(100%);" >
            <img src="@/../images/daytime-background.jpg" alt="" class="h-full w-full object-cover">
        </div> -->
        <div :class="[
            'px-[70px] w-full',
            'grid grid-cols-5 gap-[25px]',
            ]">
            <div :class="['col-span-4']">
                <h3 class="text-lg font-bold text-white uppercase">Performance</h3>
            </div>
            <div :class="[
                'col-start-1 col-span-3',
            ]">
                <div class="flex justify-between gap-[16px]">
                    <div v-for="(spec, key) in SPEC_TABLE" :key="key" @click="_activeType = key" :class="{
                        'flex-1 rounded-md border-2 grid place-items-center' : _activeType == key,
                        'flex-none p-[10px] rounded-md border-2 flex items-center' :  _activeType != key,
                        'border-silver text-white font-bold uppercase' : spec.type == 'Savvy Black' && _activeType != key,
                        'border-gold text-white font-bold uppercase' : spec.type == 'Signature Black' && _activeType != key,
                        'bg-silver border-silver text-black font-bold uppercase' : spec.type == 'Savvy Black' && _activeType == key,
                        'bg-gold border-gold text-white font-bold uppercase' : spec.type == 'Signature Black' && _activeType == key,
                        'transition-all ease-in-out duration-500 cursor-pointer overflow-hidden whitespace-nowrap' : true
                    }">{{ _activeType == key ? key : spec.level }}</div>
                </div>
            </div>
            <div :class="[
                'col-start-1 col-span-1']">
                <h1 class="text-2xl text-white text-center font-display leading-none">{{ SPEC_TABLE[_activeType].vlt }}%</h1>
                <p class="text-sm text-white text-center">Visible Light Transmission</p>
            </div>
            <div :class="[
                'col-span-1']">
                <h1 class="text-2xl text-white text-center font-display leading-none">{{ SPEC_TABLE[_activeType].uvr }}%</h1>
                <p class="text-sm text-white text-center">UV Rejection</p>
            </div>
            <div :class="[
                'col-span-1']">
                <h1 class="text-2xl text-white text-center font-display leading-none">{{ SPEC_TABLE[_activeType].irr }}%</h1>
                <p class="text-sm text-white text-center">IR Rejection</p>
            </div>
            <div :class="[
                'col-span-1']">
                <h1 class="text-2xl text-white text-center font-display leading-none">{{ SPEC_TABLE[_activeType].tser }}%</h1>
                <p class="text-sm text-white text-center">Total Solar Energy Rejection</p>
            </div>
            <div :class="[
                'relative bg-light/10',
                'col-start-1 col-span-4 row-span-2 aspect-[5/2]']">
                <div class="grid place-items-center h-full"><PhCamera size="52" color="white" class="opacity-20" /></div>
                <!-- <CarReflectUVLightPreview /> -->
            </div>
        </div>
    </section>
</template>