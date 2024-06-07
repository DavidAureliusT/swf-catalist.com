<script setup>
import CollapsableFAQ from '@/Components/CollapsableFAQ.vue';

const QnAList = [
    {
        question: 'Apa Fungsi Scuto Windows Film?',
        answer: 'Scuto Windows Film adalah kaca film kualitas terbaik dengan (USA Advance Technology) yang terlihat gelap di luar namun cerah di dalam. Scuto Windows Film melindungi 99% dari sinar UV dan 99.5% menolak panas matahari yang akan masuk ke dalam kabin atau ruangan. Serta memberikan perlindungan privasi dan rasa nyaman untuk Anda.',
    },
    {
        question: 'Apakah ada garansi?',
        answer: 'Scuto Windows Film memiliki garansi 5 tahun. Garansi yang dapat diklaim yaitu perubahan warna (pudar) dan lem korosi (timbulnya gelembung) pada permukaan kaca film.',
    },
    {
        question: 'Berapa lama proses instalasi Scuto Windows Film?',
        answer: 'Dalam kondisi yang ideal, pemasangan Scuto Windows Film dapat dilakukan dalam waktu 2-3 jam.',
    },
    {
        question: 'Ada tipe kaca film apa saja di Scuto Windows Film?',
        answer: 'Scuto Windows Film memiliki 2 tipe yaitu Savvy Black dan Signature Black.',
    },
];

</script>

<template>
<section id="WarrantySection" class="">
    <div class="grid place-items-center h-full">
        <div class="relative container pt-28 pb-32">
            <h2 class="font-display text-black md:text-center leading-none text-[5rem]">FAQ</h2>
            <p class="text-xl text-body md:text-center leading-relaxed">Frequently Asked Question</p>
            <CollapsableFAQ v-for="(QA, index) in QnAList" :key="index"  :question="QA.question" :answer="QA.answer" />
        </div>
    </div>
</section>
</template>