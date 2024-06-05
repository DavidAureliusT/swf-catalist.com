<script setup>
import { ref } from 'vue';

const cardNumber = ref('');
const validcode = '2019000600047449';
const response = ref('');
const isLoading = ref(false);

function checkWarranty() {
    response.value = "";
    if (cardNumber.value.length == 16) {
        isLoading.value = true;
        setTimeout(() => {
            response.value = cardNumber.value == validcode ? "Registered. Valid until January 2029" : "Not Registered.";
            isLoading.value = false;
        }, 3000 );
    }
}
</script>
<template>
    <section id="WarrantySection" class="h-svh md:h-[50svh] text-white relative overflow-hidden" >
        <div class="absolute right-0 left-0 top-0 bottom-0 -z-10 brightness-[.3]">
            <img src="../../images/black-car-right-side.png" alt="" class="h-full w-full object-cover">
        </div>
        <div class="grid place-items-center pt-[10rem]">
            <div class="relative container lg:px-28">
                <h2 class="font-display md:text-center leading-none text-[5rem]">5 Years Warranty</h2>
                <p class="text-xl text-white md:text-center leading-relaxed">E-WARRANTY officially issued by PT. SCUTO INDONESIA is valid for 5 years.</p>
                <div class="max-w-xl mx-auto mt-8">
                    <div class="flex place-items-center gap-2">
                        <div class="flex-1 md:w-96">
                            <input type="text" v-model="cardNumber" 
                            class="w-full rounded-md py-4 bg-transparent text-white text-sm border-2 border-white focus:border focus:border-white focus:ring-2 focus:outline-none focus:ring-white transition-all" 
                            placeholder="EX: 0000-0000-0000-0000" />
                        </div>
                        <div class="flex-none">
                            <button @click="checkWarranty()" class="w-full border-2 border-white rounded-md py-4 px-7 uppercase text-white hover:text-black hover:bg-white text-sm transition-all">Check</button>
                        </div>
                    </div>
                    <div class="mt-3 flex flex-col gap-2">
                        <p v-if="response.length == 0" class="transition-all" :class="{'text-green-500' : cardNumber.length == 16, 'text-white': cardNumber.length != 16}" >*Require ({{ cardNumber.length }}/16) Digits Card Number</p>
                        <p class="text-orange-500">{{ response }}</p>
                        <p v-if="isLoading" class="animate-pulse text-orange-500">Loading..</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>