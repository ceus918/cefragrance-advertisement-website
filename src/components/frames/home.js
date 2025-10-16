import React from 'react';
import '../css/home.css';
import Logo from '../assets/mycoverpage2.png';
import { Link } from 'react-router-dom';


function Home() {
  return (
    <div className="App">
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      {/* Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Aboreto&family=Italianno&display=swap"
        rel="stylesheet"
      />

      {/* Navigation */}
       <header className="flex items-center justify-between bg-white px-6 sm:px-10 py-4">
        <div className="flex items-center gap-[230px] sm:gap-[300px] w-full">
          <div className="brand text-3xl sm:text-5xl text-black">C.E. Fragrance</div>
          <nav className="nav-menu">
            <ul className="flex gap-4 sm:gap-24 list-none m-0 p-0">
              <li>
                <Link to="/" className="uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">HOME</Link>
              </li>
              <li>
                <Link to="/product" className="uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">PRODUCTS</Link>
              </li>
              <li>
                <Link to="/about" className="uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">ABOUT US</Link>
              </li>
              <li>
                <Link to="/contact" className="uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">CONTACT US</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>


      {/* Main Content */}
      <main className="sm:py-16">
        <div className="flex flex-col items-center gap-10 sm:gap-20">
          <img
            src={Logo}
            alt="C.E. Fragrance Bottle"
            className="perfume-image w-[2000px]"
          />
          <p className="tagline text-[10px] sm:text-[10px] md:text-[10px] lg:text-[14px] max-w-[450px] leading-relaxed uppercase text-black text-center">
  IN A WORLD OF FLEETING IMPRESSIONS, OUR FRAGRANCE BECOMES THEIR LASTING SIGNATURE BOLD, REFINED,
  <br />
UNMISTAKABLY THEIRS.
</p>

        </div>
      </main>
    </div>
  );
}

export default Home;
