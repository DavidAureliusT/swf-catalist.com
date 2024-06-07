<script setup>
    import { PhChats } from "@phosphor-icons/vue";
    import { onMounted, ref } from 'vue';

    const MENU = [
        'Home',
        'Advantage',
        'Performance',
        'Installation',
        'Warranty',
        'Outlets',
        'Galery',
        'FAQ',
    ];
    const _isOnThreshold = ref('');

    onMounted(() => { 
        scrollFunction();
    });

    window.onscroll = () => { scrollFunction() };

    function scrollFunction() {
        _isOnThreshold.value = MENU[Math.floor(document.documentElement.scrollTop / document.documentElement.clientHeight)];
    }

</script>
<template>
    <div :class="[
        'fixed inset-y-0 right-0 w-[25vw] pr-[70px] z-20',
        'flex flex-col items-end justify-center gap-[10px]',
        'mb-[10vh]']">
        <!-- <div class="text-xs text-white hover:text-white cursor-pointer uppercase px-[8px]">{{ _scrollValue }} / {{ _clientHeight }} = {{ Math.floor(_scrollValue / _clientHeight) }}</div> -->
        <!-- <div class="text-xs text-white hover:text-white cursor-pointer uppercase px-[8px]">{{ _isOnThreshold }}</div> -->
        <div v-for="(menu, index) in MENU" :key="index" :class="{
            'transition-all' : true,
            'text-xs text-white/80 hover:text-white cursor-pointer uppercase py-[4px] hover:bg-primary hover:px-[16px]' : menu != _isOnThreshold,
            'text-xs font-bold text-white hover:text-white cursor-pointer uppercase bg-primary px-[16px] py-[4px]' : menu == _isOnThreshold
        }">
            <a :href="'#'+menu">{{ menu }}</a>
        </div>
        <button :class="[
            'text-xs font-bold rounded-[5px] text-white hover:text-white cursor-pointer uppercase bg-black hover:bg-dark/80 px-[16px] py-[4px] absolute bottom-0 z-20']">
            <div class="flex items-center gap-[16px]">
                <p>Request Support?</p>
                <PhChats size="21" />
            </div>
        </button>
    </div>
</template>