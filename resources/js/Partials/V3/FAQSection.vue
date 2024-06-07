<script setup>
    import CollapsableFAQ from '@/Components/V3/CollapsableFAQ.vue';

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
            answer: 'Dalam kondisi yang ideal, pemasangan Scuto Windows Film dapat dilakukan dalam waktu 1-2 jam.',
        },
        {
            question: 'Ada tipe kaca film apa saja di Scuto Windows Film?',
            answer: 'Scuto Windows Film memiliki 2 tipe yaitu Savvy Black dan Signature Black.',
        },
    ];
</script>

<template>
    <section :class="[
        'h-svh relative flex items-center pb-[10vh]',
        'bg-gradient-to-r from-dark/70 to-transpaent']" id="FAQ">
        <div :class="[
            'px-[70px] w-full',
            'grid grid-cols-5 gap-[25px]',
            ]">
            <div :class="['col-span-5']">
                <h3 class="text-lg font-bold text-white uppercase">FAQ</h3>
            </div>
            <div :class="[
                'col-span-4 row-span-2 aspect-[4/2] overflow-x-auto',
                ]">
                <CollapsableFAQ v-for="(QA, index) in QnAList" :key="index"  :question="QA.question" :answer="QA.answer" />
            </div>
        </div>
    </section>
</template>