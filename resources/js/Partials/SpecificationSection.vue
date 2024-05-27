<script setup>
import CarReflectUVLightPreview from '@/Components/CarReflectUVLightPreview.vue';
import SpecificationDisplay from '@/Components/SpecificationDisplay.vue';

import { onMounted, ref } from 'vue';

/**
 * * Preview Savvy & Signature Black (Destop)
 * *    Ganti Tipe WF (Destop)
 * *    Tampilan Spec (Destop)
 * *       Ganti Level Keredupan (Destop)
 * *    Tampilkan Animasi Mobil (Destop)
 * 
 * ? Comparation Savvy & Signature Black
 * ?    Tampilan preview tampilan
 * ?        Tampilan Spec
 * ?            Ganti Level Keredupan
 * 
 * * Tombol ganti mode
 */

const SAVVY_BLACK_SPEC_TABLE = { uvr: 100, irr: 90, tser: 58 };
const SAVVY_BLACK_SPEC_VLT_LEVEL = { 40: 30, 60: 14, 80: 6 };
const SIGNATURE_BLACK_SPEC_TABLE = { uvr: 100, irr: 99, tser: 65 };
const SIGNATURE_BLACK_SPEC_VLT_LEVEL = { 40: 35, 60: 20, 80: 10 };

const _activeTypePreview = ref('Signature Black')
const _isShowComparation = ref(false);

const _isOnThreshold = ref(false);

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

            <div id="selectType" class="relative container py-4 px-[18rem]">
                <div class="flex cursor-pointer">
                    <div @click="_activeTypePreview = 'Savvy Black'" :class="{
                        'flex-1 py-3 uppercase font-bold text-2xl text-center rounded-l-md transition-all': true,
                        'bg-white hover:shadow-inner border': _activeTypePreview != 'Savvy Black',
                        'bg-gray-900 shadow-inner text-white': _activeTypePreview == 'Savvy Black'
                    }">Savvy Black</div>
                    <div @click="_activeTypePreview = 'Signature Black'" :class="{
                        'flex-1 py-3 uppercase font-bold text-2xl text-center rounded-r-md transition-all': true,
                        'bg-white hover:shadow-inner border': _activeTypePreview != 'Signature Black',
                        'bg-yellow-300 shadow-inner': _activeTypePreview == 'Signature Black'
                    }">Signature Black</div>
                </div>
            </div>

            <div id="specificationDisplay" class="relative h-[27vh] mt-10 container overflow-hidden">
                <div v-if="_isOnThreshold" v-show="_activeTypePreview == 'Savvy Black'">
                    <SpecificationDisplay :vlt="SAVVY_BLACK_SPEC_VLT_LEVEL" :uvr="SAVVY_BLACK_SPEC_TABLE.uvr" :irr="SAVVY_BLACK_SPEC_TABLE.irr" :tser="SAVVY_BLACK_SPEC_TABLE.tser" />
                </div>
                <div v-if="_isOnThreshold" v-show="_activeTypePreview == 'Signature Black'">
                    <SpecificationDisplay :vlt="SIGNATURE_BLACK_SPEC_VLT_LEVEL" :uvr="SIGNATURE_BLACK_SPEC_TABLE.uvr" :irr="SIGNATURE_BLACK_SPEC_TABLE.irr" :tser="SIGNATURE_BLACK_SPEC_TABLE.tser" />
                </div>
            </div>

            <div id="carReflectUVLightPreview" class="relative h-[55vh] mt-8 mb-10 overflow-hidden">
                <CarReflectUVLightPreview v-if="_isOnThreshold" class="transition-all" />
            </div>
        </div>

        <div id="ComparationMode" v-if="_isShowComparation" class="absolute inset-0 opacity-0 transition-all bg-black" :class="{ 'opacity-100': _isShowComparation }">
            <div class="container flex gap-4 mt-12">
                <div class="flex-1">
                    <div class="py-4 mb-4 flex">
                        <div class="py-3 bg-gray-900 text-white border border-white w-fit px-10 shadow-inner uppercase font-bold text-center rounded-md transition-all">Savvy Black</div>
                    </div>
                    <div style="background-image: url('images/road.jpg');" class="bg-cover w-full aspect-[8/7] rounded-lg relative"></div>
                    
                    <div class="grid grid-cols-4 mt-8">
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">30%</p>
                            <p class="text-[0.6rem] text-white text-center">Visible Light Transmission</p>
                            <div class="flex gap-6 mt-4">
                                <div class="flex-1 text-white bg-body hover:text-black hover:bg-white cursor-pointer rounded-full aspect-square grid place-items-center">40</div>
                                <div class="flex-1 text-white bg-body hover:text-black hover:bg-white cursor-pointer rounded-full aspect-square grid place-items-center">60</div>
                                <div class="flex-1 text-white bg-body hover:text-black hover:bg-white cursor-pointer rounded-full aspect-square grid place-items-center">80</div>
                            </div>
                        </div>
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">100%</p>
                            <p class="text-[0.6rem] text-white text-center">UV Rejection</p>
                        </div>
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">90%</p>
                            <p class="text-[0.6rem] text-white text-center">IR Rejection</p>
                        </div>
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">58%</p>
                            <p class="text-[0.6rem] text-white text-center">Total Solar Energy Rejection</p>
                        </div>
                    </div>

                </div>
                <div class="flex-1">
                    <div class="py-4 mb-4 flex flex-row-reverse">
                        <div class="py-3 bg-yellow-300 w-fit px-10 shadow-inner uppercase font-bold text-center rounded-md transition-all">Signature Black</div>
                    </div>
                    <div style="background-image: url('images/road.jpg');" class="bg-cover w-full aspect-[8/7] rounded-lg"></div>
                    <div class="grid grid-cols-4 mt-8">
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">35%</p>
                            <p class="text-[0.6rem] text-white text-center">Visible Light Transmission</p>
                            <div class="flex gap-6 mt-4">
                                <div class="flex-1 text-white bg-body hover:text-black hover:bg-white cursor-pointer rounded-full aspect-square grid place-items-center">40</div>
                                <div class="flex-1 text-white bg-body hover:text-black hover:bg-white cursor-pointer rounded-full aspect-square grid place-items-center">60</div>
                                <div class="flex-1 text-white bg-body hover:text-black hover:bg-white cursor-pointer rounded-full aspect-square grid place-items-center">80</div>
                            </div>
                        </div>
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">100%</p>
                            <p class="text-[0.6rem] text-white text-center">UV Rejection</p>
                        </div>
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">99%</p>
                            <p class="text-[0.6rem] text-white text-center">IR Rejection</p>
                        </div>
                        <div class="col-span-1">
                            <p class="font-display leading-none text-white text-[4rem] text-center">65%</p>
                            <p class="text-[0.6rem] text-white text-center">Total Solar Energy Rejection</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="container h-full">
            <button @click="_isShowComparation = !_isShowComparation" class="absolute bottom-10 primary_button border-black text-black hover:bg-gray-200 flex gap-4" :class="{ 'bg-gray-50 text-black shadow-inner': _isShowComparation }">
                <div class="w-11 h-5 aspect-square flex gap-1">
                    <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-br-lg"></div>
                    <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-bl-lg"></div>
                </div>
                <p>Comparation</p>
            </button>
        </div>

    </section>
</template>