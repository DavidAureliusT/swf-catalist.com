<template>
    <header class="bg-black fixed top-0 inset-x-0 z-30">
    <div class="relative mx-auto h-16 md:h-[72px]  max-w-xs md:max-w-3xl lg:max-w-[90%]" >
      <div class="flex items-center justify-between h-full">
        <div id="leading" class="flex-initial">
          <div class="flex items-center">
            <a href="#" class="z-10 pr-10" >
              <img id="companyLogo" src="../../images/scuto-windows-film.svg" 
              class="hover:opacity-80 transition-all h-14"></img>
            </a>
            <div class="flex-row items-center gap-8 z-10 pl-4 hidden lg:flex">
              <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Mobil" 
              target="_blank"
              class="uppercase text-sm transition-all border-b-2 border-transparent hover:border-red text-white border-red">
                Vehicles
              </a>
              <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Gedung" 
              target="_blank"
              class="uppercase text-sm transition-all border-b-2 border-transparent hover:border-red text-white border-red">
                Building
              </a>
              <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Untuk%20Pemasangan%20Pada%20Rumah" 
              target="_blank"
              class="uppercase text-sm transition-all border-b-2 border-transparent hover:border-red text-white border-red">
                House
              </a>
            </div>
          </div>
        </div>
        <div id="trailing" class="z-10">
          <div class="flex items-center  gap-4">
            <a href="https://wa.me/6282298986916?text=Hi%20Scuto%20Windows%20Film,%20Saya%20Ingin%20Bertanya%20Seputar%20Produk" target="_blank" 
              class="primary_button">dapatkan penawaran</a>
          </div>
        </div>
      </div>
    </div>

    <div id="collapsableMenuOverlay" 
      :class="{
        'translate-x-[100%]' : !_showCollapsableMenuOverlay,
        'bg-black absolute h-svh w-full transition-all ' : true,
      }">
      <nav class="flex flex-col gap-4 text-center text-white p-4">
        <a @click="toggleCollapsableMenuOverlay()" href="#perbandinganSection">Preview</a>
        <a @click="toggleCollapsableMenuOverlay()" href="#FAQSection">FAQ</a>
        <a @click="toggleCollapsableMenuOverlay()" href="#ContactUsSection">Contact Us</a>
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