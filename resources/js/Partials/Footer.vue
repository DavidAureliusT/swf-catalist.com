<script setup>
    import { PhWhatsappLogo, PhEnvelope, PhInstagramLogo, PhFacebookLogo } from "@phosphor-icons/vue";
</script>
<template>
    <footer class="bg-black">
        <div class="relative container pt-14 pb-20 ">
            <div class="">
                <div class="grid grid-flow-row md:grid-flow-col grid-cols-1 md:grid-cols-4 gap-12">
                    <div class="col-span-1">
                        <img src="../../images/scuto-windows-film.svg" class="hover:opacity-80 transition-all w-full"></img>
                        <div class="flex items-center justify-center">
                            <div class="flex-none grid place-items-center">
                                <img class="object-contain h-[5rem]" src="../../images/logo-usa-advanced-technologies.png"></img>
                            </div>
                            <div class="flex-none grid place-items-center">
                                <img class="object-contain h-[5rem]" src="../../images/logo-warranty.png"></img>
                            </div>
                        </div>
                    </div>
                    <div class="col-span-1 text-center md:text-left">
                        <p class="font-bold uppercase text-white">Head Office</p>
                        <p class="text-white text-xs leading-tight">Green Sedayu Bizpark DM16 No 50 Jl. Daan Mogot No.KM 18, Kalideres, Jakarta Barat, DKI Jakarta 11840</p>
                    </div>
                    <div class="col-span-1 text-center md:text-left">
                        <p class="font-bold uppercase text-white">Opening Hour</p>
                        <p class="text-white text-xs leading-tight">Mon – Sun : 9 am – 7 pm</p>
                    </div>
                    <div class="col-span-1 text-center md:text-left">
                        <p class="font-bold uppercase text-white">Hubungi Kami</p>
                        <div class="flex flex-wrap items-center justify-around md:justify-start w-full pt-1">
                            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Seputar%20Produk" 
                            target="_blank" class="flex-1 grid place-items-center md:place-items-start">
                                <PhWhatsappLogo class="text-white" size="20" />
                            </a>
                            <div class="flex-1 grid place-items-center md:place-items-start">
                                <PhEnvelope class="text-white" size="20" />
                            </div>
                            <div class="flex-1 grid place-items-center md:place-items-start">
                                <PhInstagramLogo class="text-white" size="20" />
                            </div>
                            <div class="flex-1 grid place-items-center md:place-items-start">
                                <PhFacebookLogo class="text-white" size="20" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</template>