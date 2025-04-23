import React from "react";
import { Link, NavLink } from "react-router";
import Button from "./Button";

const Header = () => {
  return (
    <div className="bg-[#EFEFEF] py-3 px-4">
      <div className="navbar max-w-[1280px] mx-auto">
        <div className="navbar-start space-x-2">
          <div className="dropdown bg-white rounded-lg">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden bg-white rounded-lg p-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52  p-2 shadow space-y-2"
            >
              <Link to={"/"}>
                <li>Home</li>
              </Link>
              <Link to={"/my-booking"}>
                <li>My-Booking</li>
              </Link>
              <Link to={"/blog"}>
                <li>Blogs</li>
              </Link>
              <Link to={"/contact-us"}>
                <li>Contact Us</li>
              </Link>
            </ul>
          </div>
          <Link to={"/"}>
            <img src="/img/logo.png" alt="" />
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal space-x-10">
            <NavLink className={({isActive})=>isActive?'border-b-2 border-[#0f0f0f] pb-1':''} to={"/"}>
              <li className="font-medium text-base text-[#525252]">Home</li>
            </NavLink>
            <NavLink className={({isActive})=>isActive?'border-b-2 border-[#0f0f0f] pb-1':''} to={"/my-booking"}>
              <li className="font-medium text-base text-[#525252]">My-Booking</li>
            </NavLink>
            <NavLink className={({isActive})=>isActive?'border-b-2 border-[#0f0f0f] pb-1':''} to={"/blog"}>
              <li className="font-medium text-base text-[#525252]">Blogs</li>
            </NavLink>
            <NavLink className={({isActive})=>isActive?'border-b-2 border-[#0f0f0f] pb-1':''} to={"/contact-us"}>
              <li className="font-medium text-base text-[#525252]">Contact Us</li>
            </NavLink>
          </ul>
        </div>
        <div className="navbar-end">
            <Button link={"/"} btnText={'Emergency'}></Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
