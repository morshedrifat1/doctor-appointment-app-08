import React from "react";
const Hero = () => {
  return (
    <div className="text-center py-16 w-full bg-linear-to-t from-white to-[#FFFFFF0] border-3 border-white rounded-3xl justify-items-center px-5">
      <h1 className="text-3xl font-bold sm:text-5xl  sm:font-extrabold text-[#0F0F0F] leading-[40px] sm:leading-[60px]">
        Dependable Care, Backed by Trusted <br /> Professionals.
      </h1>
      <p className="text-base leading-6.5 max-w-[1009px] mx-auto mt-4 text-[#0F0F0F]">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience. Whether it's a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>
      <div className="mt-6">
        <form action="" className="flex flex-wrap justify-center gap-4">
          <input
            className="w-[250px] py-2 md:w-[600px] border rounded-full border-[#d1d5db] bg-white focus:outline-gray-300"
            type="text"
            name=""
            id=""
          />
          <button className="bg-[#176ae5] text-white font-medium text-base md:text-lg px-4 md:px-8 py-2 rounded-full cursor-pointer">
            Search Now
          </button>
        </form>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        <img src="img/hero1.png" alt="" />
        <img src="img/hero1.png" alt="" />
      </div>
    </div>
  );
};

export default Hero;
