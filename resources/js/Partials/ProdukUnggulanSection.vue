<template>
    <section
        id="ProdukSection"
        class="relative text-white py-16 md:py-24 lg:py-32 bg-cover bg-center bg-no-repeat min-h-screen flex flex-col justify-center"
        :style="{
            backgroundImage: `url('../../images/Background Produk.jpg')`,
        }"
    >
        <div class="absolute inset-0 bg-black opacity-60"></div>

        <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-10 md:mb-12">
                <h2
                    class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase mb-1 font-display"
                >
                    PRODUK
                </h2>
                <p class="text-sm sm:text-base text-gray-300">
                    Liat produk kami disini
                </p>
            </div>

            <div class="flex justify-center items-stretch gap-0 mb-10 md:mb-12">
                <button
                    @click="setActiveProduk('signature')"
                    :class="[
                        'py-3 px-6 sm:px-8 md:px-10 text-sm sm:text-base font-semibold uppercase transition-all duration-300 ease-in-out focus:outline-none rounded-l-md',
                        activeProduk === 'signature'
                            ? 'bg-yellow-500 text-black shadow-lg scale-105 z-10 border-2 border-yellow-500'
                            : 'bg-black bg-opacity-30 hover:bg-opacity-50 text-gray-300 border-2 border-transparent hover:border-gray-600',
                    ]"
                >
                    Signature Black
                </button>
                <button
                    @click="setActiveProduk('savvy')"
                    :class="[
                        'py-3 px-6 sm:px-8 md:px-10 text-sm sm:text-base font-semibold uppercase transition-all duration-300 ease-in-out focus:outline-none rounded-r-md',
                        activeProduk === 'savvy'
                            ? 'bg-gray-300 text-black shadow-lg scale-105 z-10 border-2 border-gray-300'
                            : 'bg-black bg-opacity-30 hover:bg-opacity-50 text-gray-300 border-2 border-transparent hover:border-gray-600',
                    ]"
                >
                    Savvy Black
                </button>
            </div>

            <div class="relative max-w-5xl mx-auto">
                <transition name="produk-fade" mode="out-in">
                    <div :key="activeProduk" class="produk-content-wrapper">
         
                        <div
                            v-if="activeProduk === 'signature'"
                            class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center"
                        >
                     
                            <div
                                class="text-left md:pr-4 order-2 sm:order-2 md:order-1"
                            >
                
                                <h3
                                    class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight"
                                >
                                    Lebih Sejuk, Lebih Eksklusif.
                                </h3>
                                <p
                                    class="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8"
                                >
                                    Window Film Signature Black hadir dengan
                                    performa maksimal dalam menolak panas dan
                                    memberikan kenyamanan terbaik. Dengan 99%
                                    penolakan inframerah dan 65% penolakan total
                                    energi matahari, kabin jadi lebih adem tanpa
                                    mengorbankan pandangan. Tingkat kegelapan
                                    (35% VLT) memberikan privasi lebih dengan
                                    tampilan gelap dari luar, namun tetap jernih
                                    dari dalam. Pilihan premium untuk kamu yang
                                    ingin perlindungan dan kenyamanan maksimal.
                                </p>

                                <div
                                    class="flex justify-start items-center gap-x-2 sm:gap-x-3 mb-6 sm:mb-8"
                                >
                                    <p
                                        class="text-xs sm:text-sm uppercase text-gray-300 self-center text-right w-16 sm:w-20 flex-shrink-0"
                                    >
                                   Tahan Panas
                                    </p>
                             
                                    <div
                                        class="relative w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 aspect-square flex-shrink-0"
                                    >
                                        <div
                                            class="absolute inset-0 border-2 border-blue-400 rounded-full"
                                        ></div>
                                        <div
                                            class="w-full h-full flex items-center justify-center text-lg sm:text-xl md:text-xl font-bold text-yellow-400"
                                        >
                                            99%
                                        </div>
                                    </div>
                                    <div
                                        class="relative w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 aspect-square flex-shrink-0"
                                    >
                                        <div
                                            class="absolute inset-0 border-2 border-blue-400 rounded-full"
                                        ></div>
                                        <div
                                            class="w-full h-full flex items-center justify-center text-lg sm:text-xl md:text-xl font-bold text-yellow-400"
                                        >
                                            65%
                                        </div>
                                    </div>
                                    <p
                                        class="text-xs sm:text-sm uppercase text-gray-300 self-center text-left w-16 sm:w-20 flex-shrink-0"
                                    >
                                        Cahaya Masuk
                                    </p>
                                </div>

                                <div class="text-left md:text-center">
                                    <p
                                        class="text-sm sm:text-base uppercase text-gray-300 font-semibold mb-1"
                                    >
                                        Varian Tersedia:
                                    </p>
                                    <p
                                        class="text-sm sm:text-base text-gray-200"
                                    >
                                        Kami menawarkan varian Signature Black
                                        40% / 60% / 80%
                                    </p>
                                </div>
                            </div>
                            
                            <div class="order-1 sm:order-1 md:order-2">
                                
                                <img
                                    src="../../images/Image Mobil Signature.jpg"
                                    alt="Mobil Signature Black"
                                    class="w-full rounded-lg shadow-xl object-contain max-h-[250px] sm:max-h-[300px] md:max-h-[450px]"
                                />
                            </div>
                        </div>

                 
                        <div
                            v-if="activeProduk === 'savvy'"
                            class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center"
                        >
                            
                            <div class="md:order-1 order-1">
                            
                                <img
                                    src="../../images/Image Mobil Savvy.jpg"
                                    alt="Mobil Savvy Black"
                                    class="w-full rounded-lg shadow-xl object-contain max-h-[250px] sm:max-h-[300px] md:max-h-[450px]"
                                />
                            </div>
             
                            <div class="text-left md:order-2 md:pl-4 order-2">
                              
                                <h3
                                    class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight"
                                >
                                    Jernih dan Nyaman, Perlindungan Maksimal.
                                </h3>
                                <p
                                    class="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8"
                                >
                                    Scuto Savvy Black adalah pilihan ideal untuk
                                    kamu yang menginginkan visibilitas tinggi
                                    tanpa mengorbankan perlindungan. Dengan
                                    transmisi cahaya 30-40%, kaca tetap terang
                                    dari dalam, namun mampu menolak 100% sinar
                                    UV, 90% sinar inframerah, dan hingga 58%
                                    panas matahari. Cocok untuk penggunaan
                                    harian, khususnya di iklim tropis seperti
                                    Indonesia.
                                </p>

                                <div
                                    class="flex justify-start items-center gap-x-2 sm:gap-x-3 mb-6 sm:mb-8"
                                >
                                    <p
                                        class="text-xs sm:text-sm uppercase text-gray-300 self-center text-right w-16 sm:w-20 flex-shrink-0"
                                    >
                                        Tahan Panas
                                    </p>
                                    <div
                                        class="relative w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 aspect-square flex-shrink-0"
                                    >
                                        <div
                                            class="absolute inset-0 border-2 border-blue-400 rounded-full"
                                        ></div>
                                        <div
                                            class="w-full h-full flex items-center justify-center text-lg sm:text-xl md:text-xl font-bold text-gray-300"
                                        >
                                            90%
                                        </div>
                                    </div>
                                    <div
                                        class="relative w-14 h-14 sm:w-16 sm:h-16 md:w-16 md:h-16 aspect-square flex-shrink-0"
                                    >
                                        <div
                                            class="absolute inset-0 border-2 border-blue-400 rounded-full"
                                        ></div>
                                        <div
                                            class="w-full h-full flex items-center justify-center text-lg sm:text-xl md:text-xl font-bold text-gray-300"
                                        >
                                            58%
                                        </div>
                                    </div>
                                    <p
                                        class="text-xs sm:text-sm uppercase text-gray-300 self-center text-left w-16 sm:w-20 flex-shrink-0"
                                    >
                                        Cahaya Masuk
                                    </p>
                                </div>

                                <div class="text-left md:text-center">
                                    <p
                                        class="text-sm sm:text-base uppercase text-gray-300 font-semibold mb-1"
                                    >
                                        Varian Tersedia:
                                    </p>
                                    <p
                                        class="text-sm sm:text-base text-gray-200"
                                    >
                                        Kami menawarkan varian Savvy Black 40% /
                                        60% / 80%
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </transition>
            </div>

            <div class="mt-10 md:mt-16 text-center">
                <transition name="spec-fade" mode="out-in">
                    <img
                        v-if="activeProduk === 'signature'"
                        src="../../images/IRR Signature.png"
                        alt="Spesifikasi Signature Black"
                        class="mx-auto max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl h-auto"
                        key="spec-signature"
                    />
                    <img
                        v-else-if="activeProduk === 'savvy'"
                        src="../../images/IRR Savvy.png"
                        alt="Spesifikasi Savvy Black"
                        class="mx-auto max-w-full sm:max-w-md md:max-w-lg lg:max-w-xl h-auto"
                        key="spec-savvy"
                    />
                </transition>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref } from "vue";

const activeProduk = ref("signature");

const setActiveProduk = (produk) => {
    activeProduk.value = produk;
};
</script>

<style scoped>
.produk-fade-enter-active,
.produk-fade-leave-active,
.spec-fade-enter-active,
.spec-fade-leave-active {
    transition: opacity 0.4s ease-in-out, transform 0.4s ease-in-out;
}

.produk-fade-enter-from,
.produk-fade-leave-to {
    opacity: 0;
    transform: translateY(20px);
}
.produk-fade-leave-from,
.produk-fade-enter-to {
    opacity: 1;
    transform: translateY(0);
}

.spec-fade-enter-from,
.spec-fade-leave-to {
    opacity: 0;
    transform: scale(0.95);
}
.spec-fade-leave-from,
.spec-fade-enter-to {
    opacity: 1;
    transform: scale(1);
}

.produk-content-wrapper {
    min-height: 500px;
}
</style>
