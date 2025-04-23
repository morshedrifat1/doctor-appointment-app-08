import React from 'react';
import { LiaRegistered } from 'react-icons/lia';
import { Link } from 'react-router';

const DoctorCard = ({data}) => {
    return (
        <div  className='bg-white p-8 rounded-2xl'>
            <img className='w-[347px] h-[248px] object-cover rounded-2xl' src={data.img} alt="" />
            <div className='flex flex-wrap gap-2 mt-4'>
                <p className='bg-[#e6f5ea] border border-[#bae2c5] rounded-full px-2 py-[7px] text-[#09982F] text-sm font-medium '>Available</p>
                <p className='bg-[#e8f0fc] border border-[#bed5f7] rounded-full px-2 py-[7px] text-[#176AE5] text-sm font-medium '>{data.experience}+ Years Experience</p>
            </div>
            <h1 className='font-extrabold text-2xl text-[#0F0F0F] mt-4'>{data.name}</h1>
            <p className='text-[#0F0F0F60] text-lg font-medium mt-3'>{data.education}</p>
            <div className='border-b-2 border-dashed border-[#d5d5d5] mt-4'></div>
            <p className='flex items-center gap-3 text-[#575757] mt-4'><LiaRegistered className='text-[#575757]' size={20} /> Reg No: {data.reg}</p>
            <Link onClick={window.scrollTo(0, 1000)} to={`/doctor-details/${data.id}`}><button className='text-[#176AE5] border border-[#176AE5] w-full mt-4 text-lg py-2 rounded-full font-medium cursor-pointer'>View Details</button></Link>
            
        </div>
    );
};

export default DoctorCard;