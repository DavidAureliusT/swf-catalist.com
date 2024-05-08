<script setup>
  import TopBar from '@/Partials/TopBar.vue';
  import HeroSection from '@/Partials/HeroSection.vue';
  import PromotionSection from '@/Partials/PromotionSection.vue';
  import AboutSection from '@/Partials/AboutSection.vue';
  import CollapsableFAQ from '@/Partials/CollapsableFAQ.vue';
  import { ref } from 'vue';

  
  const SAVVY_BLACK_SPEC_TABLE = {
    20 : { vlt: 74, uvr: 100, irr: 90, tser: 58 },
    40 : { vlt: 30, uvr: 100, irr: 90, tser: 58 },
    60 : { vlt: 14, uvr: 100, irr: 90, tser: 58 },
    80 : { vlt: 6, uvr: 100, irr: 90, tser: 58 },
  };
  const SIGNATURE_BLACK_SPEC_TABLE = {
    20 : { vlt: 62, uvr: 100, irr: 99.5, tser: 65 },
    40 : { vlt: 35, uvr: 100, irr: 99.5, tser: 65 },
    60 : { vlt: 20, uvr: 100, irr: 99.5, tser: 65 },
    80 : { vlt: 10, uvr: 100, irr: 99.5, tser: 65 },
  };


  const _savvyBlackDarknessLevel = ref(20);
  const _signatureBlackDarknessLevel = ref(20);
  const _showSavvyBlackSpecOverlay = ref(false);
  const _showSignatureBlackSpecOverlay = ref(false);

</script>

