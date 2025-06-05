<script setup>
import { ref } from 'vue';

const cardNumber = ref('');
const validcode = '2019000600047449';
const response = ref('');
const isLoading = ref(false);
// showRequirement tidak lagi digunakan untuk pesan default itu

function checkWarranty() {
    response.value = "";
    if (cardNumber.value.length === 16) {
        isLoading.value = true;
        setTimeout(() => {
            if (cardNumber.value === validcode) {
                response.value = "Registered. Valid until January 2029";
            } else {
                response.value = "Not Registered.";
            }
            isLoading.value = false;
        }, 1500);
    } else if (cardNumber.value.length > 0) {
        response.value = "Card number must be 16 digits.";
    } else {
        // Jika input kosong dan tombol check ditekan, mungkin tidak perlu menampilkan pesan apa pun
        // atau bisa juga menampilkan "Please enter a card number."
        response.value = "Please enter a card number.";
    }
}

function handleInput() {
    // Hapus response error jika pengguna mulai mengetik ulang atau menghapus input
    if (cardNumber.value.length > 0 && cardNumber.value.length < 16) {
        // Biarkan response error "Card number must be 16 digits." jika ada
        // Jika response sebelumnya bukan error digit, hapus.
        if (response.value && !response.value.includes("16 digits")) {
            response.value = '';
        }
    } else if (!cardNumber.value.length) {
        response.value = '';
    }
}
</script>
<template>
    <section id="WarrantySection" class="bg-white text-black py-16 md:py-24 lg:py-32">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="max-w-lg mx-auto text-center">
                <h2 
                    class="text-5xl sm:text-6xl md:text-7xl lg:text-12xl font-bold uppercase mb-3 sm:mb-4 font-display tracking-tighter"
                    style="letter-spacing: -0.02em;"
                >
                    5 Years Warranty
                </h2>
                <p class="text-xs sm:text-sm text-gray-500 mb-8 md:mb-10 leading-relaxed">
                    E-WARRANTY officially issued by PT. SCUTO INDONESIA is valid for 5 years.
                </p>
                <div class="w-full max-w-md mx-auto">
                    
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 items-stretch">
                        <div class="sm:col-span-2"> 
                            <input 
                                type="text" 
                                v-model="cardNumber"
                                @input="handleInput"
                                maxlength="16"
                                class="w-full h-11 px-4 py-2 text-sm border border-black rounded-md focus:ring-1 focus:ring-black focus:border-black outline-none placeholder-gray-400" 
                                placeholder="EX: 0000-0000-0000-0000" 
                            />
                        </div>
                        <div class="flex-shrink-0">
                            <button 
                                @click="checkWarranty()" 
                                :disabled="isLoading"
                                class="w-full h-11 px-5 py-2 bg-white text-black text-xs font-semibold uppercase border border-black rounded-md hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-black focus:ring-offset-1 transition-colors disabled:opacity-60 disabled:bg-gray-200"
                            >
                                {{ isLoading ? 'Checking...' : 'Check' }}
                            </button>
                        </div>
                    </div>
                    <div class="mt-2 text-left h-5"> 
                
                        <p v-if="response && response.startsWith('Registered')" class="text-xs text-green-600">{{ response }}</p>
                        <p v-if="response && (response.startsWith('Not') || response.startsWith('Card') || response.startsWith('Please'))" class="text-xs text-red-600">{{ response }}</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>