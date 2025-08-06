import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { servicesData } from "../utils/data";

const Services = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 md:px-24 py-12">
      <div className="w-full flex flex-col gap-6 items-start justify-start">
        {/* Section Heading */}
        <div className="flex flex-row border-2 items-center justify-center border-gray-400 gap-3 px-2 py-1 rounded-full mt-12 md:mt-16">
          <span className="w-4 h-4 bg-green-800 rounded-full"></span>
          <h1 className="text-base text-black">Services</h1>
        </div>

        {/* Title + Description */}
        <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h1 className="text-3xl md:text-4xl text-black font-bold">
            Our Services
          </h1>
          <p className="text-gray-500 max-w-xl text-base md:text-xl font-semibold">
            Discover our full range property management solutions tailored to
            your needs
          </p>
        </div>

        {/* Scrollable Grid Container */}
        <div className="w-full overflow-x-auto scroll-smooth px-2 md:px-8 py-8">
          <div className="flex gap-6 min-w-[1000px] md:min-w-full">
            {/* Special Card (2fr look) */}
            <div className="min-w-[320px] md:min-w-[400px] lg:min-w-[500px] min-h-[260px] rounded-4xl bg-[url('/service1.png')] bg-center bg-no-repeat bg-cover p-6 flex flex-col justify-end text-white shadow-lg">
              <div className="flex flex-col items-start justify-start gap-1">
                <h2 className="text-2xl md:text-3xl font-semibold ">
                  Rental Management
                </h2>
                <p className="text-sm md:text-lg ">
                  Full-service rental support – from listing to lease renewal.
                </p>
              </div>
              <div className="w-fit mt-4 flex flex-row items-center justify-between bg-green-800 px-1 py-1 rounded-2xl gap-2">
                <a href="#" className="text-white text-sm md:text-sm">
                  Learn More
                </a>
                <GoArrowUpRight className="text-xl md:text-2xl text-white" />
              </div>
            </div>

            {/* Mapped Cards */}
            {servicesData.map((card, index) => (
              <div
                key={index}
                className="min-w-[260px] md:min-w-[300px] min-h-[350px] lg:min-w-[350px] min-h-[260px] rounded-4xl bg-center bg-no-repeat bg-cover shadow-lg p-4 text-white flex items-end justify-start"
                style={{ backgroundImage: `url(${card.image})` }}
              >
                <h3 className="text-lg md:text-2xl bg-[#392b2e]/60 backdrop-blur-md p-2 rounded-md font-semibold w-fit max-w-[200px]">
                  {card.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
