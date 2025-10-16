import React from 'react';
import '../css/product.css';
import Bottle1 from '../assets/bottle1.png';
import Bottle2 from '../assets/bottle2.png';
import Bottle3 from '../assets/bottle3.png';
import Bottle4 from '../assets/bottle4.png';
import { Link } from 'react-router-dom';

function Product() {
  return (
    <div className="product-app">
      

      {/* Header */}
      <header className="product-header flex items-center justify-between bg-white px-6 sm:px-10 py-4">
        <div className="product-header-container flex items-center gap-[230px] sm:gap-[300px] w-full">
          <div className="brand text-3xl sm:text-5xl text-black">
            C.E. Fragrance
          </div>
          <nav className="product-nav-menu">
            <ul className="product-nav-list flex gap-4 sm:gap-24 list-none m-0 p-0">
              <li>
                <Link
                  to="/"
                  className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition"
                >
                  HOME
                </Link>
              </li>
              <li>
                <Link
                  to="/product"
                  className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition"
                >
                  PRODUCTS
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition"
                >
                  ABOUT US
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition"
                >
                  CONTACT US
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="product-main">
        <h1 className="product-title text-2xl sm:text-4xl font-normal text-center mb-10 text-black uppercase">
          Fragrance Collection
        </h1>

        <div className="product-grid grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center max-w-4xl mx-auto">

          {/* Product Cards */}
          <div className="">
            <img src={Bottle1} alt="C.E Fragrance Bottle 1" className="" />
          </div>

          <div className="">
            <img src={Bottle2} alt="C.E Fragrance Bottle 2" className="" />
          </div>

          <div className="">
            <img src={Bottle3} alt="C.E Fragrance Bottle 3" className="" />
          </div>

          <div className="">
            <img src={Bottle4} alt="Timeless by C.E Fragrance" className="" />
          </div>
        </div>

        {/* Tagline */}
        <div>
        <p className="product-tagline text-[10px] sm:text-[14px] max-w-[450px] mx-auto mt-16 leading-relaxed uppercase text-black text-center">
          INTRODUCING YOUR SIGNATURE SCENT. <br />
          DARING. DIVINE. DISTINCTLY YOU.
        </p>
        </div>

      </main>
    </div>
  );
}

export default Product;
