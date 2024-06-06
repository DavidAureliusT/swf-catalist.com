<template>
    <section :class="[
        'h-svh relative flex items-center pb-[10vh]',
        'bg-gradient-to-r from-dark/70 to-transpaent']" id="Warranty">
        <!-- <div class="absolute right-0 left-0 top-0 bottom-0 -z-10 brightness-[.3]">
            <img src="@/../images/black-car-right-side.png" alt="" class="h-full w-full object-cover">
        </div> -->
        <div :class="[
            'px-[70px] w-full',
            'grid grid-cols-5 gap-[25px]',
            ]">
            <div :class="['col-span-3']">
                <h3 class="text-lg font-bold text-white uppercase">Warranty</h3>
            </div>
            <div :class="[
                'col-span-4 row-span-2 aspect-[4/2]',
                'bg-dark/70']">
                
            </div>
        </div>
    </section>
</template>