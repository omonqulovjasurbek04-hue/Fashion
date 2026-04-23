import img1 from '../assets/Rectangle 20.png'
import img2 from '../assets/Rectangle 21.png'
import img3 from '../assets/Rectangle 22.png'
import img4 from '../assets/Rectangle 49.png'
import img5 from '../assets/Rectangle 50.png'
import img6 from '../assets/slender-girl-great-mood-is-having-fun-dancing-with-bag-her-hands-shot-italian-model-wrap-dress 1.png'
function Catalogue() {
    return (
        <>
            <main id="main-content" class="grow py-16 md:py-24 px-6 container mx-auto">
                <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-6">
                    <h1 class="text-4xl md:text-5xl font-black uppercase tracking-wider">
                        <span data-i18n="product">Product</span> <span class="bg-brand-yellow px-3 py-1 -rotate-1 inline-block text-black" data-i18n="catalogue">Catalogue</span>
                    </h1>
                    <div class="flex gap-4">
                        <select class="control-select">
                            <option>All Categories</option><option>Hoodies</option><option>Coats</option><option>Tees</option>
                        </select>
                        <select class="control-select">
                            <option>Sort By: Newest</option><option>Price: Low to High</option><option>Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div class="group cursor-pointer">
                        <div class="rounded-[24px] overflow-hidden mb-4 h-[350px]">
                            <img src={img1} alt="Hoodie with Tape" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                        </div>
                        <div class="flex justify-between items-center">
                            <div>
                                <h3 class="text-lg font-semibold">Hoodie with Tape</h3>
                                <p class="text-brand-yellow font-bold text-lg">$50.00</p>
                            </div>
                            <button class="w-10 h-10 bg-black text-white dark:bg-brand-yellow dark:text-black rounded-full flex items-center justify-center hover:bg-gray-800 dark:hover:bg-white cursor-pointer border-none">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <path d="M16 10a4 4 0 0 1-8 0" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="group cursor-pointer">
                        <div class="rounded-[24px] overflow-hidden mb-4 h-[350px]"><img src={img2} alt="Classic Parka" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /></div>
                        <div class="flex justify-between items-center"><div><h3 class="text-lg font-semibold text-black">Classic Parka</h3><p class="text-brand-yellow font-bold text-lg">$120.00</p></div>
                            <button class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 cursor-pointer border-none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg></button></div>
                    </div>
                    <div class="group cursor-pointer">
                        <div class="rounded-[24px] overflow-hidden mb-4 h-[350px]"><img src={img3} alt="Graphic T-Shirt" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /></div>
                        <div class="flex justify-between items-center"><div><h3 class="text-lg font-semibold text-black">Graphic T-Shirt</h3><p class="text-brand-yellow font-bold text-lg">$30.00</p></div>
                            <button class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 cursor-pointer border-none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg></button></div>
                    </div>
                    <div class="group cursor-pointer">
                        <div class="rounded-[24px] overflow-hidden mb-4 h-[350px]"><img src={img4} alt="Denim Jacket" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /></div>
                        <div class="flex justify-between items-center"><div><h3 class="text-lg font-semibold text-black">Denim Jacket</h3><p class="text-brand-yellow font-bold text-lg">$85.00</p></div>
                            <button class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 cursor-pointer border-none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg></button></div>
                    </div>
                    <div class="group cursor-pointer">
                        <div class="rounded-[24px] overflow-hidden mb-4 h-[350px]"><img src={img5} alt="Casual White Tee" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" /></div>
                        <div class="flex justify-between items-center"><div><h3 class="text-lg font-semibold text-black">Casual White Tee</h3><p class="text-brand-yellow font-bold text-lg">$25.00</p></div>
                            <button class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 cursor-pointer border-none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg></button></div>
                    </div>
                    <div class="group cursor-pointer">
                        <div class="rounded-[24px] overflow-hidden mb-4 h-[350px]"><img src={img6} alt="Wrap Dress" class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" /></div>
                        <div class="flex justify-between items-center"><div><h3 class="text-lg font-semibold text-black">Wrap Dress</h3><p class="text-brand-yellow font-bold text-lg">$95.00</p></div>
                            <button class="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 cursor-pointer border-none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg></button></div>
                    </div>
                </div>

                <div class="text-center mt-16">
                    <button class="bg-black text-white px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-800 cursor-pointer border-none shadow-lg" data-i18n="load_more">Load More</button>
                </div>
            </main>
        </>
    )
}

export default Catalogue