import React, { useState } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full  text-white px-6 ">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/logo.jpg"
            alt="Company Logo"
            className="h-16 w-16 inline-block mr-2"
          />
          <div className="text-base font-semibold flex flex-col border-l-2 border-white pl-2 leading-tight">
            <h1>Wonder</h1>
            <h1>Real Estate</h1>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold">
          <a href="#home" className="hover:text-gray-300">
            Home
          </a>
          <a href="#about" className="hover:text-gray-300">
            About Us
          </a>
          <a href="#service" className="hover:text-gray-300">
            Service
          </a>
          <a href="#news" className="hover:text-gray-300">
            News
          </a>
          <a href="#contact" className="hover:text-gray-300">
            Contact
          </a>
        </nav>

        {/* Contact Button */}
        <div className="hidden md:flex items-center bg-white p-1 gap-2 rounded-full hover:bg-gray-100 transition-colors">
          <span className="p-1 bg-green-900 rounded-full">
            <GoArrowUpRight className="text-2xl text-white" />
          </span>
          <a
            href="#contact"
            className="text-green-900 mr-6 text-sm font-semibold"
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav className="flex flex-col mt-4 space-y-4 text-sm font-semibold md:hidden">
          <a href="#home" className="hover:text-gray-300">
            Home
          </a>
          <a href="#about" className="hover:text-gray-300">
            About Us
          </a>
          <a href="#service" className="hover:text-gray-300">
            Service
          </a>
          <a href="#news" className="hover:text-gray-300">
            News
          </a>
          <a href="#contact" className="hover:text-gray-300">
            Contact
          </a>

          {/* Mobile Contact Button */}
          <div className="flex items-center bg-white p-1 gap-2 rounded-full w-fit hover:bg-gray-100 transition-colors">
            <span className="p-1 bg-green-900 rounded-full">
              <GoArrowUpRight className="text-2xl text-white" />
            </span>
            <a
              href="#contact"
              className="text-green-900 mr-4 text-sm font-semibold"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
