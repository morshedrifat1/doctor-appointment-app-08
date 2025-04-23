import React from 'react';
import CountUp from 'react-countup';

const HospitalDetails = () => {
    return (
        <div className='justify-items-center pt-20 pb-20'>
            <h1 className="text-3xl font-bold sm:text-4xl text-center sm:font-extrabold text-[#0F0F0F]">
            We Provide Best Medical Services      </h1>
      <p className="text-base leading-6.5 max-w-[1009px] mx-auto mt-4 text-[#0F0F0F] text-center">
      Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. 
      </p>
      <div className='grid grid-cols-2 gap-6 sm:grid-cols-4 mt-8'>
        <div className='bg-white p-10 rounded-2xl'>
            <img className='w-12 mb-3' src="img/TotalDoctors.png" alt="" />
            <CountUp className='text-4xl font-extrabold text-[#0F0F0F]' suffix="+" end={100} />
            <p className='text-[#0F0F0F70] font-semibold text-xl mt-3'>Total Doctors</p>
        </div>
        <div className='bg-white p-10 rounded-2xl'>
            <img className='w-12 mb-3' src="img/TotalReviews.png" alt="" />
            <CountUp className='text-4xl font-extrabold text-[#0F0F0F]' suffix="+" end={100} />
            <p className='text-[#0F0F0F70] font-semibold text-xl mt-3'>Total Reviews</p>
        </div>
        <div className='bg-white p-10 rounded-2xl'>
            <img className='w-12 mb-3' src="img/Patients.png" alt="" />
            <CountUp className='text-4xl font-extrabold text-[#0F0F0F]' suffix="+" end={100} />
            <p className='text-[#0F0F0F70] font-semibold text-xl mt-3'>Patients</p>
        </div>
        <div className='bg-white p-10 rounded-2xl'>
            <img className='w-12 mb-3' src="img/TotalStuffs.png" alt="" />
            <CountUp className='text-4xl font-extrabold text-[#0F0F0F]' suffix="+" end={100} />
            <p className='text-[#0F0F0F70] font-semibold text-xl mt-3'>Total Stuffs</p>
        </div>
      </div>
        </div>
    );
};

export default HospitalDetails;