<template>
  <header :class="{
    'absolute top-0 inset-x-0 z-30' :!_showCollapsableMenuOverlay,
    'fixed top-0 inset-x-0 z-30' :_showCollapsableMenuOverlay
  }" class=" h-28" >
    <div class="relative container flex items-center justify-between h-full">
      <div id="leading" class="flex-initial">
        <div class="flex items-center">
          <a href="#" class="z-20 pr-10" >
            <img id="companyLogo" src="../../images/scuto-windows-film.svg" class="hover:opacity-80 transition-all h-14"></img>
          </a>
          <div class="hidden lg:contents">
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Mobil" 
              target="_blank" class="uppercase pl-8 tracking-widest transition-all text-white hover:text-opacity-80">
              Automotive
            </a>
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Gedung" 
              target="_blank" class="uppercase pl-8 tracking-widest transition-all text-white hover:text-opacity-80">
              Building
            </a>
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Rumah" 
              target="_blank" class="uppercase pl-8 tracking-widest transition-all text-white hover:text-opacity-80">
              House
            </a>
          </div>
        </div>
      </div>
      <div id="trailing" class="flex-initial">
        <div class="hidden lg:flex divide-x">
          <a href="#WarrantySection" 
            class="flex-none uppercase pr-8 tracking-widest transition-all text-white hover:text-opacity-80">
            E-Warranty
          </a>
          <a href="https://store.scuto.co.id/" target="_blank"
            class="flex-none uppercase pl-8 tracking-widest transition-all text-white hover:text-opacity-80">
            Store
          </a>
        </div>
        <button id="collapsableMenuToggle" @click="toggleCollapsableMenuOverlay()"
          class="lg:hidden rounded-full aspect-square w-10 grid justify-center items-center hover:bg-gray-500/30 transition-all">
          <img id="menuIcon" src="../../images/burger-menu.svg" class="w-5 z-30"></img>
        </button>
      </div>
    </div>

    <!-- Collapsable Panel (Responsive) -->
    <div id="collapsableMenuOverlay" 
      :class="{
        'translate-x-[100%]' : !_showCollapsableMenuOverlay,
        'bg-black fixed top-0 h-svh w-full transition-all ' : true,
      }">
      <div class="h-28"></div>
      <nav class="flex flex-col gap-5 text-center text-white p-8">
        <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Kendaraan" target="_blank" @click="toggleCollapsableMenuOverlay()" class="uppercase tracking-widest transition-all text-white hover:text-opacity-80">Vehicles</a>
        <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Gedung" target="_blank" @click="toggleCollapsableMenuOverlay()" class="uppercase tracking-widest transition-all text-white hover:text-opacity-80">Building</a>
        <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Rumah" target="_blank" @click="toggleCollapsableMenuOverlay()" class="uppercase tracking-widest transition-all text-white hover:text-opacity-80">House</a>
        <hr class="border-white/10" >
        <a @click="toggleCollapsableMenuOverlay()" href="#WarrantySection" class="uppercase tracking-widest transition-all text-white hover:text-opacity-80">E-Warranty</a>
        <a @click="toggleCollapsableMenuOverlay()" href="https://store.scuto.co.id/" target="_blank" class="uppercase tracking-widest transition-all text-white hover:text-opacity-80">Store</a>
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