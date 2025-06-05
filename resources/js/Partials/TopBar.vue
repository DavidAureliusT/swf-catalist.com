<template>
  <header :class="{
    'absolute top-0 inset-x-0 z-30': !_showCollapsableMenuOverlay,
    'fixed top-0 inset-x-0 z-30': _showCollapsableMenuOverlay
  }" class="h-28">
    <div class="relative flex justify-between items-center h-full container">
      <div id="leading" class="flex-initial">
        <div class="flex items-center">
          <a href="#" class="z-20 pr-10">
            <img id="companyLogo" src="../../images/LogoSWFNew-Blue.png" class="hover:opacity-80 h-14 transition-all"></img>
          </a>
          <div class="hidden lg:contents">
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Mobil" target="_blank" class="pl-8 text-white hover:text-opacity-80 uppercase tracking-widest transition-all">
              Automotive
            </a>
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Gedung" target="_blank" class="pl-8 text-white hover:text-opacity-80 uppercase tracking-widest transition-all">
              Building
            </a>
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Rumah" target="_blank" class="pl-8 text-white hover:text-opacity-80 uppercase tracking-widest transition-all">
              House
            </a>
          </div>
        </div>
      </div>
      <div id="trailing" class="flex-initial">
        <div class="hidden lg:flex divide-x">
          <a href="#Warranty" class="flex-none pr-8 text-white hover:text-opacity-80 uppercase tracking-widest transition-all">
            E-Warranty
          </a>
          <a href="https://store.scuto.co.id/" target="_blank" class="flex-none pl-8 text-white hover:text-opacity-80 uppercase tracking-widest transition-all">
            Store
          </a>
        </div>
        <button id="collapsableMenuToggle" @click="toggleCollapsableMenuOverlay()" class="lg:hidden justify-center items-center grid hover:bg-gray-500/30 rounded-full w-10 aspect-square transition-all">
          <img id="menuIcon" src="../../images/burger-menu.svg" class="z-30 w-5"></img>
        </button>
      </div>
    </div>

    <!-- Collapsable Panel (Responsive) -->
    <div id="collapsableMenuOverlay" :class="{
      'translate-x-[100%]': !_showCollapsableMenuOverlay,
      'bg-black fixed top-0 h-svh w-full transition-all ': true,
    }">
      <div class="h-28"></div>
      <nav class="flex flex-col gap-5 p-8 text-white text-center">
        <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Kendaraan" target="_blank" @click="toggleCollapsableMenuOverlay()" class="text-white hover:text-opacity-80 uppercase tracking-widest transition-all">Vehicles</a>
        <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Gedung" target="_blank" @click="toggleCollapsableMenuOverlay()" class="text-white hover:text-opacity-80 uppercase tracking-widest transition-all">Building</a>
        <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Window%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Rumah" target="_blank" @click="toggleCollapsableMenuOverlay()" class="text-white hover:text-opacity-80 uppercase tracking-widest transition-all">House</a>
        <hr class="border-white/10">
        <a @click="toggleCollapsableMenuOverlay()" href="#Warranty" class="text-white hover:text-opacity-80 uppercase tracking-widest transition-all">E-Warranty</a>
        <a @click="toggleCollapsableMenuOverlay()" href="https://store.scuto.co.id/" target="_blank" class="text-white hover:text-opacity-80 uppercase tracking-widest transition-all">Store</a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';

const _showCollapsableMenuOverlay = ref(false);

function toggleCollapsableMenuOverlay() {
  _showCollapsableMenuOverlay.value = !_showCollapsableMenuOverlay.value;
}

</script>