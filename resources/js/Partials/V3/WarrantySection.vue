<script setup>
import axios from 'axios';
import { ref, } from 'vue';

const result = ref('');

function checkWarranty(code) {
    axios
        .post('https://sta-pos.sctbackend.com/swf/checkWarranty', { warranty: code })
        .then((res) => result.value = res)
        .catch((err) => result.value = err)
}
</script>

<template>
    <section :class="[
        'h-svh relative flex items-start pt-[120px] pb-[10vh]',
        'bg-gradient-to-r from-dark/70 to-transpaent']" id="Warranty">
        <div :class="[
            'px-[70px] w-full',
            'grid grid-cols-5 gap-[25px]',
            ]">
            <div :class="['col-span-3']">
                <h3 class="text-lg font-bold text-white uppercase">Warranty</h3>
            </div>
            <div :class="[ 'col-span-4 row-span-2 aspect-[4/2]', 'bg-dark/0' ]">
                <button @click="checkWarranty('2019000600047449')" class="primary_button">Test API</button>
                <p class="text-white">Result: {{ result }}</p>
            </div>
        </div>
    </section>
</template>