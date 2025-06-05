<template>
    <section id="JenisLayananSection" class="bg-white py-12 md:py-20 lg:py-24">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            
    
            <div class="flex flex-col md:flex-row items-center gap-8 md:gap-10 lg:gap-16 mb-16 md:mb-24">
               
                <div class="w-full md:w-1/2 lg:w-5/12">
                    <img 
                        src="../../images/Image Gedung.jpg" 
                        alt="Kaca Film Gedung Modern" 
                        class="w-full h-auto object-cover rounded-lg shadow-lg aspect-[4/3] sm:aspect-video md:aspect-[4/3]"
                    >
                </div>
               
                <div class="w-full md:w-1/2 lg:w-7/12 text-left">
                    <h2 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-black font-bold uppercase mb-1 font-display tracking-tight">
                        Kaca Film Gedung
                    </h2>
                    <p class="text-base sm:text-lg text-blue-600 font-semibold mb-4">
                        Solusi Kaca Film Profesional untuk Bangunan Modern
                    </p>
                    <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                        Kaca Film Scuto untuk gedung membantu meningkatkan kenyamanan, keamanan, dan efisiensi energi dengan melindungi permukaan kaca dari panas berlebih dan benturan. Selain menjaga privasi, kaca film ini juga memperkuat struktur kaca serta mengoptimalkan performa pendinginan ruangan. Tersedia dalam berbagai tingkat kegelapan sesuai kebutuhan bangunan modern.
                    </p>
                    <a 
                        href="#" 
                        class="inline-block px-5 py-2.5 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Selengkapnya
                    </a>
                </div>
            </div>

       
            <div class="flex flex-col md:flex-row items-center gap-8 md:gap-10 lg:gap-16">
                
                <div class="w-full md:w-1/2 lg:w-7/12 text-left order-1 md:order-none">
                    <h2 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-black font-bold uppercase mb-1 font-display tracking-tight">
                        Kaca Film Rumah
                    </h2>
                    <p class="text-base sm:text-lg text-blue-600 font-semibold mb-4">
                        Solusi terbaik untuk menciptakan hunian yang lebih nyaman, aman dan hemat energi.
                    </p>
                    <p class="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                        Dengan teknologi canggih, Kaca Film Scuto mampu mengurangi panas hingga 80% dan memblokir sinar UV hingga 99%. Selain menjaga privasi tanpa mengurangi cahaya alami, kaca film ini juga memiliki lapisan keamanan untuk mencegah pecah saat benturan. Pilihan tepat untuk rumah yang lebih nyaman, aman, dan hemat energi.
                    </p>
                    <a 
                        href="#" 
                        class="inline-block px-5 py-2.5 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Selengkapnya
                    </a>
                </div>
           
                <div class="w-full md:w-1/2 lg:w-5/12 order-none md:order-1">
                     <img 
                        src="../../images/Image Rumah.jpg" 
                        alt="Interior Rumah Nyaman dengan Kaca Film" 
                        class="w-full h-auto object-cover rounded-lg shadow-lg aspect-[4/3] sm:aspect-video md:aspect-[4/3]"
                    >
                </div>
            </div>

        </div>
    </section>
</template>

<script setup>
// Path gambar Anda:
// - /images/kaca-film-gedung.jpg
// - /images/kaca-film-rumah.jpg
// Pastikan gambar ada di public/images/ atau sesuaikan path jika menggunakan Vite untuk memproses gambar dari resources/images/
</script>

<style scoped>
/* Jika Anda menggunakan font display kustom (seperti Bebas Neue, Anton, Oswald) */
/* pastikan sudah terkonfigurasi di tailwind.config.js atau diimpor di CSS global. */
/* .font-display { font-family: 'NamaFontAnda', sans-serif; } */

/* Untuk memastikan gambar tidak terdistorsi dan mengisi area dengan baik */
img {
    object-position: center; /* Default, tapi bisa disesuaikan jika fokus gambar tidak di tengah */
}
</style>