import React from "react";
import { RiFacebookFill } from "react-icons/ri";
import { IoLogoInstagram } from "react-icons/io5";
import { CiLinkedin } from "react-icons/ci";
import { GoArrowUpRight } from "react-icons/go";

const Footer = () => {
  return (
    <section className="w-full bg-[#1E411A] px-4 md:px-12 py-12">
      {/* Top Section */}
      <div className="w-full flex flex-col md:flex-row gap-10 justify-between items-start md:items-center mb-12">
        {/* Logo + Social */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <img
              src="/logo.jpg"
              alt="company Logo"
              className="h-16 w-16 object-cover rounded-full"
            />
            <div className="border-l-2 border-white pl-2 text-white">
              <h1 className="text-lg font-semibold">Wonder</h1>
              <h1 className="text-lg font-semibold">Real Estate</h1>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="p-2 border border-white rounded-full text-white">
              <RiFacebookFill className="text-sm" />
            </span>
            <span className="p-2 border border-white rounded-full text-white">
              <IoLogoInstagram className="text-sm" />
            </span>
            <span className="p-2 border border-white rounded-full text-white">
              <CiLinkedin className="text-sm" />
            </span>
          </div>
        </div>

        {/* Subscription Form */}
        <div className="max-w-xl flex flex-col gap-4">
          <p className="text-white text-lg md:text-2xl font-semibold">
            Be the first to know about new listings, price drops, and expert
            real estate tips—straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 p-2 text-white bg-transparent border border-gray-300 rounded-full placeholder-white"
            />
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-100">
              <span className="p-1 bg-white rounded-full">
                <GoArrowUpRight className="text-black" />
              </span>
              <span className="text-sm text-white">Submit</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white pt-6 flex flex-col md:flex-row items-center justify-between text-white text-sm gap-4">
        <p>© 2025 wonderrealestate.com</p>
        <div className="flex items-center gap-2">
          <span>Terms and Conditions</span>
          <div className="w-[5px] h-[5px] rounded-full bg-white"></div>
          <span>Privacy Statement</span>
        </div>
      </div>
    </section>
  );
};

export default Footer;
