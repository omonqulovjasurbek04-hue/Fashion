import React from 'react'
import { Link } from "react-router-dom";
import img1 from '../assets/image 12.png'
function Signup() {
  return (
    <>
    <main id="main-content" className="grow px-6 py-10 pb-24 flex flex-col md:flex-row items-center gap-12 container mx-auto">
    <div className="w-full md:w-1/2 rounded-[30px] md:rounded-[40px] overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.1)]">
      <img src={img1} alt="" className="w-full h-[350px] md:h-[600px] object-cover object-top" loading="lazy" />
    </div>

    <div className="w-full md:w-1/2 max-w-md mx-auto lg:pr-10">
      <h1 className="text-4xl md:text-[3rem] font-black uppercase tracking-wider mb-4" data-i18n="signup_title">
        Create your Account
      </h1>
      <p className="text-gray-500 font-medium mb-10 text-lg">Join our fashion community today.</p>

      <form action="#" className="flex flex-col gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2" for="fullname" data-i18n="full_name">Full Name</label>
          <input type="text" id="fullname" data-i18n="full_name" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-shadow duration-300 focus:shadow-[0_0_0_2px_black] focus:border-transparent placeholder-gray-400 text-base" placeholder="Enter your full name" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" for="signup-email" data-i18n="email_addr">Email Address</label>
          <input type="email" id="signup-email" data-i18n="email_addr" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-shadow duration-300 focus:shadow-[0_0_0_2px_black] focus:border-transparent placeholder-gray-400 text-base" placeholder="Enter your email" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-2" for="signup-password" data-i18n="password">Password</label>
          <input type="password" id="signup-password" data-i18n="password" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-shadow duration-300 focus:shadow-[0_0_0_2px_black] focus:border-transparent placeholder-gray-400 text-base" placeholder="Create a password" />
        </div>
        <button type="submit" className="w-full bg-black text-white font-bold text-lg p-4 rounded-xl uppercase tracking-widest shadow-lg mt-2 border-none cursor-pointer hover:bg-gray-800" data-i18n="signup">
          Sign Up
        </button>
      </form>

      <p className="mt-8 text-center text-gray-500 font-medium">
        Already have an account? <Link to="/login" className="text-black font-bold border-b-2 border-black hover:text-brand-yellow">Sign in here</Link>
      </p>
    </div>
  </main>
    </>
  )
}

export default Signup