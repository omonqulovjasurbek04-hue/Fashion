import React from 'react'
import img1 from '../assets/incendiary-fantastically-beautiful-girl-coat-eco-fur-moves-fun-picture-lovely-lady-pink-clothes-removebg-preview 1.png'

import opa1 from '../assets/Rectangle 20.png'
import opa2 from '../assets/Rectangle 21.png'
import opa3 from '../assets/Rectangle 22.png'
import Girl from "../assets/image 12.png"
import logo1 from '../assets/brands/Rectangle 36.png'
import logo2 from '../assets/brands/Rectangle 44.png'
import logo3 from '../assets/brands/Rectangle 41.png'
import logo4 from '../assets/brands/Rectangle 45.png'
import logo5 from '../assets/brands/Rectangle 38.png'
import logo6 from '../assets/brands/Rectangle 43.png'
import back from '../assets/arrow-right.svg'

import insta1 from '../assets/Rectangle 50.png'
import insta2 from '../assets/Rectangle 49.png'
import phone1 from '../assets/charming-slim-brunette-woman-pin-up-dress-coquettishly-raised-her-leg-isolated-wall.png'
import phone2 from '../assets/slender-girl-great-mood-is-having-fun-dancing-with-bag-her-hands-shot-italian-model-wrap-dress 1.png'
import phone3 from '../assets/full-length-view-glad-woman-dancing-blue-background-pinup-girl-polkadot-dress-having-fun 1.png'
import phone4 from '../assets/curly-woman-jumping-purple-background-young-cheerful-girl-green-skirt-pink-sweater-looks-away-isolated 1.png'



