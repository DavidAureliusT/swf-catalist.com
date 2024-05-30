<script setup>
import { TransitionRoot, TransitionChild, Dialog, DialogPanel } from '@headlessui/vue';
import { ref } from 'vue'

import { PhArrowUpRight } from "@phosphor-icons/vue";

const props = defineProps({
    image_url : String
})

const isOpen = ref(false)
function toggleModal() { isOpen.value = !isOpen.value; }

</script>

<template>
    <div @click="toggleModal()">
        <div class="col-span-1 aspect-square bg-cover bg-center relative hover:shadow-lg hover:-translate-y-1 transition-all" :style="`background-image: url(${image_url});`">
            <div class="absolute bottom-0 right-0 w-6 aspect-square bg-white grid place-items-center"><ph-arrow-up-right :size="22" /></div>
        </div>
    </div>
    <TransitionRoot appear :show="isOpen" as="template">
        <Dialog as="div" @close="toggleModal()" class="relative z-10">
            <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0"
                leave="duration-200 ease-in"
                enter-to="opacity-100"
                leave-from="opacity-100"
                leave-to="opacity-0"
            >
                <div class="fixed inset-0 bg-black/50" />
            </TransitionChild>
            <div class="fixed inset-0 overflow-y-auto">
                <div class="flex min-h-full items-center justify-center p-4 text-center">
                    <TransitionChild
                        as="template"
                        enter="duration-300 ease-out"
                        enter-from="opacity-0 scale-95"
                        enter-to="opacity-100 scale-100"
                        leave="duration-200 ease-in"
                        leave-from="opacity-100 scale-100"
                        leave-to="opacity-0 scale-95"
                    >
                        <DialogPanel class="w-full max-w-md md:max-w-5xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all" >
                            <img :src="image_url" alt="">
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </div>
        </Dialog>
    </TransitionRoot>
</template>