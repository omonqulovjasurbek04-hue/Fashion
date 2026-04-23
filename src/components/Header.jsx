import React from 'react'
import { Link } from "react-router-dom";
import { createContext, useState, useEffect } from "react";
import Home from '../pages/Home';
import logo from '../assets/logo.svg'
import logo_white from '../assets/logo-white.svg'

function Header() {
  const kun = (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="text-yellow-500"><circle cx="12" cy="12" r="5" /><line transition-all x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>);
  const tun = (<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    setIsDark(saved);
    document.documentElement.setAttribute(
      "data-theme",
      saved ? "dark" : "light"
    );
  }, []);
  

  // Toggle funksiyasi
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    document.documentElement.setAttribute(
      "data-theme",
      newTheme ? "dark" : "light"
    );

    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <>
      <header className="container mx-auto px-6 py-8 flex items-center justify-between relative z-[100]" role="banner">
        {/* <!-- Logo --> */}
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity" aria-label="Fashion Home">
          <img src={isDark ? logo_white : logo} alt="Fashion Logo" className="w-8 h-8 object-contain" />
          <span className="text-3xl font-black uppercase tracking-widest hidden sm:inline">Fashion</span>
        </Link>

        {/* <!-- Desktop Nav --> */}
        <nav className="hidden md:flex items-center gap-[10px]" aria-label="Main navigation">
          <div className="flex items-center gap-[10px] mr-4">
            <Link to="/" className="nav-link" data-path="index.html" data-i18n="home">Home</Link>
            <Link to="/catalogue" className="nav-link" data-path="catalogue.html" data-i18n="catalogue">Catalogue</Link>
            <Link to="/fashion" className="nav-link" data-path="fashion.html" data-i18n="fashion">Fashion</Link>
            <Link to="/favourite" className="nav-link" data-path="favourite.html" data-i18n="favourite">Favourite</Link>
            <Link to="/lifestyle" className="nav-link" data-path="lifestyle.html" data-i18n="lifestyle">Lifestyle</Link>
          </div>

          <div className="flex items-center gap-4 ml-4">
            <Link to="./login" className="nav-link" data-path="login.html" data-i18n="login">Login</Link>
            <Link to="./signup" className="inline-block bg-black text-white px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity" data-i18n="signup">SIGN UP</Link>

            {/* <!-- Quick Controls (Desktop) --> */}
            <div className="flex items-center gap-2 ml-2 pl-4 border-l border-gray-200 dark:border-slate-800">
              <button id="lang-toggle-btn" className="w-10 h-10 flex justify-center items-center rounded-lg bg-gray-100 dark:bg-blue-100 font-bold text-xs text-black dark:text-dark hover:bg-brand-yellow transition-colors uppercase shadow-sm">
                uz
              </button>
              <button id="theme-toggle-btn" className="w-10 h-10 flex justify-center items-center rounded-full bg-gray-100 dark:bg-blue-100 text-lg hover:rotate-12 transition-transform shadow-sm" onClick={toggleTheme}>
                {isDark ? tun : kun}
              </button>
            </div>
          </div>
        </nav>

        {/* <!-- Mobile Hamburger --> */}
        <button id="menu-btn" class="md:hidden flex flex-col justify-between w-8 h-6 z-[110]" aria-label="Toggle Menu">
          <span className="w-full h-1 bg-black dark:bg-white rounded-full transition-all"></span>
          <span className="w-full h-1 bg-black dark:bg-white rounded-full transition-all"></span>
          <span className="w-full h-1 bg-black dark:bg-white rounded-full transition-all"></span>
        </button>

        {/* <!-- Mobile Drawer Overlay --> */}
        <div id="mobile-overlay" className="fixed inset-0 bg-black/50 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 z-[1000]"></div>

        {/* <!-- Mobile Drawer Content --> */}
      </header>
    </>
  )
}

export default Header
