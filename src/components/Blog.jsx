import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { blogData } from "../utils/data";

const Blog = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-white px-4 md:px-24 py-12">
      <div className="w-full h-fit flex flex-col items-center justify-center relative bg-[#F3F6F2] rounded-4xl mb-12 p-6 md:p-8">
        {/* Heading */}
        <div className="w-full flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <span className="flex flex-col gap-4 items-start">
            <div className="flex flex-row items-center border-2 border-gray-400 gap-4 px-2 py-1 rounded-full mt-4">
              <span className="w-4 h-4 bg-green-900 rounded-full"></span>
              <h1 className="text-base text-black">Blogs</h1>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Popular Articles</h2>
          </span>

          <span className="w-fit flex flex-row border-2 border-green-900 items-center gap-2 bg-white p-1 rounded-full">
            <span className="p-1 bg-green-900 rounded-full">
              <GoArrowUpRight className="text-sm text-white" />
            </span>
            <a href="#" className="text-gray-500 text-sm mr-2">
              View All
            </a>
          </span>
        </div>

        {/* Blog Cards */}
        <div className="w-full mt-10">
          <div className="w-full overflow-x-auto scroll-smooth px-2 md:px-8 py-8">
            <div className="flex gap-6 min-w-[1000px]">
              {blogData.map((item, index) => (
                <div
                  key={index}
                  className="min-w-[280px] md:min-w-[360px] lg:min-w-[400px] bg-white rounded-2xl shadow-lg flex flex-col justify-between min-h-[400px] p-6"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-base text-gray-500">{item.description}</p>
                  <span className="flex flex-row items-center gap-2 mt-4">
                    <GoArrowUpRight className="text-black" />
                    <h3 className="text-sm font-semibold">Learn More</h3>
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

export default Blog;
