import React from "react";

const Contacts = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-white px-4 md:px-24 py-12">
      <div className="w-full h-fit flex flex-col items-center justify-center relative mb-12 p-4 md:p-8">
        {/* Heading */}
        <div className="w-full flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <span className="flex flex-col gap-4 items-start">
            <div className="flex flex-row items-center border-2 border-gray-400 gap-4 px-2 py-1 rounded-full mt-4">
              <span className="w-4 h-4 bg-green-900 rounded-full"></span>
              <h1 className="text-sm md:text-base text-black">Contact</h1>
            </div>
            <h2 className="text-3xl md:text-4xl text-green-900 font-bold">
              Get In Touch
            </h2>
          </span>
          <h3 className="text-sm md:text-base md:w-[250px] text-gray-500 font-semibold">
            Need expert property help? We're here to help.
          </h3>
        </div>

        {/* Contact Form & Image */}
        <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 mt-10">
          <div className="w-full flex flex-col gap-6 bg-[#f3f6f2] rounded-lg p-4 md:p-8">
            <input
              type="text"
              placeholder="Your name or company name"
              className="p-4 border border-gray-300 w-full"
            />
            <input
              type="email"
              placeholder="Email address"
              className="p-4 border border-gray-300 w-full"
            />
            <input
              type="text"
              placeholder="Phone number"
              className="p-4 border border-gray-300 w-full"
            />
            <textarea
              placeholder="Message"
              className="p-4 border border-gray-300 w-full h-[150px] md:h-[200px]"
            ></textarea>
            <button className="bg-green-900 text-white px-6 py-2 w-full md:w-fit">
              Send Message
            </button>
          </div>

          <div className="w-full h-[250px] md:h-auto bg-[url('/contact.avif')] bg-center bg-no-repeat bg-cover rounded-lg"></div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
