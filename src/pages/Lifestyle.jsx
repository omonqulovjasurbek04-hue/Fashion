import React from 'react'
import img1 from '../assets/Rectangle 49.png'
import img2 from '../assets/Rectangle 50.png'
import img3 from '../assets/charming-slim-brunette-woman-pin-up-dress-coquettishly-raised-her-leg-isolated-wall.png'
function Lifestyle() {
  return (
    <>
      <main id="main-content" class="main-grow">
    {/* <!-- Hero Banner --> */}
    <div class="lifestyle-hero">
      <div class="lifestyle-hero-inner">
        <h1 class="lifestyle-title">
          <span class="lifestyle-title-highlight" data-i18n="lifestyle">LIFESTYLE</span>
        </h1>
        <p class="lifestyle-desc">
          More than just clothing, we represent a modern, dynamic lifestyle. Read our latest articles and get inspired by the community.
        </p>
      </div>
    </div>

    {/* <!-- Article Grid --> */}
    <div class="section-padded container mx-auto mb-[50px]">
      <div class="articles-grid">
        
        {/* <!-- Article 1 --> */}
        <article class="article-card">
          <div class="article-image">
            <img src={img1} alt="" loading="lazy"/>
          </div>
          <span class="article-category">Community</span>
          <h3 class="article-title">How to build a sustainable wardrobe</h3>
          <p class="article-excerpt">A guide to making conscious fashion choices without sacrificing your unique personal style.</p>
          <a href="#" class="article-link">Read More</a>
        </article>

        {/* <!-- Article 2 --> */}
        <article class="article-card">
          <div class="article-image">
            <img src={img2} alt="" loading="lazy"/>
          </div>
          <span class="article-category">Style Tips</span>
          <h3 class="article-title">Streetwear essentials for 2026</h3>
          <p class="article-excerpt">Discover the key pieces you need to curate the perfect casual, yet edgy everyday look.</p>
          <a href="#" class="article-link">Read More</a>
        </article>

        {/* <!-- Article 3 --> */}
        <article class="article-card">
          <div class="article-image article-image-fit">
            <img src={img3} alt="" loading="lazy"/>
          </div>
          <span class="article-category">Interviews</span>
          <h3 class="article-title">Meet the designers</h3>
          <p class="article-excerpt">An exclusive interview with the creative minds behind our latest vibrant summer collection.</p>
          <a href="#" class="article-link">Read More</a>
        </article>

      </div>
      
      <div class="load-more-wrapper flex justify-center mt-[40px]">
        <button class="bg-black text-white px-10 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-800 cursor-pointer border-none shadow-lg" data-i18n="load_more">
          Load More Articles
        </button>
      </div>
    </div>
  </main>
    </>
  )
}

export default Lifestyle