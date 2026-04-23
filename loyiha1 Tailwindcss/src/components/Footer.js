import { getCurrentTranslations } from '../utils/i18n.js';

class AppFooter extends HTMLElement {
  connectedCallback() {
    const t = getCurrentTranslations();
    this.render(t);

    window.addEventListener('languageChanged', (e) => {
      this.render(e.detail.t);
    });
  }

  render(t) {
    this.innerHTML = `
      <footer class="bg-black text-white pt-20 px-6 pb-16 mt-auto">
        <div class="container mx-auto grid grid-cols-1 md:grid-cols-[4fr_8fr] lg:grid-cols-[5fr_7fr] gap-12 md:gap-8 lg:pr-16">
          <div class="md:pr-16">
            <h2 class="text-3xl font-black tracking-widest uppercase mb-6 text-white">FASHION</h2>
            <p class="text-gray-400 font-medium text-[15px] leading-loose mb-8" data-i18n="brand_desc">
              ${t.brand_desc}
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="Facebook">
                <img src="./assets/social-fb.svg" width="20" height="20" alt="" />
              </a>
              <a href="#" class="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="Instagram">
                <img src="./assets/social-ig.svg" width="24" height="24" alt="" />
              </a>
              <a href="#" class="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="Twitter">
                <img src="./assets/social-tw.svg" width="20" height="20" alt="" />
              </a>
              <a href="#" class="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="LinkedIn">
                <img src="./assets/social-in.svg" width="20" height="20" alt="" />
              </a>
            </div>
          </div>

          <div class="flex flex-wrap gap-10 justify-between md:justify-end md:gap-24 lg:gap-24 text-[15px]">
            <div class="flex flex-col">
              <h4 class="font-black text-[22px] mb-8 text-white" data-i18n="company">${t.company}</h4>
              <ul class="flex flex-col gap-5">
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="about">${t.about}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="contact">${t.contact}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="support">${t.support}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="careers">${t.careers}</a></li>
              </ul>
            </div>
            <div class="flex flex-col">
              <h4 class="font-black text-[22px] mb-8 text-white" data-i18n="quick_link">${t.quick_link}</h4>
              <ul class="flex flex-col gap-5">
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="share_location">${t.share_location}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="orders_tracking">${t.orders_tracking}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="size_guide">${t.size_guide}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="faqs">${t.faqs}</a></li>
              </ul>
            </div>
            <div class="flex flex-col">
              <h4 class="font-black text-[22px] mb-8 text-white" data-i18n="legal">${t.legal}</h4>
              <ul class="flex flex-col gap-5">
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="terms">${t.terms}</a></li>
                <li><a href="#" class="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="privacy">${t.privacy}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('app-footer', AppFooter);
