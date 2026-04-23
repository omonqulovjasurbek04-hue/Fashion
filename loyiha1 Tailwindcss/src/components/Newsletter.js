import { getCurrentTranslations } from '../utils/i18n.js';

class AppNewsletter extends HTMLElement {
  connectedCallback() {
    const t = getCurrentTranslations();
    this.render(t);

    window.addEventListener('languageChanged', (e) => {
      this.render(e.detail.t);
    });
  }

  render(t) {
    this.innerHTML = `
      <section class="w-full bg-brand-yellow py-24 px-6 reveal">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-[2.5rem] md:text-[3.5rem] font-black text-on-yellow uppercase leading-tight tracking-wider mb-6" data-i18n="community_title">
            JOIN SHOPPING COMMUNITY TO<br class="hidden md:block" /> GET MONTHLY PROMO
          </h2>
          <p class="text-on-yellow font-medium text-lg md:text-xl tracking-wider mb-12 opacity-80" data-i18n="community_desc">
            Type your email down below and be young wild generation
          </p>
          
          <form class="bg-white dark:bg-slate-900 p-2 rounded-[20px] flex flex-col md:flex-row items-center gap-2 md:gap-0 mx-auto max-w-[550px] shadow-2xl">
            <input type="email" placeholder="${t.email_placeholder}" data-i18n="email_placeholder" class="w-full bg-transparent py-4 px-6 outline-none border-none font-semibold text-lg placeholder:text-gray-300" style="color: hsl(var(--brand-text))" required />
            <button type="submit" class="w-full md:w-auto bg-black dark:bg-white text-white dark:text-black py-4 px-10 rounded-2xl font-black uppercase tracking-widest text-sm transition-all hover:opacity-90 active:scale-95 cursor-pointer" data-i18n="send">
              SEND
            </button>
          </form>
        </div>
      </section>
    `;
  }
}

customElements.define('app-newsletter', AppNewsletter);
