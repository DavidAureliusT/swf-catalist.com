<script setup>
import CarReflectUVLightPreview from '@/Components/CarReflectUVLightPreview.vue';
import SpecificationDisplay from '@/Components/SpecificationDisplay.vue';
import ComparationSpecificationDisplay from '@/Components/ComparationSpecificationDisplay.vue';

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
            <div id="selectType" class="relative container py-4">
                <!-- <div class="flex justify-center cursor-pointer">
                    <div @click="_activeTypePreview = 'Savvy Black'" :class="{
                        'w-[20rem] flex-none py-3 uppercase text-2xl text-center rounded-l-full transition-all bg-[#C9C9C9]': true,
                        'hover:shadow-inner': _activeTypePreview != 'Savvy Black',
                        'font-bold shadow-inner': _activeTypePreview == 'Savvy Black'
                    }">Savvy Black</div>
                    <div @click="_activeTypePreview = 'Signature Black'" :class="{
                        'w-[20rem] flex-none py-3 uppercase text-2xl text-center rounded-r-full transition-all bg-[#AF865E] text-white': true,
                        'hover:shadow-inner': _activeTypePreview != 'Signature Black',
                        'font-bold shadow-inner text-white': _activeTypePreview == 'Signature Black'
                    }">Signature Black</div>
                </div> -->
                <div class="container grid place-items-center">
                    <div class="md:w-[50rem] p-5 text-center text-xl uppercase font-bold rounded-full" 
                        :class="{
                            'w-[20rem] flex-none uppercase font-bold text-center transition-all': true,
                            'bg-[#C9C9C9] hover:shadow-inner': _activeTypePreview == 'Savvy Black',
                            'bg-[#AF865E] shadow-inner text-white': _activeTypePreview == 'Signature Black'
                        }">
                        <div class="flex justify-between">
                            <div class="hover:opacity-50 cursor-pointer" @click="_activeTypePreview = _activeTypePreview == 'Signature Black' ?  'Savvy Black' : 'Signature Black'" >🡠</div>
                            <p>{{ _activeTypePreview }}</p>
                            <div class="hover:opacity-50 cursor-pointer" @click="_activeTypePreview = _activeTypePreview == 'Signature Black' ?  'Savvy Black' : 'Signature Black'" >🡢</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- <div class="md:hidden w-full py-4 px-3 text-center container uppercase font-bold" 
                    :class="{
                        'w-[20rem] flex-none py-3 uppercase font-bold text-center transition-all': true,
                        'bg-[#C9C9C9] hover:shadow-inner': _activeTypePreview == 'Savvy Black',
                        'bg-[#AF865E] shadow-inner text-white': _activeTypePreview == 'Signature Black'
                    }">
                <div class="flex justify-between">
                    <div @click="_activeTypePreview = _activeTypePreview == 'Signature Black' ?  'Savvy Black' : 'Signature Black'" >🡠</div>
                    <p>{{ _activeTypePreview }}</p>
                    <div @click="_activeTypePreview = _activeTypePreview == 'Signature Black' ?  'Savvy Black' : 'Signature Black'" >🡢</div>
                </div>
            </div> -->

            <div id="specificationDisplay" class="relative lg:h-[30vh] md:h-[45vh] sm:h-svh container overflow-hidden mt-8">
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
                        <div class="py-3 bg-[#C9C9C9] w-fit px-10 shadow-inner uppercase font-bold text-center transition-all">Savvy Black</div>
                    </div>
                    <ComparationSpecificationDisplay :default_brightness="100" :vlt="SAVVY_BLACK_SPEC_VLT_LEVEL" :uvr="SAVVY_BLACK_SPEC_TABLE.uvr" :irr="SAVVY_BLACK_SPEC_TABLE.irr" :tser="SAVVY_BLACK_SPEC_TABLE.tser" />
                </div>
                <div class="col-span-1 pl-1">
                    <div class="py-4 mb-4 flex">
                        <div class="py-3 bg-[#AF865E] text-white w-fit px-10 shadow-inner uppercase font-bold text-center transition-all">Signature Black</div>
                    </div>
                    <ComparationSpecificationDisplay :default_brightness="88" :vlt="SIGNATURE_BLACK_SPEC_VLT_LEVEL" :uvr="SIGNATURE_BLACK_SPEC_TABLE.uvr" :irr="SIGNATURE_BLACK_SPEC_TABLE.irr" :tser="SIGNATURE_BLACK_SPEC_TABLE.tser" />
                </div>
            </div>
        </div>

        <div class=" h-full">
            <div class="absolute bottom-10 inset-x-0 grid place-items-center md:place-items-start container">
                <button @click="_isShowComparation = !_isShowComparation" class="primary_button border-black text-black hover:bg-gray-200 flex gap-4" :class="{ 'bg-gray-50 text-black shadow-inner': _isShowComparation }">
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