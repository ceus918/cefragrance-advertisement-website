import React, { useState, useEffect, useRef } from 'react';
import '../css/about.css';
import { Link } from 'react-router-dom';
import PouringImage from '../assets/pour.png';
import cebg from '../assets/cebg.png';
import bg1 from '../assets/bg1.jpg';
import bg2 from '../assets/bg2.jpg';

function About() {
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const [imageVisible, setImageVisible] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollIndicator(window.scrollY < 100);
    };
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (imageRef.current) observer.unobserve(imageRef.current);
    };
  }, []);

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
      <main>
        {/* Hero Section */}
        <section className="relative w-full h-[690px] text-center overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${cebg})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
            <h4 className="text-2xl sm:text-2xl font-normal mb-4 uppercase text-white">
              We're here to help you express your essence through scent
            </h4>
            <p className="text-base sm:text-[14px] leading-relaxed max-w-xl text-white">
              <br />
              C.E. Fragrance is driven by a passion for crafting luxurious perfumes that speak to the soul.
            </p>
          </div>

          {showScrollIndicator && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
              <div className="animate-bounce text-white text-sm sm:text-base">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          )}
        </section>

        {/* About Us 2 */}
        <section className="relative h-[750px] w-full overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${bg2})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.2,
            }}
          ></div>

          <div
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-[190px] px-6 sm:px-20 mx-auto text-left"
            style={{ maxWidth: '900px' }}
          >
            <p className="text-[10px] sm:text-[13px] leading-relaxed font-light mt-[250px]">
              Our team of fragrance experts brings years of experience in blending premium ingredients into unforgettable scents that elevate your everyday moments.
            </p>
            <p className="text-[10px] sm:text-[13px] leading-relaxed font-light mt-[250px]">
              We specialize in helping you find the fragrance that defines your style, evokes your memories, and sets you apart. Whether you're building your personal collection or searching for the perfect gift, our curated line is designed to inspire confidence, sophistication, and self-expression.
            </p>
          </div>
        </section>

        {/* About Us 3 */}
        <section className="relative h-[800px] w-full py-20 bg-white overflow-hidden">
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${bg1})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.02,
            }}
          ></div>

          <div
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-[130px] px-6 sm:px-20 mx-auto items-center"
            style={{ maxWidth: '1000px' }}
          >
            <div className="w-full">
              <img
                ref={imageRef}
                src={PouringImage}
                alt="Artisan pouring fragrance"
                className={`w-full h-auto shadow-md object-cover mt-[100px] transition-all duration-700 ease-out ${
                  imageVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
              />
            </div>

            <div className="text-left">
              <h2 className="text-xl sm:text-2xl font-normal mb-4 mt-[100px]"></h2>
              <p className="text-sm sm:text-[13px] leading-relaxed font-light">
                At C.E. Fragrance, we believe that every scent tells a story — a narrative of cherished memories. Our mission is to craft unique, high-quality fragrances that capture the essence of life’s most meaningful moments. Each bottle is a tribute to experience, emotion, and individuality.
                <br /><br />
                Whether you’re searching for your signature scent or seeking to celebrate someone special, our curated collection offers fragrances for every soul. From timeless classics to bold new blends, our scents are designed to evoke emotion, inspire confidence, and leave a lasting impression.
                <br /><br />
                Fragrance is deeply personal. It has the power to transport us, to transform us, and to stir our story without saying a word. That’s why C.E. Fragrance resonates so strongly with an online audience seeking authenticity and self-expression.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default About;
