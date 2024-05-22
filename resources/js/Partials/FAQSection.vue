<script setup>
import CollapsableFAQ from '../Components/CollapsableFAQ.vue';
</script>

<template>
<section id="WarrantySection" class="h-[70svh]">
    <div class="grid place-items-center h-full">
        <div class="relative container pt-28 pb-32">
            <h2 class="font-display text-black text-center text-7xl">FAQ</h2>
            <p class="text-xl text-body text-center leading-relaxed">Frequently Asked Question</p>
            <div class="border-b-2 py-2">
                <CollapsableFAQ question="Apa Fungsi Scuto Windows Film?" answer="cause.." />
            </div>
            <div class="border-b-2 py-2">
                <CollapsableFAQ question="Apakah Ada Garansi?" answer="cause.." />
            </div>
            <div class="border-b-2 py-2">
                <CollapsableFAQ question="Berapa Lama Proses Instalasi Scuto Windows Film?" answer="cause.." />
            </div>
        </div>
    </div>
</section>
</template>