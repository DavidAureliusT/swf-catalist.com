<script setup>
  import TopBar from '@/Partials/TopBar.vue';
  import HeroSection from '@/Partials/HeroSection.vue';
  import AboutSection from '@/Partials/AboutSection.vue';
  import WarrantySection from '@/Partials/WarrantySection.vue';
  import GalerySection from '@/Partials/GalerySection.vue';
  import FAQSection from '@/Partials/FAQSection.vue';
  import Footer from '@/Partials/Footer.vue';

  import { Head } from '@inertiajs/vue3';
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
  <Head title="High Class Security Protection" />
  <TopBar />
  <HeroSection /> 
  <AboutSection />
  <!-- Inside Section -->
  <WarrantySection />
  <GalerySection />
  <FAQSection />
  <Footer />
</template>