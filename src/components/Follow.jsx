import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { followUsData } from "../utils/data";

const Follow = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-[#F3F6F2] py-12 px-4 md:px-0">
      {/* Heading */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between px-4 md:px-32 rounded-4xl mb-6">
        <div className="flex flex-col items-start gap-2">
          <h2 className="text-2xl md:text-4xl font-bold">
            Follow Us On Instagram
          </h2>
          <p className="text-sm md:text-lg text-black">
            See all our Instagram posts and stay updated
          </p>
        </div>
        <a
          href="#"
          className="flex flex-row items-center gap-2 border-2 border-green-800 bg-white p-1 rounded-full"
        >
          <span className="p-1 bg-green-800 rounded-full">
            <GoArrowUpRight className="text-sm text-white" />
          </span>
          <span className="text-gray-500 text-sm pr-2">View all</span>
        </a>
      </div>

      {/* Instagram Posts */}
      <div className="w-full max-w-7xl overflow-x-auto px-4 md:px-8">
        <div className="flex gap-4 md:gap-6 py-4 md:py-8 w-fit">
          {followUsData.map((item, index) => (
            <div key={index} className="min-w-[160px] md:min-w-[200px]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 md:h-64 object-cover rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Follow;
