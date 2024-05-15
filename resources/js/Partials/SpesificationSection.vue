<template>
    <section id="SpesificationSection">

        <!-- Select Type -->
        <!-- <div class="h-24"></div> -->
        <div class="relative container py-4 lg:px-64">
            <div class="flex">
                <div @click="_activeType = 'Savvy Black'" :class="{
                    'bg-white' : _activeType != 'Savvy Black',
                    'bg-gray-900 text-white' : _activeType == 'Savvy Black'
                }" class="flex-1 py-3 uppercase font-bold text-2xl text-center rounded-l-full transition-all">Savvy Black</div>
                <div @click="_activeType = 'Signature Black'" :class="{
                    'bg-white' : _activeType != 'Signature Black',
                    'bg-yellow-300' : _activeType == 'Signature Black'
                }" class="flex-1 py-3 uppercase font-bold text-2xl text-center rounded-r-full transition-all">Signature Black</div>
            </div>
        </div>

        <!-- Spesification Display -->
        <div class="relative container">
            <div v-show="_activeType == 'Savvy Black'" class="flex transition-all mt-10">
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SIGNATURE_BLACK_SPEC_TABLE[_signatureBlackDarknessLevel].vlt }}%</h1>
                    <p class="text-xl text-center leading-relaxed">Visible Light Transmission</p>
                    <div class="flex mt-3 gap-6 mx-4">
                        <div class="flex-1 grid place-items-center" v-for="(type, index) in Object.entries(SIGNATURE_BLACK_SPEC_TABLE)" :key="index">
                            <button class="w-full text-xl aspect-square rounded-full grid place-items-center hover:bg-black hover:text-white hover:border-transparent transition-all"
                                @click="_signatureBlackDarknessLevel = type[0]"
                                :class="{
                                    'bg-white text-black': _signatureBlackDarknessLevel != type[0],
                                    'bg-black text-white': _signatureBlackDarknessLevel == type[0]
                                }">{{ type[0] }}</button>
                        </div>
                    </div>
                </div>
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SIGNATURE_BLACK_SPEC_TABLE[_signatureBlackDarknessLevel].uvr }}%</h1>
                    <p class="text-xl text-center leading-relaxed">UV Rejection</p>
                </div>
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SIGNATURE_BLACK_SPEC_TABLE[_signatureBlackDarknessLevel].irr }}%</h1>
                    <p class="text-xl text-center leading-relaxed">IR Rejection</p>
                </div>
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SIGNATURE_BLACK_SPEC_TABLE[_signatureBlackDarknessLevel].tser }}%</h1>
                    <p class="text-xl text-center leading-relaxed">Total Solar Energy Rejection</p>
                </div>
            </div>

            <div v-show="_activeType == 'Signature Black'" class="flex transition-all mt-10">
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SAVVY_BLACK_SPEC_TABLE[_savvyBlackDarknessLevel].vlt }}%</h1>
                    <p class="text-xl text-center leading-relaxed">Visible Light Transmission</p>
                    <div class="flex mt-3 gap-6 mx-4">
                        <div class="flex-1 grid place-items-center" v-for="(type, index) in Object.entries(SAVVY_BLACK_SPEC_TABLE)" :key="index">
                            <button class="w-full text-xl aspect-square rounded-full grid place-items-center hover:bg-black hover:text-white hover:border-transparent transition-all"
                                @click="_savvyBlackDarknessLevel = type[0]"
                                :class="{
                                    'bg-white text-black': _savvyBlackDarknessLevel != type[0],
                                    'bg-black text-white': _savvyBlackDarknessLevel == type[0]
                                }">{{ type[0] }}</button>
                        </div>
                    </div>
                </div>
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SAVVY_BLACK_SPEC_TABLE[_savvyBlackDarknessLevel].uvr }}%</h1>
                    <p class="text-xl text-center leading-relaxed">UV Rejection</p>
                </div>
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SAVVY_BLACK_SPEC_TABLE[_savvyBlackDarknessLevel].irr }}%</h1>
                    <p class="text-xl text-center leading-relaxed">IR Rejection</p>
                </div>
                <div class="flex-1">
                    <h1 class="font-display text-7xl lg:text-[11rem] text-center">{{ SAVVY_BLACK_SPEC_TABLE[_savvyBlackDarknessLevel].tser }}%</h1>
                    <p class="text-xl text-center leading-relaxed">Total Solar Energy Rejection</p>
                </div>
            </div>
        </div>

        <!-- small -->
        <!-- <div class="container">
            <p class="text-lg text-body text-center">{{ _isScrolled }} - {{ _scrollValue }}</p>
        </div> -->

        <!-- Preview -->
        <div class="relative lg:h-[55vh] overflow-hidden">
            <div class="container h-full">
                <button class="absolute bottom-0 primary_button border-black text-black hover:bg-black hover:text-white flex gap-4">
                    <div class="w-11 h-5 aspect-square flex gap-1">
                        <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-br-lg"></div>
                        <div class="flex-1 bg-black ring-1 ring-white rounded-sm rounded-bl-lg"></div>
                    </div>
                    <p>Comparation</p>
                </button>
            </div>
            <div class="absolute inset-0">
                <!-- <p class="text-center font-display text-9xl absolute inset-0 grid place-items-center">{{ _isScrolled }} - {{ _scrollValue }}</p> -->
                <img src="../../images/tesla.png" class="absolute top-0 -right-56 transition-all duration-1000 ease-out" :class="{ '-right-[100%]' : !_isScrolled }"></img>
            </div>
        </div>

        


    </section>
</template>

<script setup>
import { ref } from 'vue';

const _activeType = ref('Signature Black')

const SAVVY_BLACK_SPEC_TABLE = {
    20 : { vlt: 74, uvr: 100, irr: 90, tser: 58 },
    40 : { vlt: 30, uvr: 100, irr: 90, tser: 58 },
    60 : { vlt: 14, uvr: 100, irr: 90, tser: 58 },
    80 : { vlt: 6, uvr: 100, irr: 90, tser: 58 },
  };
  const SIGNATURE_BLACK_SPEC_TABLE = {
    20 : { vlt: 62, uvr: 100, irr: 99, tser: 65 },
    40 : { vlt: 35, uvr: 100, irr: 99, tser: 65 },
    60 : { vlt: 20, uvr: 100, irr: 99, tser: 65 },
    80 : { vlt: 10, uvr: 100, irr: 99, tser: 65 },
  };

const _savvyBlackDarknessLevel = ref(20);
const _signatureBlackDarknessLevel = ref(20);
const _showComparation = ref(false);
const _isScrolled = ref(false);
const _scrollValue = ref(0);

window.onscroll = function() {myFunction()};

function myFunction() {
    if (document.documentElement.scrollTop > 1300) {
        _isScrolled.value = true;
    } else {
        _isScrolled.value = false;
    }
    _scrollValue.value = document.documentElement.scrollTop;
}

</script>