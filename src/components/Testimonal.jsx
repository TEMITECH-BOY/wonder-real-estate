import React from "react";
import { testimonalData } from "../utils/data";

const Testimonal = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-4 md:px-24 py-12">
      <div className="w-full flex flex-col items-center justify-center relative bg-[#F3F6F2] rounded-4xl mb-12 p-6 md:p-8">
        {/* Heading */}
        <div className="w-full flex flex-col gap-6 items-start justify-start">
          <div className="flex flex-row border-2 border-gray-400 items-center gap-4 px-2 py-1 rounded-full mt-8">
            <span className="w-4 h-4 bg-green-800 rounded-full" />
            <h1 className="text-base text-black">Testimonials</h1>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold">What Clients Say</h2>
        </div>

        {/* Scrollable Cards */}
        <div className="w-full mt-10 relative">
          {/* Scroll Buttons (optional) */}

          <div
           
            className="w-full overflow-x-auto scroll-smooth px-2 md:px-8 py-8"
          >
            <div className="flex gap-6 min-w-[1000px]">
              {testimonalData.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg min-w-[280px] md:min-w-[320px] lg:min-w-[360px] flex flex-col justify-between min-h-[350px]"
                >
                  <h2 className="text-gray-800 text-base md:text-lg font-semibold leading-relaxed">
                    {item.Statement}
                  </h2>
                  <span className="flex flex-row items-start gap-4 mt-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="flex flex-col">
                      <h3 className="text-sm font-semibold">{item.name}</h3>
                      <p className="text-sm text-gray-500">{item.title}</p>
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonal;
