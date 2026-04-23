import React from 'react'
import { Link } from "react-router-dom";
import golobal1 from '../assets/social-fb.svg'
import golobal2 from '../assets/social-in.svg'
import golobal3 from '../assets/social-tw.svg'
import golobal4 from '../assets/social-ig.svg'
function Footer() {
  return (
    <>
      <footer className="bg-black text-white pt-20 px-6 pb-16 mt-auto">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-[4fr_8fr] lg:grid-cols-[5fr_7fr] gap-12 md:gap-8 lg:pr-16">
          <div className="md:pr-16">
            <h2 className="text-3xl font-black tracking-widest uppercase mb-6 text-white">FASHION</h2>
            <p className="text-gray-400 font-medium text-[15px] leading-loose mb-8" data-i18n="brand_desc">
              Brand Description
            </p>
            <div className="flex gap-4">
              <Link to="#" className="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="Facebook">
                <img src={golobal1} width="20" height="20" alt="" />
              </Link>
              <Link to ="#" className="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="Instagram">
                <img src={golobal2} width="24" height="24" alt="" />
              </Link>
              <Link to="#" className="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="Twitter">
                <img src={golobal3} width="20" height="20" alt="" />
              </Link>
              <Link to="#" className="w-[52px] h-[52px] bg-brand-yellow rounded-[15px] flex justify-center items-center text-black transition-all duration-300 hover:bg-white hover:-translate-y-1 shadow-sm" aria-label="LinkedIn">
                <img src={golobal4} width="20" height="20" alt="" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-10 justify-between md:justify-end md:gap-24 lg:gap-24 text-[15px]">
            <div className="flex flex-col">
              <h4 className="font-black text-[22px] mb-8 text-white" data-i18n="company">Company</h4>
              <ul className="flex flex-col gap-5">
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="about">About</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="contact">contact</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="support">Support</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="careers">Careers</Link></li>
              </ul>
            </div>
            <div className="flex flex-col">
              <h4 className="font-black text-[22px] mb-8 text-white" data-i18n="quick_link">Quick Link</h4>
              <ul className="flex flex-col gap-5">
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="share_location">Share Location</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="orders_tracking">Orders Tracking</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="size_guide">Size Guide</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="faqs">FAQs</Link></li>
              </ul>
            </div>
            <div className="flex flex-col">
              <h4 className="font-black text-[22px] mb-8 text-white" data-i18n="legal">Legal</h4>
              <ul className="flex flex-col gap-5">
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="terms">Terms</Link></li>
                <li><Link to="#" className="text-gray-400 font-medium transition-colors hover:text-brand-yellow" data-i18n="privacy">Privacy</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

    </>
    
  )
}

export default Footer
