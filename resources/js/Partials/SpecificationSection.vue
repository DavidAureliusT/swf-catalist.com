<script setup>
import CarReflectUVLightPreview from '@/Components/CarReflectUVLightPreview.vue';
import SpecificationDisplay from '@/Components/SpecificationDisplay.vue';
import ComparationSpecificationDisplay from '@/Components/ComparationSpecificationDisplay.vue';

import { PhArrowRight, PhArrowLeft, PhSquareSplitHorizontal } from "@phosphor-icons/vue";

import { onMounted, ref } from 'vue';

const SAVVY_BLACK_SPEC_TABLE = { uvr: 100, irr: 90, tser: 58 };
const SAVVY_BLACK_SPEC_VLT_LEVEL = { 40: 30, 60: 14, 80: 6 };
const SIGNATURE_BLACK_SPEC_TABLE = { uvr: 100, irr: 99, tser: 65 };
const SIGNATURE_BLACK_SPEC_VLT_LEVEL = { 40: 35, 60: 20, 80: 10 };

const _activeTypePreview = ref('Signature Black')
const _isShowComparation = ref(false);

const _isOnThreshold = ref(true);

const _scrollValue = ref(0);
const _windowHeight = ref(0);

onMounted(() => { scrollFunction() });
window.onscroll = () => { scrollFunction() };

function scrollFunction() {
    _scrollValue.value = document.documentElement.scrollTop;
    _windowHeight.value = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (document.documentElement.scrollTop >= 1305) {
        _isOnThreshold.value = true;
    }
}

</script>

<template>
    <section id="SpecificationSection" class="h-svh relative">

        <div id="PreviewMode" class="absolute inset-0 transition-all" :class="{ 'opacity-0': _isShowComparation }">
            <div id="selectType" class="relative container py-4">
                <div class="container grid place-items-center">
                    <div class="md:w-[50vw] p-2 text-center text-xl uppercase font-bold rounded-full" 
                        :class="{
                            'w-[20rem] flex-none uppercase font-bold text-center transition-all': true,
                            'bg-[#C9C9C9] hover:shadow-inner': _activeTypePreview == 'Savvy Black',
                            'bg-[#AF865E] shadow-inner text-white': _activeTypePreview == 'Signature Black'
                        }">
                        <div class="flex justify-between items-center">
                            <div class="hover:opacity-50 cursor-pointer" @click="_activeTypePreview = _activeTypePreview == 'Signature Black' ?  'Savvy Black' : 'Signature Black'" >
                                <ph-arrow-left :size="18" />
                            </div>
                            <p>{{ _activeTypePreview }}</p>
                            <div class="hover:opacity-50 cursor-pointer" @click="_activeTypePreview = _activeTypePreview == 'Signature Black' ?  'Savvy Black' : 'Signature Black'" >
                                <ph-arrow-right :size="18" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div id="specificationDisplay" class="relative container overflow-hidden ">
                <div v-if="_isOnThreshold" v-show="_activeTypePreview == 'Savvy Black'">
                    <SpecificationDisplay :vlt="SAVVY_BLACK_SPEC_VLT_LEVEL" :uvr="SAVVY_BLACK_SPEC_TABLE.uvr" :irr="SAVVY_BLACK_SPEC_TABLE.irr" :tser="SAVVY_BLACK_SPEC_TABLE.tser" />
                </div>
                <div v-if="_isOnThreshold" v-show="_activeTypePreview == 'Signature Black'">
                    <SpecificationDisplay :vlt="SIGNATURE_BLACK_SPEC_VLT_LEVEL" :uvr="SIGNATURE_BLACK_SPEC_TABLE.uvr" :irr="SIGNATURE_BLACK_SPEC_TABLE.irr" :tser="SIGNATURE_BLACK_SPEC_TABLE.tser" />
                </div>
            </div>

            <div id="carReflectUVLightPreview" class="hidden md:block relative h-[55vh] mt-8 mb-10 overflow-hidden">
                <CarReflectUVLightPreview v-if="_isOnThreshold" class="transition-all" />
            </div>
        </div>

        <div id="ComparationMode" v-if="_isShowComparation" class="absolute inset-0 opacity-0 transition-all" :class="{ 'opacity-100': _isShowComparation }">
            <div class="container grid grid-cols-2">
                <div class="col-span-1 pr-1">
                    <div class="py-4 mb-4 flex">
                        <div class="py-3 bg-[#C9C9C9] w-full px-[1vw] shadow-inner uppercase font-bold text-center transition-all">Savvy Black</div>
                    </div>
                    <ComparationSpecificationDisplay :default_brightness="100" :vlt="SAVVY_BLACK_SPEC_VLT_LEVEL" :uvr="SAVVY_BLACK_SPEC_TABLE.uvr" :irr="SAVVY_BLACK_SPEC_TABLE.irr" :tser="SAVVY_BLACK_SPEC_TABLE.tser" />
                </div>
                <div class="col-span-1 pl-1">
                    <div class="py-4 mb-4 flex">
                        <div class="py-3 bg-[#AF865E] text-white w-full px-[1vw] shadow-inner uppercase font-bold text-center transition-all">Signature Black</div>
                    </div>
                    <ComparationSpecificationDisplay :default_brightness="88" :vlt="SIGNATURE_BLACK_SPEC_VLT_LEVEL" :uvr="SIGNATURE_BLACK_SPEC_TABLE.uvr" :irr="SIGNATURE_BLACK_SPEC_TABLE.irr" :tser="SIGNATURE_BLACK_SPEC_TABLE.tser" />
                </div>
            </div>
        </div>

        <div class="h-full">
            <div class="absolute bottom-10 inset-x-0 grid place-items-center md:place-items-start container">
                <button @click="_isShowComparation = !_isShowComparation" class="primary_button border-black text-black hover:bg-gray-200 flex gap-4" :class="{ 'bg-gray-50 text-black shadow-inner': _isShowComparation }">
                    <PhSquareSplitHorizontal class="text-base aspect-square" weight="fill" />
                    Comparation
                </button>
            </div>
        </div>

    </section>
</template>