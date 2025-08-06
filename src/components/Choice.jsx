import React from "react";
import { choiceData } from "../utils/data";

const Choice = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center gap-12 px-6 md:px-24 py-12">
      <div className="w-full h-fit flex flex-col gap-6 bg-[#1E411A] rounded-4xl items-center justify-center px-4 sm:px-8">
        {/* Heading */}
        <span className="flex flex-row border-2 border-gray-400 items-center justify-center gap-3 px-2 py-1 rounded-full mt-12 md:mt-16">
          <span className="w-4 h-4 bg-white rounded-full"></span>
          <h1 className="text-sm text-gray-300">Why Choose Us</h1>
        </span>
        <h1 className="text-3xl md:text-4xl text-white font-bold text-center">
          Why Wonder
        </h1>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start justify-start w-full p-4">
          {choiceData.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="w-full min-h-[300px] flex flex-col bg-white items-center justify-start border p-6 rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <span className="p-4 border bg-gray-100 rounded-full flex items-center justify-center">
                  <IconComponent className="w-7 h-7" />
                </span>
                <h1 className="text-xl text-center font-bold mt-6">
                  {item.title}
                </h1>
                <p className="text-gray-500 text-center max-w-[250px] w-full text-base mt-6">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Choice;
