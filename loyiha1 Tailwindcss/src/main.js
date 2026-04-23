import './components/Header.js';
import './components/Footer.js';
import './components/Newsletter.js';
import { updateLanguage, getCurrentTranslations } from './utils/i18n.js';
import { initTheme, toggleTheme } from './utils/theme.js';
import { initCart, addToCart } from './utils/cart.js';

// =============================================
// MAIN INITIALIZATION
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Theme
  const savedTheme = initTheme();
  
  // 2. Initialize Language
  const savedLang = localStorage.getItem('lang') || 'en';
  updateLanguage(savedLang);

  // 3. Initialize Cart
  initCart();

  const header = document.querySelector('header');
  if (!header) return;

  // =============================================
  // HEADER CONTROLS (Language + Dark Mode)
  // =============================================
  setupHeaderControls(header);

  // =============================================
  // MOBILE MENU
  // =============================================
  setupMobileMenu(header);

  // =============================================
  // INTERACTIVE ELEMENTS
  // =============================================
  setupScrollProgress();
  setupScrollReveal();
  setupInteractiveElements();
});

function setupScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
  });
}

function setupScrollReveal() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // observer.unobserve(entry.target); // Keep observing if we want it to repeat
      }
    });
  }, observerOptions);

  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  targets.forEach(t => observer.observe(t));
}

function setupHeaderControls(header) {
  const topControls = document.createElement('div');
  topControls.className = 'flex items-center gap-2 md:gap-3 ml-auto mr-2 md:mr-0 z-50 shrink-0';

  // Language Dropdown
  const langSelect = document.createElement('select');
  langSelect.id = 'lang-select';
  langSelect.className = 'control-select';
  langSelect.innerHTML = `
    <option value="en">EN</option>
    <option value="uz">UZ</option>
    <option value="ru">RU</option>
  `;
  
  langSelect.value = localStorage.getItem('lang') || 'en';
  langSelect.addEventListener('change', (e) => updateLanguage(e.target.value));

  // Dark Mode Toggle
  const themeBtn = document.createElement('button');
  themeBtn.id = 'theme-toggle';
  themeBtn.className = 'control-btn';
  
  const updateToggleUI = (isDark) => {
    themeBtn.innerHTML = isDark ? 
      `<svg class="w-5 h-5 md:w-6 md:h-6 text-brand-yellow" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg>` :
      `<svg class="w-5 h-5 md:w-6 md:h-6 text-brand-yellow" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18.75a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zM6.166 18.894a.75.75 0 001.06 1.06l1.59-1.591a.75.75 0 10-1.061-1.06l-1.59 1.591zM4.5 12a.75.75 0 01-.75-.75H1.5a.75.75 0 000 1.5h2.25a.75.75 0 01.75-.75zM6.166 5.106a.75.75 0 00-1.06 1.06l1.591 1.59a.75.75 0 101.06-1.061l-1.59-1.59z"/></svg>`;
  };

  updateToggleUI(document.documentElement.getAttribute('data-theme') === 'dark');

  themeBtn.addEventListener('click', () => {
    const newTheme = toggleTheme();
    updateToggleUI(newTheme === 'dark');
  });

  topControls.appendChild(langSelect);
  topControls.appendChild(themeBtn);
  
  // Find injection point
  const headerRight = header.querySelector('div.flex.items-center.gap-2.md\\:gap-4.ml-auto') || 
                      header.querySelector('.flex.items-center.gap-3');
  
  if (headerRight) {
    headerRight.prepend(topControls);
  }
}

function setupMobileMenu(header) {
  const nav = header.querySelector('nav');
  if (!nav) return;

  const hamburger = document.createElement('button');
  hamburger.className = 'md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 z-[60] relative border-none bg-transparent cursor-pointer ml-4';
  hamburger.innerHTML = `<span></span><span></span><span></span>`;
  hamburger.querySelectorAll('span').forEach(s => s.className = 'w-6 h-0.5 bg-current transition-all duration-300 block');

  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'fixed inset-0 z-[55] flex flex-col items-center justify-center gap-6 opacity-0 pointer-events-none transition-all duration-300 bg-white dark:bg-[#0F172A]';

  nav.querySelectorAll('a').forEach(link => {
    const ml = link.cloneNode(true);
    ml.className = 'text-xl font-black uppercase tracking-wider hover:text-brand-yellow text-brand-dark dark:text-white';
    ml.addEventListener('click', () => closeMenu());
    mobileMenu.appendChild(ml);
  });

  document.body.appendChild(mobileMenu);
  header.querySelector('.flex.items-center.gap-2.md\\:gap-4.ml-auto')?.appendChild(hamburger);

  let isOpen = false;
  const spans = hamburger.querySelectorAll('span');

  const closeMenu = () => {
    isOpen = false;
    mobileMenu.classList.add('opacity-0', 'pointer-events-none');
    document.body.classList.remove('overflow-hidden');
    spans[0].style.transform = ''; spans[1].style.opacity = '1'; spans[2].style.transform = '';
  };

  hamburger.addEventListener('click', () => {
    isOpen = !isOpen;
    if (isOpen) {
      mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
      document.body.classList.add('overflow-hidden');
      spans[0].style.transform = 'translateY(8px) rotate(45deg)'; spans[1].style.opacity = '0'; spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
    } else {
      closeMenu();
    }
  });

  window.addEventListener('themeChanged', (e) => {
    mobileMenu.classList.toggle('bg-white', e.detail.theme !== 'dark');
    mobileMenu.classList.toggle('bg-[#0F172A]', e.detail.theme === 'dark');
  });
}

function setupInteractiveElements() {
  // Load More logic
  document.querySelectorAll('button').forEach(btn => {
    const txt = btn.textContent.toLowerCase();
    if (txt.includes('load more') || txt.includes('yuklash') || txt.includes('загрузить')) {
      btn.addEventListener('click', () => {
        const original = btn.textContent;
        btn.textContent = 'Loading...'; btn.disabled = true;
        setTimeout(() => {
          btn.textContent = 'No more items';
          setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 2000);
        }, 1000);
      });
    }
  });

  // Shop Now / Cart logic
  document.querySelectorAll('.group.cursor-pointer').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      addToCart();
      const badge = document.querySelector('.cart-badge-container');
      if (badge) {
        badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 300 });
      }
    });
  });

  // Floating Cart
  const cartWrapper = document.createElement('div');
  cartWrapper.className = 'fixed bottom-20 right-6 z-50 cart-badge-container';
  cartWrapper.innerHTML = `
    <button class="w-14 h-14 bg-brand-yellow text-black rounded-full flex items-center justify-center shadow-lg text-2xl hover:scale-110 transition-transform">
      🛒 <span class="cart-badge absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold"></span>
    </button>
  `;
  document.body.appendChild(cartWrapper);
  initCart(); // Refresh badge

  // Search logic
  const grid = document.querySelector('main .grid');
  if (grid) {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = getCurrentTranslations().search_placeholder;
    searchInput.className = 'w-full max-w-xl mx-auto block mb-12 px-6 py-4 rounded-full border-2 border-gray-100 dark:bg-slate-800 dark:border-slate-700 outline-none focus:border-brand-yellow transition-all';
    searchInput.setAttribute('data-i18n', 'search_placeholder');
    grid.parentNode.insertBefore(searchInput, grid);

    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      Array.from(grid.children).forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(term) ? '' : 'none';
      });
    });
  }
}
