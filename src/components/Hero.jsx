import React from "react";
import Navbar from "./Navbar";
import { GoArrowUpRight } from "react-icons/go";

const Hero = () => {
  return (
    <section className="w-full bg-white">
      <div className="w-full h-screen flex flex-col justify-between rounded-4xl bg-[url(/hero.avif)] bg-center bg-no-repeat bg-cover px-6 md:px-16 py-8">
        {/* Navbar inside Hero */}
        <div className="w-full">
          <Navbar />
        </div>

        {/* Hero Content */}
        <div className="w-full max-w-5xl text-white">
          <h1 className="text-4xl md:text-6xl md:w-[600px] font-semibold mb-4">
            Wonder Real Estate Management
          </h1>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between text-lg md:text-xl mb-8">
            <p className="mb-4 md:mb-0">
              Smart, Hassle-Free Property Management Tailored For You
            </p>

            {/* Explore Button */}
            <a
              href="#explore"
              className="flex items-center bg-white p-1 gap-2 rounded-full hover:bg-gray-100 transition"
            >
              <span className="p-2 bg-green-900 rounded-full">
                <GoArrowUpRight className="text-white text-xl" />
              </span>
              <span className="text-sm text-gray-700 font-semibold mr-3">
                Explore Now
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
