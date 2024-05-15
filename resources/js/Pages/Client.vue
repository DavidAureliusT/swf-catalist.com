<script setup>
  import TopBar from '@/Partials/TopBar.vue';
  import HeroSection from '@/Partials/HeroSection.vue';
  import AboutSection from '@/Partials/AboutSection.vue';
  import SpesificationSection from '@/Partials/SpesificationSection.vue';
  import WarrantySection from '@/Partials/WarrantySection.vue';
  import GalerySection from '@/Partials/GalerySection.vue';
  import FAQSection from '@/Partials/FAQSection.vue';
  import Footer from '@/Partials/Footer.vue';

  import { Head } from '@inertiajs/vue3';

</script>

<template>
  <Head title="High Class Security Protection" />
  <TopBar />
  <HeroSection /> 
  <AboutSection />
  <SpesificationSection />
  <WarrantySection />
  <GalerySection />
  <FAQSection />
  <Footer />
</template>