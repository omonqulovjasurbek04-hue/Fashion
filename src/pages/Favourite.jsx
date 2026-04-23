import React from 'react'
import img1 from "../assets/Rectangle 20.png"
import img2 from "../assets/Rectangle 21.png"
import img3 from "../assets/Rectangle 22.png"
import img4 from "../assets/Rectangle 49.png"
import img5 from "../assets/Rectangle 50.png"
import img6 from "../assets/charming-slim-brunette-woman-pin-up-dress-coquettishly-raised-her-leg-isolated-wall.png"
import img7 from "../assets/curly-woman-jumping-purple-background-young-cheerful-girl-green-skirt-pink-sweater-looks-away-isolated 1.png"
import img8 from "../assets/slender-girl-great-mood-is-having-fun-dancing-with-bag-her-hands-shot-italian-model-wrap-dress 1.png"
function Favourite() {
    return (
        <>
            <main id="main-content" class="main-grow section-padded grow container mb-[50px] mx-auto">
                <div class="fav-header">
                    <h1 class="fav-title">
                        <span data-i18n="favourite">Your</span> <span class="fav-title-highlight" data-i18n="favourite">Favourites</span>
                    </h1>
                    <p class="fav-subtitle">Items you've added to your wishlist.</p>
                </div>

                {/* <!-- Populated State --> */}
                <div class="fav-grid">
                    {/* <!-- Item 1 --> */}
                    <div class="fav-item">
                        <img src={img1} alt="Hoodie" class="fav-item-image" loading="lazy" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Hoodie with Tape</h3>
                                    <p class="fav-item-variant">Yellow / Medium</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$50.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 2 --> */}
                    <div class="fav-item">
                        <img src={img2} alt="Coat" class="fav-item-image object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Classic Parka</h3>
                                    <p class="fav-item-variant">Beige / Large</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$120.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 3 --> */}
                    <div class="fav-item">
                        <img src={img3} alt="T-Shirt" class="fav-item-image object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Graphic T-Shirt</h3>
                                    <p class="fav-item-variant">White / Medium</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$30.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 4 --> */}
                    <div class="fav-item">
                        <img src={img4} alt="Jacket" class="fav-item-image object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Denim Jacket</h3>
                                    <p class="fav-item-variant">Blue / Small</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$85.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 5 --> */}
                    <div class="fav-item">
                        <img src={img5} alt="Tee" class="fav-item-image object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Casual White Tee</h3>
                                    <p class="fav-item-variant">White / Large</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$25.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 6 --> */}
                    <div class="fav-item">
                        <img src={img6} alt="Dress" class="fav-item-image fav-item-image-purple object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Striped Pink Dress</h3>
                                    <p class="fav-item-variant">Pink / Medium</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$45.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 7 --> */}
                    <div class="fav-item">
                        <img src={img7} alt="Skirt" class="fav-item-image fav-item-image-purple object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Green Skirt</h3>
                                    <p class="fav-item-variant">Green / Small</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$55.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Item 8 --> */}
                    <div class="fav-item">
                        <img src={img8} alt="Wrap Dress" class="fav-item-image object-top" />
                        <div class="fav-item-body">
                            <div class="fav-item-top">
                                <div>
                                    <h3 class="fav-item-name">Polkadot Red Dress</h3>
                                    <p class="fav-item-variant">Red / Medium</p>
                                </div>
                                <button class="fav-heart-btn">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78v0z" /></svg>
                                </button>
                            </div>
                            <div class="fav-item-bottom">
                                <span class="fav-item-price">$95.00</span>
                                <button class="btn-add-cart-sm" data-i18n="add_to_cart">Add to Cart</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Favourite