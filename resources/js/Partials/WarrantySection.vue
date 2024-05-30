<script setup>
import { ref } from 'vue';

const cardNumber = ref('');
const validcode = '2019000600047449';
const response = ref('');

function checkWarranty() {
    response.value = "";
    if(cardNumber.value.length == 16) response.value = cardNumber.value == validcode ? "Registered. Valid until January 2029" : "Not Registered.";
}
</script>
<template>
    <section id="WarrantySection" class="h-svh md:h-[50svh]">
        <div class="grid place-items-center h-full">
            <div class="relative container lg:px-28">
                <h2 class="font-display text-black md:text-center leading-none text-[5rem]">5 Years Warranty</h2>
                <p class="text-xl text-body md:text-center leading-relaxed">E-WARRANTY officially issued by PT. SCUTO INDONESIA is valid for 5 years.</p>
                <div class="max-w-xl mx-auto mt-8">
                    <div class="hidden md:flex place-items-center gap-2">
                        <div class="flex-none w-96">
                            <input type="text" v-model="cardNumber" class="w-full rounded-md py-4 text-black text-sm border-2 border-black focus:border focus:border-black focus:ring-2 focus:outline-none focus:ring-black transition-all" placeholder="EX: 0000-0000-0000-0000" />
                        </div>
                        <div class="flex-1">
                            <button @click="checkWarranty()" class="w-full border-2 border-black rounded-md py-4 uppercase text-black hover:text-white hover:bg-black text-sm transition-all">Check</button>
                        </div>
                    </div>
                    <div class="mt-2">
                        <p class="text-body/50 transition-all" :class="{'text-green-500' : cardNumber.length == 16}" >*Require 16 Digits Card Number</p>
                        <p>{{ response }}</p>
                    </div>
                    
                    <div class="flex gap-2 md:hidden">
                        <div class="flex-none">
                            <input type="text" 
                            class="w-fit rounded-md py-4 text-sm border-2 focus:border-2 border-black focus:border-black focus:ring-0 transition-all" 
                            placeholder="0000-0000-0000-0000" />
                        </div>
                        <div class="flex-1">
                            <button class="w-full border-2 border-black rounded-md py-4 uppercase text-black hover:text-white hover:bg-black text-sm transition-all">Check</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>