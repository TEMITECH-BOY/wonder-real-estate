import React from "react";
import { GoArrowUpRight } from "react-icons/go";

const About = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center gap-12 px-6 md:px-24 py-12">
      {/* Header Section */}
      <div className="w-full flex flex-col gap-6 items-start justify-start">
        <span className="flex flex-row border-2 border-gray-400 items-center justify-center gap-4 p-1 rounded-full">
          <span className="w-4 h-4 bg-black rounded-full"></span>
          <h1 className="text-sm text-gray-300">Who We Are</h1>
        </span>

        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <h2 className="text-3xl md:text-4xl font-bold">ABOUT WONDER</h2>
          <p className="text-base md:text-xl font-semibold max-w-2xl">
            Since our launch, we've helped property owners and investors enjoy
            peace of mind through seamless, full-service real estate management.
          </p>
        </div>
      </div>

      {/* Image Block */}
      <div className="w-full min-h-[300px] md:h-[500px] rounded-4xl bg-[url(/about1.jpg)] bg-center bg-no-repeat bg-cover"></div>

      {/* Grid Section */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Text Column */}
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-left mt-4 mb-8">
            Your Trusted Property Management Partner
          </h1>
          <p className="text-base md:text-lg font-semibold mb-6 max-w-xl">
            We specialize in delivering stress-free management for both
            residential and commercial properties. From tenant screening to
            maintenance, we handle it all – so you don't have to.
          </p>
          <p className="text-base md:text-lg font-semibold mb-6 max-w-xl">
            Driven by our passion for real estate and commitment to service, we
            deliver seamless property management that keeps tenants happy and
            maximizes the value of your investment.
          </p>

          {/* CTA Button */}
          <span className="w-fit flex flex-row items-center border-2 border-green-800 gap-2 bg-white p-1 rounded-full hover:bg-gray-100 transition">
            <span className="p-2 bg-green-800 rounded-full">
              <GoArrowUpRight className="text-white text-sm" />
            </span>
            <a
              href="#explore"
              className="text-gray-700 text-sm font-medium pr-3"
            >
              Explore Now
            </a>
          </span>
        </div>

        {/* Image Column */}
        <div className="w-full min-h-[300px] md:h-[500px] rounded-4xl bg-[url(/about2.avif)] bg-center bg-no-repeat bg-cover"></div>
      </div>
    </section>
  );
};

export default About;