function Main() {
  return (
    <>
     <main id="main-content" class="container mx-auto px-6 mt-4">
    <div class="bg-brand-gray rounded-[40px] relative overflow-hidden flex flex-col items-center p-10 md:p-16 md:pb-0 md:flex-row md:items-center">
      
      {/* <!-- Stars background overlay --> */}
      <div class="absolute inset-0 z-0 pointer-events-none">
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute top-[10%] left-[45%] w-8 h-8 opacity-5 fill-black" alt="Star" />
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute top-[20%] right-[10%] w-10 h-10 opacity-5 fill-black" alt="Star" />
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute bottom-[15%] left-[45%] w-10 h-10 opacity-5 fill-black" alt="Star" />
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute bottom-[20%] right-[8%] w-12 h-12 opacity-5 fill-black" alt="Star" />
      </div>

      {/* <!-- Text Content --> */}
      <div class="flex-1 w-full z-10 pb-10 md:pb-24 md:pr-10">
        <h1 class="text-[3.5rem] md:text-[5rem] lg:text-[6.5rem] font-black leading-[1.05] uppercase flex flex-col items-start gap-1 md:gap-2 mb-8 text-black">
          <span class="bg-white px-5 lg:px-6 py-0 -rotate-2 relative inline-block border-2 border-transparent">LET'S</span>
          <span class="z-10 tracking-tight">EXPLORE</span>
          <span class="highlight-box px-4 lg:px-5 py-0 tracking-tight">UNIQUE</span>
          <span class="tracking-tight">CLOTHES.</span>
        </h1>
        
        <p class="text-lg md:text-xl font-medium tracking-wider mb-8">
          Live for Influential and Innovative fashion!
        </p>

        <a href="#" class="inline-block bg-black text-white px-8 py-4 font-semibold text-lg md:text-xl rounded-lg transition-all duration-300 shadow-xl hover:bg-gray-800">
          Shop Now
        </a>
      </div>

      {/* <!-- Image Content --> */}
      <div class="flex-1 w-full relative z-10 flex justify-center items-end mt-8 md:mt-0 xl:pl-8">
        <img src={img1} alt="Fashion Girl in Pink Coat" class="w-[90%] max-w-[450px] lg:max-w-[600px] h-auto object-contain md:scale-105 origin-bottom" />
      </div>
    </div>
  </main>

  {/* <!-- Brands Banner --> */}
  <section class="w-full bg-brand-yellow mt-12 md:mt-16 py-10 px-6">
    <div class="container mx-auto flex flex-wrap justify-between items-center gap-10 md:gap-14 lg:gap-16 px-4">
      <img src={logo1} alt="H&M" class=" h-6 md:h-7 object-contain w-auto mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-300" />
      <img src={logo2} alt="Obey" class="h-5 md:h-6 object-contain w-auto mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-300" />
      <img src={logo3} alt="Shopify" class="h-6 md:h-7 object-contain w-auto mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-300" />
      <img src={logo4} alt="Lacoste" class="h-5 md:h-6 object-contain w-auto mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-300" />
      <img src={logo5} alt="Levi's" class="h-6 md:h-7 object-contain w-auto mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-300" />
      <img src={logo6} alt="Amazon" class="h-6 md:h-7 object-contain w-auto mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-300" />
    </div>
  </section>

  {/* <!-- New Arrivals Section --> */}
  <section class="py-16 md:py-24 px-6 container mx-auto">
    <div class="relative inline-block mb-16">
      <h2 class="section-title">
        New Arrivals
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%2030'%20preserveAspectRatio='none'%3e%3cpath%20fill='%23E6C744'%20d='M5,15%20C20,0%2080,-5%2095,15%20C80,30%2020,35%205,15%20Z'%20/%3e%3c/svg%3e" class="section-title-highlight w-[65%]" alt="Highlight" />
      </h2>
    </div>

    {/* <!-- Cards Grid --> */}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
      {/* <!-- Card 1 --> */}
      <div class="group cursor-pointer">
        <div class="rounded-[24px] overflow-hidden mb-6 h-[400px] lg:h-[500px]">
           <img src={opa1} alt="Hoodies & Sweatshirt" class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
        </div>
        <div class="flex justify-between items-center pr-2">
           <div>
             <h3 class="text-[28px] font-semibold mb-2 text-black tracking-tight">Hoodies & Sweatshirt</h3>
             <p class="text-gray-500 font-medium text-lg">Explore Now!</p>
           </div>
           <img src={back} class="w-6 h-6 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" alt="Arrow" />
        </div>
      </div>
      
      {/* <!-- Card 2 --> */}
      <div class="group cursor-pointer">
        <div class="rounded-[24px] overflow-hidden mb-6 h-[400px] lg:h-[500px]">
           <img src={opa2} alt="Coats & Parkas" class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
        </div>
        <div class="flex justify-between items-center pr-2">
           <div>
             <h3 class="text-[28px] font-semibold mb-2 text-black tracking-tight">Coats & Parkas</h3>
             <p class="text-gray-500 font-medium text-lg">Explore Now!</p>
           </div>
           <img src={back} class="w-6 h-6 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" alt="Arrow" />
        </div>
      </div>
      
      {/* <!-- Card 3 --> */}
      <div class="group cursor-pointer">
        <div class="rounded-[24px] overflow-hidden mb-6 h-[400px] lg:h-[500px]">
           <img src={opa3} alt="Tees & T-Shirt" class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
        </div>
        <div class="flex justify-between items-center pr-2">
           <div>
             <h3 class="text-[28px] font-semibold mb-2 text-black tracking-tight">Tees & T-Shirt</h3>
             <p class="text-gray-500 font-medium text-lg">Explore Now!</p>
           </div>
           <img src={back} class="w-6 h-6 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" alt="Arrow" />
        </div>
      </div>
    </div>
  </section>

  {/* <!-- Payday Banner Section --> */}
  <section class="w-full bg-payday-gradient pt-4 md:pt-0 overflow-hidden relative">
    <div class="absolute inset-0 z-0 pointer-events-none opacity-20 hidden md:block">
      <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute top-[20%] left-[8%] w-10 h-10 fill-white" alt="Star" />
      <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute bottom-[30%] left-[15%] w-12 h-12 fill-white" alt="Star" />
      <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%3e%3cpath%20fill='black'%20d='M12%202l3%207%207%201-5%205%201%207-7-4-7%204%201-7-5-5%207-1z'%20/%3e%3c/svg%3e" class="absolute top-[10%] left-[30%] w-8 h-8 fill-white" alt="Star" />
    </div>

    <div class="container mx-auto flex flex-col md:flex-row md:pr-10 md:pl-0 items-center md:items-stretch relative z-10">
      <div class="w-full md:w-1/2 flex justify-center md:justify-start items-end mt-8 md:mt-0 overflow-visible">
         <img src={Girl} alt="Payday Sale Girl" class="max-w-full h-auto md:max-h-[600px] md:-ml-10 object-cover object-top" />
      </div>
      
      <div class="w-full md:w-1/2 flex flex-col justify-center items-start px-6 py-4 pb-16 md:p-16 md:pl-12 max-w-2xl">
        <h2 class="text-[3rem] md:text-[5rem] font-black leading-tight uppercase flex flex-col items-start mb-8 tracking-wider">
          <span class="bg-white px-5 py-1 -rotate-2 relative mb-2 inline-block">PAYDAY</span>
          <span class="z-10 text-black">SALE NOW</span>
        </h2>

        <p class="text-[17px] md:text-xl font-medium leading-relaxed mb-6 max-w-md">
          Spend minimal $100 get 30% off voucher code for your next purchase
        </p>

        <div class="mb-8">
          <p class="font-bold text-[19px] md:text-xl">1 June - 10 June 2021</p>
          <p class="text-[15px] font-medium mt-1">*Terms & Conditions apply</p>
        </div>

        <a href="#" class="inline-block bg-black text-white px-8 py-4 font-bold text-[17px] uppercase rounded-lg transition-all duration-300 hover:bg-gray-800">
          Shop Now
        </a>
      </div>
    </div>
  </section>

  {/* <!-- Young's Favourite Section --> */}
  <section class="py-16 md:py-24 px-6 container mx-auto">
    <div class="relative inline-block mb-16">
      <h2 class="section-title">
        Young's Favourite
        <img src="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%2030'%20preserveAspectRatio='none'%3e%3cpath%20fill='%23E6C744'%20d='M5,15%20C20,0%2080,-5%2095,15%20C80,30%2020,35%205,15%20Z'%20/%3e%3c/svg%3e" class="section-title-highlight w-[40%]" alt="Highlight" />
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
      <div class="group cursor-pointer">
        <div class="rounded-[24px] overflow-hidden mb-6 h-[300px] md:h-[400px]">
           <img src={insta1} alt="Trending on instagram" class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
        </div>
        <div class="flex justify-between items-center pr-2">
           <div>
             <h3 class="text-[28px] font-semibold mb-2 text-black tracking-tight">Trending on instagram</h3>
             <p class="text-gray-500 font-medium text-lg">Explore Now!</p>
           </div>
           <img src={back} class="w-6 h-6 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" alt="Arrow" />
        </div>
      </div>
      
      <div class="group cursor-pointer">
        <div class="rounded-[24px] overflow-hidden mb-6 h-[300px] md:h-[400px]">
           <img src={insta2} alt="All Under $40" class="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
        </div>
        <div class="flex justify-between items-center pr-2">
           <div>
             <h3 class="text-[28px] font-semibold mb-2 text-black tracking-tight">All Under $40</h3>
             <p class="text-gray-500 font-medium text-lg">Explore Now!</p>
           </div>
           <img src={back} class="w-6 h-6 shrink-0 opacity-50 transition-opacity group-hover:opacity-100" alt="Arrow" />
        </div>
      </div>
    </div>
  </section>

  {/* <!-- Mobile App Section --> */}
  <section class="py-16 px-6 md:py-24 flex flex-col md:flex-row items-center gap-16 md:gap-8 overflow-hidden container mx-auto">
    <div class="w-full md:w-1/2 flex flex-col text-center md:text-left md:pr-10 lg:pl-10">
       <h2 class="text-4xl md:text-5xl font-black uppercase leading-tight tracking-wider mb-8 max-w-[24rem] md:max-w-none lg:max-w-[28rem] mx-auto md:mx-0">
         DOWNLOAD APP & GET THE VOUCHER!
       </h2>
       <p class="text-gray-500 font-medium text-lg leading-relaxed mb-10 max-w-[28rem] mx-auto md:mx-0">
         Get 30% off for first transaction using Rondovision mobile app for now.
       </p>
       <div class="flex items-center justify-center md:justify-start gap-4">
         <a href="#" class="inline-block transition-transform duration-300 hover:-translate-y-1">
           <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" class="h-12 w-auto" alt="App Store" />
         </a>
         <a href="#" class="inline-block transition-transform duration-300 hover:-translate-y-1">
           <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" class="h-12 w-auto" alt="Google Play" />
         </a>
       </div>
    </div>

    <div class="w-full md:w-1/2 relative flex justify-center pb-10">
      <div class="absolute inset-0 flex justify-center items-center pointer-events-none z-[-1]">
         <div class="border border-solid border-gray-200 rounded-full absolute w-[300px] h-[300px]"></div>
         <div class="border border-solid border-gray-100 rounded-full absolute w-[400px] h-[400px]"></div>
         <div class="border border-solid border-gray-50 rounded-full absolute w-[500px] h-[500px]"></div>
         <div class="rounded-full absolute w-3 h-3 bg-brand-yellow top-[10%] right-[15%]"></div>
         <div class="rounded-full absolute w-2 h-2 bg-gray-400 top-[20%] left-[20%]"></div>
         <div class="rounded-full absolute w-2 h-2 bg-gray-400 bottom-[15%] right-[20%]"></div>
         <div class="rounded-full absolute w-4 h-4 bg-brand-yellow bottom-[5%] left-[25%] opacity-80"></div>
      </div>
      
      <div class="relative w-[280px] h-[580px] bg-white rounded-[40px] shadow-[0_30px_60px_rgba(0,0,0,0.15),0_-10px_20px_rgba(0,0,0,0.05)] border-[8px] border-[#eff0f1] overflow-hidden ml-5 -rotate-1 md:rotate-0 md:ml-10">
        <div class="w-full h-full bg-[#f8f9fa] flex flex-col p-5">
           <div class="flex justify-between items-center mb-6 mt-4">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 12h18M3 6h18M3 18h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
             <div class="w-8 h-8 rounded-full bg-gray-300 overflow-hidden"><img src="https://i.pravatar.cc/100?img=1" alt="Profile" class="w-full h-full object-cover" /></div>
           </div>
           <h3 class="font-bold text-lg mb-4">Match your <span class="bg-brand-yellow px-1 rounded">style</span></h3>
           <div class="w-full bg-white rounded-lg p-2.5 flex items-center gap-2 mb-4 text-xs shadow-sm border border-gray-100 text-gray-400">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
             Search
           </div>
           <div class="flex gap-2 mb-5">
             <span class="text-[10px] font-bold px-3 py-1 rounded-full bg-brand-yellow text-black">Trending Now</span>
             <span class="text-[10px] font-bold px-3 py-1 rounded-full bg-gray-200 text-gray-600">All</span>
             <span class="text-[10px] font-bold px-3 py-1 rounded-full bg-gray-200 text-gray-600">New</span>
           </div>
           <div class="grid grid-cols-2 gap-3 flex-1 overflow-hidden">
              <div>
                <img src={phone1} class="w-full h-32 object-cover rounded-xl mb-2" />
                <p class="font-bold text-[9px] overflow-hidden text-ellipsis whitespace-nowrap">Polkadot Red Dress</p>
                <p class="text-gray-500 text-[8px]">Rs 1,499.00</p>
              </div>
              <div>
                <img src={phone2} class="w-full h-32 object-cover rounded-xl mb-2" />
                <p class="font-bold text-[9px] overflow-hidden text-ellipsis whitespace-nowrap">Striped Pink Dress</p>
                <p class="text-gray-500 text-[8px]">Rs 1,299.00</p>
              </div>
              <div>
                <img src={phone3} class="w-full h-32 object-cover rounded-xl mb-2" />
                </div>
              <div>
                <img src={phone4} class="w-full h-32 object-cover rounded-xl mb-2" />
              </div>
           </div>
           <div class="absolute bottom-0 w-full left-0 bg-white shadow-[0_-5px_15px_rgba(0,0,0,0.05)] py-4 px-6 flex justify-between items-center z-10 border-t border-gray-100">
             <svg class="w-5 h-5 text-brand-yellow" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/></svg>
             <svg class="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
             <div class="relative">
               <svg class="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="none"><path d="M9 20a1 1 0 100 2 1 1 0 000-2zm10 0a1 1 0 100 2 1 1 0 000-2zM4 2h2l1 2h14l-2 9H7l-1-7H4V2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
               <span class="absolute -top-1 -right-1.5 bg-red-500 w-3 h-3 rounded-full text-[7px] text-white flex justify-center items-center font-bold border border-white">2</span>
             </div>
             <svg class="w-5 h-5 text-gray-300" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 20c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" stroke-width="2"/></svg>
           </div>
        </div>
      </div>
    </div>
  </section>
    </>
  )
}

export default Main