import { getCurrentTranslations, updateLanguage } from '../utils/i18n.js';
import { toggleTheme } from '../utils/theme.js';

class AppHeader extends HTMLElement {
  constructor() {
    super();
    this.isMenuOpen = false;
  }

  connectedCallback() {
    const t = getCurrentTranslations();
    this.render(t);

    window.addEventListener('languageChanged', (e) => {
      this.render(e.detail.t);
    });

    window.addEventListener('themeChanged', () => {
      this.render(getCurrentTranslations());
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    const drawer = this.querySelector('#mobile-drawer');
    const overlay = this.querySelector('#mobile-overlay');
    const body = document.body;

    if (this.isMenuOpen) {
      drawer.classList.remove('translate-x-full');
      overlay.classList.remove('opacity-0', 'pointer-events-none');
      body.style.overflow = 'hidden';
    } else {
      drawer.classList.add('translate-x-full');
      overlay.classList.add('opacity-0', 'pointer-events-none');
      body.style.overflow = '';
    }
  }

  render(t) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const lang = localStorage.getItem('lang') || 'en';

    this.innerHTML = `
      <header class="container mx-auto px-6 py-8 flex items-center justify-between relative z-[100]" role="banner">
        <!-- Logo -->
        <a href="./index.html" class="flex items-center gap-2 hover:opacity-80 transition-opacity" aria-label="Fashion Home">
          <img src="./assets/logo.svg" alt="Fashion Logo" class="w-8 h-8 object-contain" />
          <span class="text-3xl font-black uppercase tracking-widest hidden sm:inline">Fashion</span>
        </a>
        
        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-[10px]" aria-label="Main navigation">
          <div class="flex items-center gap-[10px] mr-4">
            <a href="./index.html" class="nav-link" data-path="index.html" data-i18n="home">${t.home}</a>
            <a href="./catalogue.html" class="nav-link" data-path="catalogue.html" data-i18n="catalogue">${t.catalogue}</a>
            <a href="./fashion.html" class="nav-link" data-path="fashion.html" data-i18n="fashion">${t.fashion}</a>
            <a href="./favourite.html" class="nav-link" data-path="favourite.html" data-i18n="favourite">${t.favourite}</a>
            <a href="./lifestyle.html" class="nav-link" data-path="lifestyle.html" data-i18n="lifestyle">${t.lifestyle}</a>
          </div>
          
          <div class="flex items-center gap-4 ml-4">
            <a href="./login.html" class="nav-link" data-path="login.html" data-i18n="login">${t.login}</a>
            <a href="./signup.html" class="inline-block bg-black text-white px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider hover:opacity-90 transition-opacity" data-i18n="signup">SIGN UP</a>
            
            <!-- Quick Controls (Desktop) -->
            <div class="flex items-center gap-2 ml-2 pl-4 border-l border-gray-200 dark:border-slate-800">
               <button id="lang-toggle-btn" class="w-10 h-10 flex justify-center items-center rounded-lg bg-gray-100 dark:bg-slate-800 font-bold text-xs text-black dark:text-white hover:bg-brand-yellow transition-colors uppercase shadow-sm">
                 ${lang}
               </button>
               <button id="theme-toggle-btn" class="w-10 h-10 flex justify-center items-center rounded-full bg-gray-100 dark:bg-slate-800 text-lg hover:rotate-12 transition-transform shadow-sm">
                 ${isDark 
                   ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-yellow-500"><circle cx="12" cy="12" r="5"/><line transition-all x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>' 
                   : '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-slate-700"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
                 }
               </button>
            </div>
          </div>
        </nav>

        <!-- Mobile Hamburger -->
        <button id="menu-btn" class="md:hidden flex flex-col justify-between w-8 h-6 z-[110]" aria-label="Toggle Menu">
          <span class="w-full h-1 bg-black dark:bg-white rounded-full transition-all"></span>
          <span class="w-full h-1 bg-black dark:bg-white rounded-full transition-all"></span>
          <span class="w-full h-1 bg-black dark:bg-white rounded-full transition-all"></span>
        </button>

        <!-- Mobile Drawer Overlay -->
        <div id="mobile-overlay" class="fixed inset-0 bg-black/50 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 z-[1000]"></div>
        
        <!-- Mobile Drawer Content -->
        <div id="mobile-drawer" class="fixed top-0 right-0 w-[300px] h-full bg-white dark:bg-slate-900 shadow-2xl translate-x-full transition-transform duration-500 z-[1001] p-10 flex flex-col">
          <div class="flex justify-between items-center mb-12">
             <span class="text-2xl font-black uppercase tracking-widest">Menu</span>
             <button id="close-btn" class="text-3xl">&times;</button>
          </div>
          
          <nav class="flex flex-col gap-6 text-xl font-bold mb-12">
            <a href="./index.html" class="hover:text-brand-yellow transition-colors" data-i18n="home">${t.home}</a>
            <a href="./catalogue.html" class="hover:text-brand-yellow transition-colors" data-i18n="catalogue">${t.catalogue}</a>
            <a href="./fashion.html" class="hover:text-brand-yellow transition-colors" data-i18n="fashion">${t.fashion}</a>
            <a href="./favourite.html" class="hover:text-brand-yellow transition-colors" data-i18n="favourite">${t.favourite}</a>
            <a href="./lifestyle.html" class="hover:text-brand-yellow transition-colors" data-i18n="lifestyle">${t.lifestyle}</a>
          </nav>

          <div class="mt-auto flex flex-col gap-4">
             <div class="flex items-center justify-between mb-4 pb-4 border-b border-gray-100 dark:border-slate-800">
                <span class="font-bold uppercase text-xs text-gray-400">Settings</span>
                <div class="flex gap-2">
                   <button id="lang-toggle-btn-m" class="w-10 h-10 flex justify-center items-center rounded-lg bg-gray-100 dark:bg-slate-800 font-bold text-xs text-black dark:text-white uppercase shadow-sm">${lang}</button>
                   <button id="theme-toggle-btn-m" class="w-10 h-10 flex justify-center items-center rounded-full bg-gray-100 dark:bg-slate-800 shadow-sm">
                     
                   </button>
                </div>
             </div>
             <a href="./login.html" class="w-full py-4 text-center font-bold border-2 border-black dark:border-white rounded-xl" data-i18n="login">${t.login}</a>
             <a href="./signup.html" class="w-full py-4 text-center font-bold bg-black text-white dark:bg-white dark:text-black rounded-xl" data-i18n="signup">SIGN UP</a>
          </div>
        </div>
      </header>
    `;

    this.setupListeners();
    this.setActiveState();
  }

  setupListeners() {
    this.querySelector('#menu-btn')?.addEventListener('click', () => this.toggleMenu());
    this.querySelector('#close-btn')?.addEventListener('click', () => this.toggleMenu());
    this.querySelector('#mobile-overlay')?.addEventListener('click', () => this.toggleMenu());

    // Theme Toggle
    const themeBtns = this.querySelectorAll('#theme-toggle-btn, #theme-toggle-btn-m');
    themeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        toggleTheme();
      });
    });

    // Language Toggle
    const langBtns = this.querySelectorAll('#lang-toggle-btn, #lang-toggle-btn-m');
    langBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = localStorage.getItem('lang') || 'en';
        const langs = ['en', 'uz', 'ru'];
        const next = langs[(langs.indexOf(current) + 1) % langs.length];
        updateLanguage(next);
      });
    });
  }

  setActiveState() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const links = this.querySelectorAll('.nav-link');
    links.forEach(link => {
      const linkPath = link.getAttribute('data-path');
      if (linkPath === currentPath) {
        link.classList.add('text-brand-yellow');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('text-brand-yellow');
        link.removeAttribute('aria-current');
      }
    });
  }
}

customElements.define('app-header', AppHeader);
