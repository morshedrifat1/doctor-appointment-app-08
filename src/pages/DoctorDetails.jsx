import React from 'react';
import { LiaRegistered } from 'react-icons/lia';
import { RiErrorWarningLine } from 'react-icons/ri';
import { useLoaderData, useParams } from 'react-router';

const DoctorDetails = () => {
    const datas = useLoaderData();
    const params = useParams();
    const doctorDetails = datas.find(data=>data.id===parseInt(params.id));
    return (
        <div className='pb-20'>
            <div className='bg-white text-center py-18 rounded-3xl'>
                <h1 className='text-3xl font-extrabold text-[#141414]'>Doctor’s Profile Details</h1>
                <p className="text-base leading-6.5 max-w-[1009px] mx-auto mt-4 text-[#14141470] text-center">Discover experienced and compassionate doctors specializing in various fields, committed to delivering personalized, high-quality medical care tailored to your needs for a healthier, happier life.</p>
            </div>

            <div className='flex flex-wrap gap-6 bg-white p-8 sm:p-14 mt-8 rounded-3xl'>
                <div>
                    <img className='w-[335px] h-[383px] object-cover rounded-2xl' src={doctorDetails.img} alt="" />
                </div>
                <div>
                    <h1 className='font-extrabold text-3xl text-[#0F0F0F]'>{doctorDetails.name}</h1>
                    <p className='font-medium text-lg text-[#0F0F0F60] mt-3'>{doctorDetails.education}</p>
                    <p className='font-medium text-lg text-[#0F0F0F60] mt-1'>{doctorDetails.speciality}</p>
                    <div className='mt-3'>
                        <p className='font-medium text-[#0F0F0F50] text-lg'>Working at </p>
                        <h1 className='font-bold text-xl text-[#0F0F0F] mt-2'>{doctorDetails.working}</h1>
                    </div>
                    <div className='border-b-2 border-dashed border-[#d5d5d5] mt-4'></div>
                    <p className='flex items-center gap-3 text-[#575757] mt-4'><LiaRegistered className='text-[#575757]' size={20} /> Reg No: {doctorDetails.reg}</p>
                    <div className='border-b-2 border-dashed border-[#d5d5d5] mt-4'></div>
                    <div className='flex flex-wrap gap-4 mt-4'>
                        <p className='text-base font-bold text-[#0F0F0F]'>Availability</p>
                        <ul className='flex flex-wrap gap-4'>
                        {doctorDetails.available.map(day=><li className='text-sm font-medium text-[#FFA000] bg-[#fff5e5] border border-[#ffe4b7] rounded-full py-1.5 px-4'>{day}</li>)}
                        </ul>
                    </div>
                    <h1 className='mt-4'><span className='font-extrabold text-base text-[#141414]'>Consultation Fee:&nbsp;&nbsp;</span><span className='text-base font-medium text-[#176AE5]'> Taka:{doctorDetails.fee}</span><span className='text-base text-[#141414] font-medium '> (incl. Vat) </span><span className='text-[#176AE5] text-base font-medium'> Per consultation </span></h1>
                </div>
            </div>

            <div className='bg-white mt-8 rounded-3xl p-5 sm:p-8'>
                    <h1 className='text-2xl font-extrabold text-[#141414] text-center'>Book an Appointment</h1>
                    <div className='border-b-2 border-dashed border-[#d5d5d5] mt-4'></div>
                    <div className='flex justify-between mt-4'>
                        <h3 className='text-[#0F0F0F] text-lg font-bold'>Availability</h3>
                        <p className='bg-[#e6f5ea] border border-[#bae2c5] rounded-full px-2 py-[7px] text-[#09982F] text-sm font-medium '>Doctor Available Today</p>
                    </div>
                    <div className='border-b-2 border-dashed border-[#d5d5d5] mt-4'></div>
                    <p className='text-[#FFA000] bg-[#fff5e5] border border-[#ffe4b7] sm:rounded-full rounded-3xl px-5 sm:px-2 py-[7px] text-sm font-medium flex flex-col sm:flex-row gap-2 mt-6'> <RiErrorWarningLine size={20} />
                    Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
                    <button className='bg-[#176ae5] text-white font-medium text-base md:text-lg md:px-8 py-2 rounded-full cursor-pointer w-full mt-10'>Book Appointment Now</button>
            </div>
        </div>
    );
};

export default DoctorDetails;