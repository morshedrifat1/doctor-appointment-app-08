import React, { useEffect, useState } from "react";
import DoctorCard from "./DoctorCard";

const DoctorsContainer = ({ data }) => {
  const [displayDoctor, setDsiplayDoctor] = useState([]);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (showAll) {
      setDsiplayDoctor(data);
    } else {
      setDsiplayDoctor(data.slice(0, 6));
    }
  }, [data, showAll]);
  return (
    <div className="justify-items-center pt-20">
      <h1 className="text-3xl font-bold sm:text-4xl  sm:font-extrabold text-[#0F0F0F]">
        Our Best Doctors
      </h1>
      <p className="text-base leading-6.5 max-w-[1009px] mx-auto mt-4 text-[#0F0F0F] text-center">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience. Whether it's a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {displayDoctor.map((dr) => (
          <DoctorCard key={dr.id} data={dr}></DoctorCard>
        ))}
      </div>

      <button
        onClick={() => {
          setShowAll(!showAll);
          if (showAll) {
            window.scrollTo(0, 1000);
          }
        }}
        className="bg-[#176ae5] text-white font-medium text-base md:text-lg px-4 md:px-8 py-2 rounded-full cursor-pointer mt-10"
      >
        {showAll ? "View less Doctors" : "View All Doctors"}
      </button>
    </div>
  );
};

export default DoctorsContainer;
