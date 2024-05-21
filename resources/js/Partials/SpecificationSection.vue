<template>
    <div class="fixed top-4 left-4">
        <p class="text-center text-3xl">{{ _scrollValue }} / {{ _windowHeight }} </p>
    </div>
    <section id="SpecificationSection">
        <div class="h-[95svh] relative">
            <div id="PreviewSpecificationMode" class="absolute inset-0 transition-all"
            :class="{ 'opacity-0' : _showComparation }">
                <div id="selectType" class="relative container py-4 px-[18rem]">
                    <div class="flex cursor-pointer">
                        <div @click="_activeType = 'Savvy Black'" :class="{
                            'bg-white hover:shadow-inner border': _activeType != 'Savvy Black',
                            'bg-gray-900 shadow-inner text-white': _activeType == 'Savvy Black'
                        }" class="flex-1 py-3 uppercase font-bold text-2xl text-center rounded-l-full transition-all">Savvy Black</div>
                        <div @click="_activeType = 'Signature Black'" :class="{
                            'bg-white hover:shadow-inner border': _activeType != 'Signature Black',
                            'bg-yellow-300 shadow-inner': _activeType == 'Signature Black'
                        }" class="flex-1 py-3 uppercase font-bold text-2xl text-center rounded-r-full transition-all">Signature Black</div>
                    </div>
                </div>
                <div id="specificationDisplay" class="relative h-[27vh] mt-10 container overflow-hidden">
                    <SpecificationDisplay v-if="_isScrolled" v-show="_activeType == 'Savvy Black'" :vlt="SAVVY_BLACK_SPEC_VLT_LEVEL" :uvr="SAVVY_BLACK_SPEC_TABLE.uvr" :irr="SAVVY_BLACK_SPEC_TABLE.irr" :tser="SAVVY_BLACK_SPEC_TABLE.tser" />
                    <SpecificationDisplay v-if="_isScrolled" v-show="_activeType == 'Signature Black'" :vlt="SIGNATURE_BLACK_SPEC_VLT_LEVEL" :uvr="SIGNATURE_BLACK_SPEC_TABLE.uvr" :irr="SIGNATURE_BLACK_SPEC_TABLE.irr" :tser="SIGNATURE_BLACK_SPEC_TABLE.tser" />
                </div>
                <div id="carReflectUVLightPreview" class="relative h-[55vh] mt-8 mb-10 overflow-hidden">
                    <CarReflectUVLightPreview v-if="_isScrolled" class="transition-all" />
                </div>
            </div>
            <div v-if="_showComparation" id="ComparationSpecificationMode" 
            class="absolute inset-0 opacity-0 transition-all"
            :class="{ 'opacity-100' : _showComparation }">
                <div class="container flex gap-4">
                    <div class="flex-1">
                        <div class="py-4 mb-16 flex">
                            <div class="py-3 bg-gray-900 text-white w-fit px-20 shadow-inner uppercase font-bold text-2xl text-center rounded-full transition-all">Savvy Black</div>
                        </div>
                        <div class="w-full bg-black/20 aspect-[8/6] rounded-2xl relative"></div>
                    </div>
                    <div class="flex-1">
                        <div class="py-4 mb-16 flex flex-row-reverse">
                            <div class="py-3 bg-yellow-300 w-fit px-20 shadow-inner uppercase font-bold text-2xl text-center rounded-full transition-all">Signature Black</div>
                        </div>
                        <div class="w-full bg-black/20 aspect-[8/6] rounded-2xl"></div>
                    </div>
                </div>
                
            </div>

            <div class="container h-full">
                <button @click="_showComparation = !_showComparation" 
                class="absolute bottom-10 primary_button border-black text-black hover:bg-black hover:text-white flex gap-4" 
                :class="{ 'bg-black text-white': _showComparation }">
                    <div class="w-11 h-5 aspect-square flex gap-1">
                        <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-br-lg"></div>
                        <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-bl-lg"></div>
                    </div>
                    <p>Comparation</p>
                </button>
            </div>
        </div>
    </section>
</template>

<script setup>
import CarReflectUVLightPreview from '@/Components/CarReflectUVLightPreview.vue';
import SpecificationDisplay from '@/Components/SpecificationDisplay.vue';

import { onMounted, ref } from 'vue';

const _activeType = ref('Signature Black')

const SAVVY_BLACK_SPEC_TABLE = { uvr: 100, irr: 90, tser: 58 };
const SAVVY_BLACK_SPEC_VLT_LEVEL = { 40: 30, 60: 14, 80: 6 };
const SIGNATURE_BLACK_SPEC_TABLE = { uvr: 100, irr: 99, tser: 65 };
const SIGNATURE_BLACK_SPEC_VLT_LEVEL = { 40: 35, 60: 20, 80: 10 };

const _showComparation = ref(false);

const _isScrolled = ref(false);
const _scrollValue = ref(0);
const _windowHeight = ref(0);

onMounted(() => { scrollFunction() });

window.onscroll = function () { scrollFunction() };

function scrollFunction() {
    _scrollValue.value = document.documentElement.scrollTop;
    _windowHeight.value = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (document.documentElement.scrollTop >= 1305) {
        _isScrolled.value = true;
    } else {
        // _isScrolled.value = false;
    }
}

</script>
