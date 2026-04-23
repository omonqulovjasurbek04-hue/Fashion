import React from 'react'
import img1 from '../assets/image 12.png'
import { Link } from "react-router-dom";
function Login() {
  return (
    <>
    <main id="main-content" className="grow px-6 py-10 pb-24 flex flex-col md:flex-row items-center gap-12 container mx-auto">
      <div className="w-full md:w-1/2 rounded-[30px] md:rounded-[40px] overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.1)]">
        <img src={img1} alt="" className="w-full h-[350px] md:h-[600px] object-cover object-top" loading="lazy" />
      </div>

      <div className="w-full md:w-1/2 max-w-md mx-auto lg:pr-10">
        <h1 className="text-4xl md:text-[3rem] font-black uppercase tracking-wider mb-4" data-i18n="login_title">
          Login to <span className="bg-brand-yellow px-2 py-1 -rotate-1 inline-block text-black">Hub</span>
        </h1>
        <p className="text-gray-500 font-medium mb-10 text-lg">Please enter your details to sign in.</p>

        <form action="#" className="flex flex-col gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2" for="email" data-i18n="email_addr">Email Address</label>
            <input type="email" id="email" data-i18n="email_addr" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-shadow duration-300 focus:shadow-[0_0_0_2px_black] focus:border-transparent placeholder-gray-400 text-base" placeholder="Enter your email" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2" for="password" data-i18n="password">Password</label>
            <div className="relative">
              <input type="password" id="password" data-i18n="password" className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none transition-shadow duration-300 focus:shadow-[0_0_0_2px_black] focus:border-transparent placeholder-gray-400 text-base" placeholder="••••••••" />
              <button type="button" className="absolute top-0 bottom-0 right-0 pr-5 flex items-center text-gray-400 hover:text-black bg-transparent border-none cursor-pointer" onClick={() => {
                const p = document.getElementById('password');
                p.type = p.type === 'password' ? 'text' : 'password';
              }}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm font-medium">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border border-gray-300" />
              <span data-i18n="remember_me">Remember me</span>
            </label>
            <Link to="/" className="text-gray-500 hover:text-black" data-i18n="forgot_pass">Forgot Password?</Link>
          </div>
          <button type="submit" className="w-full bg-black text-white font-bold text-lg p-4 rounded-xl uppercase tracking-widest shadow-lg mt-4 border-none cursor-pointer hover:bg-gray-800" data-i18n="login">
            Sign In
          </button>
        </form>

        <p className="mt-8 text-center text-gray-500 font-medium">
          Don't have an account? <Link to="/signup" className="text-black font-bold border-b-2 border-black hover:text-brand-yellow">Sign up here</Link>
        </p>
      </div>
    </main>
    </>
  )
}

export default Login