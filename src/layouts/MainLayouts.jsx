import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";

const MainLayouts = () => {
  return (
    <div>
      <Header></Header>
      <div className="max-w-[1280px] mx-auto px-5">
        <Outlet></Outlet>
      </div>
      <Footer className='px-5'></Footer>
    </div>
  );
};

export default MainLayouts;
