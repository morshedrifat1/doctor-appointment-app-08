import React from 'react';
import { FiPlusCircle } from 'react-icons/fi';
import { Link, useParams } from 'react-router';

const DoctorDetailsError = () => {
    const params = useParams();
    console.log(params);
    return (
        <div className='lg:p-20 p-5'>
            <div className='bg-white py-18 rounded-3xl flex flex-col justify-center items-center'>
                <h1 className='text-3xl text-center font-extrabold text-[#141414]'>No Doctor Found!!</h1>
                <p className="text-base  mx-auto mt-4 text-[#14141470] text-center mb-4">No Doctor Found with this registration No-</p>
                
                <p className='flex gap-3 items-center font-bold mx-auto'><FiPlusCircle size={20} />{params.id}</p>
                <Link to={'/'}><button className='bg-[#176ae5] text-white font-medium text-base md:text-lg px-4 md:px-8 py-2 rounded-full cursor-pointer mt-5'>View All Doctors</button></Link>

                
            </div>
            
        </div>
    );
};

export default DoctorDetailsError;

// No Doctor Found!!
// No Doctor Found with this registration fia
// BD-dvfdgvdfgfdgv
// View All Doctors