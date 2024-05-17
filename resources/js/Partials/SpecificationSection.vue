<template>
    <section id="SpecificationSection">
        <p class="text-center">{{ _scrollValue }} - {{ _screenScrollValue }}</p>
        <div id="selectType" class="relative container pt-4 pb-4 lg:px-64">
            <div class="flex cursor-pointer">
                <div @click="_activeType = 'Savvy Black'" :class="{
                    'bg-white hover:shadow-inner border' : _activeType != 'Savvy Black',
                    'bg-gray-900 shadow-inner text-white' : _activeType == 'Savvy Black'
                }" class="flex-1 py-3 uppercase font-bold text-2xl text-center rounded-l-full transition-all">Savvy Black</div>
                <div @click="_activeType = 'Signature Black'" :class="{
                    'bg-white hover:shadow-inner border' : _activeType != 'Signature Black',
                    'bg-yellow-300 shadow-inner' : _activeType == 'Signature Black'
                }" class="flex-1 py-3 uppercase font-bold text-2xl text-center rounded-r-full transition-all">Signature Black</div>
            </div>
        </div>
        <div id="specificationDisplay" class="relative lg:h-[27vh] mt-10 container overflow-hidden">
            <SpecificationDisplay v-if="_isScrolled" v-show="_activeType == 'Savvy Black'" 
            :vlt="SAVVY_BLACK_SPEC_VLT_LEVEL" 
            :uvr="SAVVY_BLACK_SPEC_TABLE.uvr"
            :irr="SAVVY_BLACK_SPEC_TABLE.irr"
            :tser="SAVVY_BLACK_SPEC_TABLE.tser"  />
            <SpecificationDisplay v-if="_isScrolled" v-show="_activeType == 'Signature Black'" 
            :vlt="SIGNATURE_BLACK_SPEC_VLT_LEVEL" 
            :uvr="SIGNATURE_BLACK_SPEC_TABLE.uvr"
            :irr="SIGNATURE_BLACK_SPEC_TABLE.irr"
            :tser="SIGNATURE_BLACK_SPEC_TABLE.tser"  />
        </div>
        <div id="preview" class="relative lg:h-[55vh] mt-8 mb-10 overflow-hidden">
            <div class="container h-full">
                <button class="absolute bottom-10 primary_button border-black text-black hover:bg-black hover:text-white flex gap-4">
                    <div class="w-11 h-5 aspect-square flex gap-1">
                        <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-br-lg"></div>
                        <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-bl-lg"></div>
                    </div>
                    <p>Comparation</p>
                </button>
            </div>
            <CarReflectUVLightPreview v-if="_isScrolled" />
        </div>
        
    </section>
</template>

<script setup>
import CarReflectUVLightPreview from '@/Components/CarReflectUVLightPreview.vue';
import SpecificationDisplay from '@/Components/SpecificationDisplay.vue';


import { onMounted, ref } from 'vue';

const _activeType = ref('Signature Black')

const SAVVY_BLACK_SPEC_TABLE = {uvr: 100, irr: 90, tser: 58};
const SAVVY_BLACK_SPEC_VLT_LEVEL = { 20 : 74, 40 : 30, 60 : 14, 80 : 6 };
const SIGNATURE_BLACK_SPEC_TABLE = {uvr: 100, irr: 99, tser: 65};
const SIGNATURE_BLACK_SPEC_VLT_LEVEL = { 20 : 62, 40 : 35, 60 : 20, 80 : 10 };


const _showComparation = ref(false);

const _isScrolled = ref(false);
const _scrollValue = ref(0);
const _screenScrollValue = ref(0);

onMounted(() => {
    scrollFunction()
});

const screen = document.querySelector('#ClientScreen');
window.onscroll = function() {scrollFunction()};

screen.addEventListener('scroll', () => {
    _screenScrollValue.value = screen.scrollTop;
});
 
function scrollFunction() {
    _scrollValue.value = document.documentElement.scrollTop;
    _screenScrollValue.value = screen.scrollTop;

    if (document.documentElement.scrollTop >= 1305) {
        _isScrolled.value = true;
    } else {
        // _isScrolled.value = false;
    }
}

</script>