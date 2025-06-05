<script setup>
import CollapsableFAQ from '@/Components/CollapsableFAQ.vue';

const QnAList = [
    {
        question: 'Apa Fungsi Scuto Window Film?',
        answer: 'Scuto Window Film adalah kaca film kualitas terbaik dengan (USA Advance Technology) yang terlihat gelap di luar namun cerah di dalam. Scuto Window Film melindungi 99% dari sinar UV dan 99.5% menolak panas matahari yang akan masuk ke dalam kabin atau ruangan. Serta memberikan perlindungan privasi dan rasa nyaman untuk Anda.',
    },
    {
        question: 'Apakah ada garansi?',
        answer: 'Scuto Window Film memiliki garansi 5 tahun. Garansi yang dapat diklaim yaitu perubahan warna (pudar) dan lem korosi (timbulnya gelembung) pada permukaan kaca film.',
    },
    {
        question: 'Berapa lama proses instalasi Scuto Window Film?',
        answer: 'Dalam kondisi yang ideal, pemasangan Scuto Window Film dapat dilakukan dalam waktu 2-3 jam.',
    },
    {
        question: 'Ada tipe kaca film apa saja di Scuto Window Film?',
        answer: 'Scuto Window Film memiliki 2 tipe yaitu Savvy Black dan Signature Black.',
    },
];

</script>

<template>
    <section id="FAQ" class="">
        <div class="place-items-center grid h-full">
            <div class="relative pt-28 pb-32 container">
                <h1 class="font-display text-black md:text-center leading-none">FAQ</h1>
                <p class="text-body md:text-center leading-relaxed">Frequently Asked Question</p>
                <CollapsableFAQ v-for="(QA, index) in QnAList" :key="index" :question="QA.question" :answer="QA.answer" />
            </div>
        </div>
    </section>
</template>