<script setup>
    import { PhInstagramLogo, PhEnvelope, PhWhatsappLogo, PhFacebookLogo, PhShieldCheck } from "@phosphor-icons/vue";
</script>
<template>
    <header :class="[
        'bg-gradient-to-b from-black/100 to-dark/0',
        'fixed top-0 inset-x-0 z-20'
        ]" >
        <div :class="[
            'h-[90px] px-[70px]',
            'grid grid-cols-5']">
            <div :class="[
                'col-span-1',
                'flex items-center',
                ]">
                <img src="@/../images/swf-logo.png" alt="scuto-windows-film-logo" class="h-[40px]">
            </div>
            <div :class="[
                'col-start-5 col-span-1',
                'flex flex-row-reverse gap-[24px] items-center']">
                <PhFacebookLogo size="20" color="white" />
                <PhInstagramLogo size="20" color="white" />
                <PhWhatsappLogo size="20" color="white" />
                <PhEnvelope size="20" color="white" />
            </div>
        </div>
    </header>
</template>