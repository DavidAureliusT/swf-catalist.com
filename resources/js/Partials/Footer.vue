<script setup>
import { PhWhatsappLogo, PhEnvelope, PhInstagramLogo, PhFacebookLogo } from "@phosphor-icons/vue";
</script>
<template>
    <footer class="bg-black">
        <div class="relative pt-14 pb-20 container">
            <div class="">
                <div class="gap-12 grid grid-cols-1 md:grid-cols-4 grid-flow-row md:grid-flow-col">
                    <div class="col-span-1">
                        <img src="../../images/LogoSWFNew-Blue.png" class="hover:opacity-80 w-full transition-all"></img>
                        <div class="flex justify-center items-center">
                            <div class="flex-none place-items-center grid">
                                <img class="h-[5rem] object-contain" src="../../images/logo-usa-advanced-technologies.png"></img>
                            </div>
                            <div class="flex-none place-items-center grid">
                                <img class="h-[5rem] object-contain" src="../../images/logo-warranty.png"></img>
                            </div>
                        </div>
                    </div>
                    <div class="col-span-1 md:text-left text-center">
                        <p class="font-bold text-white uppercase">Head Office</p>
                        <p class="text-white text-xs leading-tight">Green Sedayu Bizpark DM16 No 50 Jl. Daan Mogot No.KM 18, Kalideres, Jakarta Barat, DKI Jakarta 11840</p>
                    </div>
                    <div class="col-span-1 md:text-left text-center">
                        <p class="font-bold text-white uppercase">Opening Hour</p>
                        <p class="text-white text-xs leading-tight">Mon – Sun : 9 am – 7 pm</p>
                    </div>
                    <div class="col-span-1 md:text-left text-center">
                        <p class="font-bold text-white uppercase">Hubungi Kami</p>
                        <div class="flex flex-wrap justify-around md:justify-start items-center pt-1 w-full">
                            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Seputar%20Produk" target="_blank" class="flex-1 place-items-center md:place-items-start grid">
                                <PhWhatsappLogo class="text-white" size="20" />
                            </a>
                            <div class="flex-1 place-items-center md:place-items-start grid">
                                <PhEnvelope class="text-white" size="20" />
                            </div>
                            <div class="flex-1 place-items-center md:place-items-start grid">
                                <PhInstagramLogo class="text-white" size="20" />
                            </div>
                            <div class="flex-1 place-items-center md:place-items-start grid">
                                <PhFacebookLogo class="text-white" size="20" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</template>