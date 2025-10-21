import React, { useState, useEffect, useRef } from "react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Klik di luar nav = tutup menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav ref={navRef} className="navbar py-4 md:py-7 flex items-center justify-between px-4 md:px-12 lg:px-20 relative bg-white">
      {/* Judul */}
      <div>
        <h1 className="use-IBM font-bold text-2xl md:text-3xl text-[#f95a2c]">Portfolio</h1>
      </div>

      {/* Menu Desktop */}
      <ul className="hidden md:flex gap-4 lg:gap-6 items-center justify-between">
        <li>
          <a href="#home" className="text-black hover:text-[#F95A2C] hover:scale-105 transition-all duration-300 ease-in-out text-sm lg:text-base">
            Home
          </a>
        </li>
        <li>
          <a href="#tools" className="text-black hover:text-[#F95A2C] hover:scale-105 transition-all duration-300 ease-in-out text-sm lg:text-base">
            Tech & Tools
          </a>
        </li>
        <li>
          <a href="#project" className="text-black hover:text-[#F95A2C] hover:scale-105 transition-all duration-300 ease-in-out text-sm lg:text-base">
            Project
          </a>
        </li>
        <li>
          <a href="#contact" className="text-black hover:text-[#F95A2C] hover:scale-105 transition-all duration-300 ease-in-out text-sm lg:text-base">
            Contact
          </a>
        </li>
      </ul>

      {/* Icon Desktop */}
      <ul className="hidden md:flex gap-3 lg:gap-6 justify-between items-center">
        <li>
          <a href="#" className="text-black hover:text-[#F95A2C] transition-colors duration-300">
            <i className="ri-linkedin-fill text-xl"></i>
          </a>
        </li>
        <li>
          <a href="#" className="text-black hover:text-[#F95A2C] transition-colors duration-300">
            <i className="ri-behance-fill text-xl"></i>
          </a>
        </li>
        <li>
          <a href="#" className="text-black hover:text-[#F95A2C] transition-colors duration-300">
            <i className="ri-github-fill text-xl"></i>
          </a>
        </li>
      </ul>

      {/* Hamburger Menu */}
      <button onClick={toggleMenu} className="md:hidden flex flex-col items-center justify-center w-8 h-8 space-y-1 relative z-50">
        <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
        <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`}></span>
        <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t z-40">
          <ul className="flex flex-col py-6 gap-2 text-center">
            <li>
              <a href="#home" className="block text-black hover:text-[#F95A2C] px-4 py-3 transition-all duration-300" onClick={() => setIsMenuOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#tech" className="block text-black hover:text-[#F95A2C] px-4 py-3 transition-all duration-300" onClick={() => setIsMenuOpen(false)}>
                Tech & Tools
              </a>
            </li>
            <li>
              <a href="#project" className="block text-black hover:text-[#F95A2C] px-4 py-3 transition-all duration-300" onClick={() => setIsMenuOpen(false)}>
                Project
              </a>
            </li>
            <li>
              <a href="#contact" className="block text-black hover:text-[#F95A2C] px-4 py-3 transition-all duration-300" onClick={() => setIsMenuOpen(false)}>
                Contact
              </a>
            </li>
          </ul>

          {/* Mobile Social Icons */}
          <div className="pt-2 pb-4 flex justify-center gap-6">
            <a href="#" className="text-black hover:text-[#F95A2C] transition-colors duration-300">
              <i className="ri-linkedin-fill text-xl"></i>
            </a>
            <a href="#" className="text-black hover:text-[#F95A2C] transition-colors duration-300">
              <i className="ri-behance-fill text-xl"></i>
            </a>
            <a href="#" className="text-black hover:text-[#F95A2C] transition-colors duration-300">
              <i className="ri-github-fill text-xl"></i>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
