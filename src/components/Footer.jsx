import React from "react";
import { Link } from "react-router";
const Footer = () => {
  return (
    <div className="bg-white py-20  sm:py-25">
      <footer className="max-w-[1280px] mx-auto px-5 text-center">
        <Link>
          <img className="mx-auto" src="/img/logo.png" alt="" />
        </Link>
        <ul className="flex flex-wrap justify-center gap-5 md:gap-11 mt-8">
          <Link to={"/"}>
            <li className="font-medium text-base text-[#525252]">Home</li>
          </Link>
          <Link to={"/my-booking"}>
            <li className="font-medium text-base text-[#525252]">My-Booking</li>
          </Link>
          <Link to={"/blog"}>
            <li className="font-medium text-base text-[#525252]">Blogs</li>
          </Link>
          <Link to={"/contact-us"}>
            <li className="font-medium text-base text-[#525252]">Contact Us</li>
          </Link>
        </ul>
        <div className="border border-[#0F0F0F20] w-full sm:w-[80%] mx-auto mt-8"></div>
        <div className="mt-8">
            <ul className="flex justify-center gap-6">
                <Link target="_blank" to={'https:/facebook.com/morshedrifat1'}><img className="w-9" src="/img/facebook.png" alt="" /></Link>
                <Link target="_blank" to={'https://x.com/MorshedRif734351'}><img className="w-9" src="/img/twitter.png" alt="" /></Link>
                <Link target="_blank" to={'https:/github.com/morshedrifat1'}><img className="w-9" src="/img/github.png" alt="" /></Link>
            </ul>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
