import React from 'react'
import img1 from "../assets/full-length-view-glad-woman-dancing-blue-background-pinup-girl-polkadot-dress-having-fun 1.png"
import img2 from "../assets/curly-woman-jumping-purple-background-young-cheerful-girl-green-skirt-pink-sweater-looks-away-isolated 1.png"
import img3 from "../assets/Rectangle 49.png"
function Fashion() {
  return (
    <>
     <main id="main-content" class="grow py-16 md:py-24 px-6 container mx-auto">
    <h1 class="text-4xl md:text-5xl font-black uppercase tracking-wider mb-12">
      <span class="bg-brand-yellow px-3 py-1 -rotate-1 inline-block text-black" data-i18n="fashion">Trending</span> <span data-i18n="fashion">Now</span>
    </h1>

    {/* <!-- Trend 1 --> */}
    <div class="flex flex-col md:flex-row items-center gap-10 mb-20">
      <div class="w-full md:w-1/2 rounded-[30px] overflow-hidden h-[350px] md:h-[450px] bg-blue-50">
        <img src={img1} alt="Retro Revival" class="w-full h-full object-cover" loading="lazy" />
      </div>
      <div class="w-full md:w-1/2 md:pl-8">
        <h3 class="text-3xl font-bold mb-4">Retro Revival</h3>
        <p class="text-gray-500 font-medium leading-relaxed mb-6">Nostalgia takes over this season. Dive into the 50s and 60s pin-up styles, polka dots, and vibrant pastels. A perfect blend of vintage charm and modern comfort.</p>
        <a href="#" class="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wider hover:bg-gray-800" data-i18n="explore_now">Discover Look</a>
      </div>
    </div>

    {/* <!-- Trend 2 --> */}
    <div class="flex flex-col md:flex-row-reverse items-center gap-10 mb-20">
      <div class="w-full md:w-1/2 rounded-[30px] overflow-hidden h-[350px] md:h-[450px] bg-purple-50">
        <img src={img2} alt="Bold Colors" class="w-full h-full object-cover" loading="lazy" />
      </div>
      <div class="w-full md:w-1/2 md:pr-8">
        <h3 class="text-3xl font-bold mb-4">Bold Colors</h3>
        <p class="text-gray-500 font-medium leading-relaxed mb-6">Say goodbye to minimalism. The latest trend is all about bright, eye-catching hues. Mix and match unexpected colorful garments to make a statement.</p>
        <a href="#" class="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wider hover:bg-gray-800" data-i18n="explore_now">Discover Look</a>
      </div>
    </div>

    {/* <!-- Trend 3 --> */}
    <div class="flex flex-col md:flex-row items-center gap-10">
      <div class="w-full md:w-1/2 rounded-[30px] overflow-hidden h-[350px] md:h-[450px]">
        <img src={img3} alt="Urban Streetwear" class="w-full h-full object-cover object-top" loading="lazy" />
      </div>
      <div class="w-full md:w-1/2 md:pl-8">
        <h3 class="text-3xl font-bold mb-4">Urban Streetwear</h3>
        <p class="text-gray-500 font-medium leading-relaxed mb-6">Oversized fits, utility garments, and robust accessories are dominating the streets. Embrace the raw, comfortable edge of modern streetwear.</p>
        <a href="#" class="inline-block bg-black text-white px-8 py-3 rounded-lg font-bold uppercase tracking-wider hover:bg-gray-800" data-i18n="explore_now">Discover Look</a>
      </div>
    </div>
  </main>
    </>
  )
}

export default Fashion