<template>
  <!-- ? Top Bar -->
  <TopBar />

  <!-- ? Hero Section -->
  <HeroSection />

  <!-- ? Promotion Section -->
  <!-- <PromotionSection /> -->

  <!-- ? About SWF Section -->
  <AboutSection />

  <!-- ? Perbandingan Section -->
  <section class="bg-black" id="perbandinganSection">
    <div class="relative container
      pt-14 pb-18">
      <div class="container">
        <div class="grid place-items-center">
          <p class="uppercase text-white">Preview</p>
          <p class="uppercase text-white font-display text-5xl">Spesifikasi</p>
        </div>
      </div>
    </div>

    <div class="mt-4 mb-32 md:h-96 relative">
      <div class="md:flex">
        <!-- Preview Panel Savvy Black (Mobile) -->
        <div class="h-72 md:h-96 md:flex-1 relative">
          <img src="../../images/road.jpg" class="absolute top-0 inset-0 h-full w-full object-cover transition-all " :style="`filter: brightness(${100-(_savvyBlackDarknessLevel/2)}%);`">
          <div class="container h-full md:hidden">
            <div class="relative container h-full">
              <div class="absolute top-4 md:right-0 flex items-center gap-2">
                <img src="../../images/scuto-windows-film.svg" class="h-10" alt="">
                <div class="px-3 py-1 rounded-sm bg-gradient-to-b from-black via-gray-700 to-black text-sm text-white -skew-x-[16rad] font-bold uppercase">Savvy Black</div>
              </div>
              <div class="absolute inset-0 transition-all mt-20"
                :class="{
                  'flex flex-col gap-4' : _showSavvyBlackSpecOverlay,
                  'hidden' : !_showSavvyBlackSpecOverlay, 
                }">
                <div v-for="(stat, index) in Object.entries(SAVVY_BLACK_SPEC_TABLE[_savvyBlackDarknessLevel])" :key="index"
                class="w-full flex">
                  <div class="flex-1 relative overflow-hidden transition-all w-full h-5 bg-black/50 rounded ring-2 ring-black">
                    <div :style="`transform: translateX(-${100-stat[1]}%)`" class="w-full bg-gradient-to-b from-black via-gray-800 to-black/50 h-full rounded">
                    </div>
                    <div class="absolute inset-0 pl-3 text-xs flex items-center z-20 uppercase text-white">
                      <p class="flex-none w-10 font-bold">{{ stat[0] }}</p>
                      <p class="flex-1">{{ stat[1] }}%</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="absolute bottom-4 flex gap-2">
                <button v-for="(type, index) in Object.entries(SAVVY_BLACK_SPEC_TABLE)" :key="index" 
                @click="_savvyBlackDarknessLevel = type[0]"
                class="h-8 aspect-square rounded-full grid place-items-center text-sm text-white hover:bg-red hover:border-transparent transition-all"
                :class="{
                  'bg-red': _savvyBlackDarknessLevel == type[0]
                }">{{ type[0] }}</button>
              </div>
              <button @click="_showSavvyBlackSpecOverlay = !_showSavvyBlackSpecOverlay" 
              class="absolute bottom-4 right-0 secondary_button w-fit"
              :class="{ 'bg-red': _showSavvyBlackSpecOverlay }">Spec.</button>
            </div>
          </div>
        </div>
        <!-- Preview Panel Signature Black (Mobile) -->
        <div class="h-72 md:h-96 md:flex-1 relative">
          <img src="../../images/road.jpg" class="absolute top-0 inset-0 h-full w-full object-cover" :style="`filter: brightness(${88-(_signatureBlackDarknessLevel/2)}%);`">
          <div class="container h-full md:hidden">
            <div class="relative container  h-full">
              <div class="absolute top-4 flex items-center gap-2">
                <img src="../../images/scuto-windows-film.svg" class="h-10" alt="">
                <div class="px-3 py-1 rounded-sm bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-400 text-sm -skew-x-[16rad] font-bold uppercase">Signature Black</div>
              </div>
              <div class="absolute inset-0 transition-all mt-20"
                :class="{
                  'flex flex-col gap-4' : _showSignatureBlackSpecOverlay,
                  'hidden' : !_showSignatureBlackSpecOverlay, 
                }">
                <div v-for="(stat, index) in Object.entries(SIGNATURE_BLACK_SPEC_TABLE[_signatureBlackDarknessLevel])" :key="index"
                class="w-full flex">
                  <div class="flex-1 relative overflow-hidden transition-all w-full h-5 bg-black/50 rounded ring-2 ring-black">
                    <div :style="`transform: translateX(-${100-stat[1]}%)`" class="w-full bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-400/50 h-full rounded">
                    </div>
                    <div class="absolute inset-0 pl-3 text-xs flex items-center z-20 uppercase text-black">
                      <p class="flex-none w-10 font-bold">{{ stat[0] }}</p>
                      <p class="flex-1">{{ stat[1] }}%</p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="absolute bottom-4 flex gap-2">
                <button v-for="(type, index) in Object.entries(SIGNATURE_BLACK_SPEC_TABLE)" :key="index" 
                @click="_signatureBlackDarknessLevel = type[0]"
                class="h-8 aspect-square rounded-full grid place-items-center text-sm text-white hover:bg-white hover:text-black hover:border-transparent transition-all"
                :class="{
                  'bg-red': _signatureBlackDarknessLevel == type[0]
                }">{{ type[0] }}</button>
              </div>
              <button @click="_showSignatureBlackSpecOverlay = !_showSignatureBlackSpecOverlay" class="absolute bottom-4 right-0 secondary_button w-fit"
              :class="{ 'bg-red': _showSignatureBlackSpecOverlay }">Spec.</button>
            </div>
          </div>
        </div>
      </div>
      <!-- Preview Panel (Desktop) -->
      <div class="hidden md:inline md:absolute md:top-0 h-full w-full">
        <div class="container
        h-full">
          <div class="container h-full">
            <div class="flex gap-8 h-full">
              <!-- Preview Panel Savvy Black (Desktop) -->
              <div class="flex-1 relative">
                <div class="absolute top-4 md:left-0 flex items-center gap-2">
                  <img src="../../images/scuto-windows-film.svg" class="h-10" alt="">
                  <div class="px-3 py-1 rounded-sm bg-gradient-to-b from-black via-gray-700 to-black text-sm text-white -skew-x-[16rad] font-bold uppercase">Savvy Black</div>
                </div>
                <div class="absolute inset-0 transition-all mt-20"
                :class="{
                  'flex flex-col gap-4' : _showSavvyBlackSpecOverlay,
                  'hidden' : !_showSavvyBlackSpecOverlay, 
                }">
                  <div v-for="(stat, index) in Object.entries(SAVVY_BLACK_SPEC_TABLE[_savvyBlackDarknessLevel])" :key="index"
                  class="w-full flex">
                    <div class="flex-1 relative overflow-hidden transition-all w-full h-5 bg-black/50 rounded ring-2 ring-black">
                      <div :style="`transform: translateX(-${100-stat[1]}%)`" class="w-full bg-gradient-to-b from-black via-gray-800 to-black/50 h-full rounded">
                      </div>
                      <div class="absolute inset-0 pl-3 text-xs flex items-center z-20 uppercase text-white">
                        <p class="flex-none w-10 font-bold">{{ stat[0] }}</p>
                        <p class="flex-1">{{ stat[1] }}%</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="absolute bottom-4 flex gap-2">
                  <button v-for="(type, index) in Object.entries(SAVVY_BLACK_SPEC_TABLE)" :key="index" 
                  @click="_savvyBlackDarknessLevel = type[0]"
                  class="h-10 aspect-square rounded-full grid place-items-center text-white hover:bg-red hover:border-transparent transition-all"
                  :class="{'bg-red': _savvyBlackDarknessLevel == type[0]}">{{ type[0] }}</button>
                </div>
                <button @click="_showSavvyBlackSpecOverlay = !_showSavvyBlackSpecOverlay" class="absolute bottom-4 right-0 secondary_button"
                :class="{ 'bg-red': _showSavvyBlackSpecOverlay }">Spec.</button>
              </div>
              <!-- Preview Panel Signature (Desktop) -->
              <div class="flex-1 relative">
                <div class="absolute top-4 md:left-0 flex items-center gap-2">
                  <img src="../../images/scuto-windows-film.svg" class="h-10" alt="">
                  <div class="px-3 py-1 rounded-sm bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-400 text-sm -skew-x-[16rad] font-bold uppercase">Signature Black</div>
                </div>
                <div class="absolute inset-0 transition-all mt-20"
                  :class="{
                    'flex flex-col gap-4' : _showSignatureBlackSpecOverlay,
                    'hidden' : !_showSignatureBlackSpecOverlay, 
                  }">
                  <div v-for="(stat, index) in Object.entries(SIGNATURE_BLACK_SPEC_TABLE[_signatureBlackDarknessLevel])" :key="index"
                  class="w-full flex">
                    <div class="flex-1 relative overflow-hidden transition-all w-full h-5 bg-black/50 rounded ring-2 ring-black">
                      <div :style="`transform: translateX(-${100-stat[1]}%)`" class="w-full bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-400/50 h-full rounded">
                      </div>
                      <div class="absolute inset-0 pl-3 text-xs flex items-center z-20 uppercase text-black">
                        <p class="flex-none w-10 font-bold">{{ stat[0] }}</p>
                        <p class="flex-1">{{ stat[1] }}%</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="absolute bottom-4 right-0 flex gap-2">
                  <button v-for="(type, index) in Object.entries(SIGNATURE_BLACK_SPEC_TABLE)" :key="index" 
                  @click="_signatureBlackDarknessLevel = type[0]"
                  class="h-10 aspect-square rounded-full grid place-items-center text-white hover:bg-red hover:border-transparent transition-all"
                  :class="{
                    'bg-red': _signatureBlackDarknessLevel == type[0]
                  }">{{ type[0] }}</button>
                </div>
                <button @click="_showSignatureBlackSpecOverlay = !_showSignatureBlackSpecOverlay" class="absolute bottom-4 secondary_button"
                :class="{ 'bg-red': _showSignatureBlackSpecOverlay }"
                >Spec.</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container
        h-full mt-4">
        <p class="text-white font-display tracking-wide text-xs text-center">Based on data obtained during product development and is subject to change. 
  Data captured using NFRC guidelines and calculated for single pane, 3mm clear glass. Reported values are taken from representative product samples and are subject to normal 
  manufacturing variances. Actual performance will vary based on a number of factors, including glass type and properties. 
  *IRER is a more complete measurement of heat experienced from solar infrared radiation (780-2500nm) including absorbed and re-radiated energy.
   **SIRR is a measurement of solar infrared radiation (780-2500nm) not directly transmitted through glass.</p>
      </div>
    </div>
    
  </section>

  <!-- ? Frequently Asked Questions Section -->
  <section class="bg-black" id="FAQSection">
    <div class="relative container
      pt-14 pb-20 ">
      <div class="container">
        <div class="grid place-items-center">
          <p class="uppercase text-white font-display text-5xl">FAQ</p>
        </div>
        <div>
          <div class="p-4 py-8 border-b transition-all text-white">
            <CollapsableFAQ question="Apa ada garansi?" answer="Ada dong. Setiap pembelian paket Scuto Windows Film kami berikan garansi 1 Tahun" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ? Hubungi Kami Section -->
  <section class="bg-white" id="ContactUsSection" >
    <div class="relative container
      pt-14 pb-20 ">
      <div class="container">
        <div class="grid place-items-center">
          <p class="uppercase font-bold text-5xl text-center">Hubungi Kami</p>
          <div class="flex flex-wrap items-center w-full pt-4 divide-x divide-black/20">
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Seputar%20Produk" target="_blank" class="flex-1 md:py-3 grid place-items-center">
              <img src="../../images/whatsapp.svg" class="w-10"></img>
            </a>
            <div class="flex-1 md:py-3 grid place-items-center ">
              <img src="../../images/mail.svg" class="w-10"></img>
            </div>
            <div class="flex-1 md:py-3 grid place-items-center ">
              <img src="../../images/instagram.svg" class="w-10"></img>
            </div>
            <div class="flex-1 md:py-3 grid place-items-center ">
              <img src="../../images/facebook.svg" class="w-10"></img>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ? Footer -->
  <footer class="bg-black">
    <div class="relative container
      pt-14 pb-20 ">
      <div class="container">
        <div class="grid grid-flow-row md:grid-flow-col grid-cols-1 md:grid-cols-4 gap-12">
          <div class="col-span-1">
            <img src="../../images/scuto-windows-film.svg" class="hover:opacity-80 transition-all w-full"></img>
          </div>
          <div class="col-span-1 text-center md:text-left">
            <p class="font-bold uppercase text-white">Head Office</p>
            <p class="text-white text-xs uppercase">Green Sedayu Bizpark DM16 No 50 Jl. Daan Mogot No.KM 18, Kalideres, Jakarta Barat, DKI Jakarta 11840</p>
          </div>
          <div class="col-span-1 text-center md:text-left">
            <p class="font-bold uppercase text-white">Opening Hour</p>
            <p class="text-white text-xs uppercase">Mon – Sun : 9 am – 7 pm</p>
          </div>
          <div class="col-span-1 text-center md:text-left">
            <p class="font-bold uppercase text-white">Hubungi Kami</p>
            <div class="flex flex-wrap items-center w-full pt-1">
              <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Seputar%20Produk" target="_blank" class="flex-1 grid place-items-center md:place-items-start">
                <img src="../../images/whatsapp-white.svg"></img>
              </a>
              <div class="flex-1 grid place-items-center md:place-items-start">
                <img src="../../images/mail-white.svg"></img>
              </div>
              <div class="flex-1 grid place-items-center md:place-items-start">
                <img src="../../images/instagram-white.svg"></img>
              </div>
              <div class="flex-1 grid place-items-center md:place-items-start">
                <img src="../../images/facebook-white.svg"></img>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>