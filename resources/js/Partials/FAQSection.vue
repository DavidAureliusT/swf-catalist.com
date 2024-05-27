<script setup>
import CollapsableFAQ from '@/Components/CollapsableFAQ.vue';
</script>

<template>
<section id="WarrantySection" class="">
    <div class="grid place-items-center h-full">
        <div class="relative container pt-28 pb-32">
            <h2 class="font-display text-black md:text-center leading-none text-[5rem]">FAQ</h2>
            <p class="text-xl text-body md:text-center leading-relaxed">Frequently Asked Question</p>
            <CollapsableFAQ question="Apa Fungsi Scuto Windows Film?" answer="cause.." />
            <CollapsableFAQ question="Apakah Ada Garansi?" answer="cause.." />
            <CollapsableFAQ question="Berapa Lama Proses Instalasi Scuto Windows Film?" answer="cause.." />
        </div>
    </div>
</section>
</template>