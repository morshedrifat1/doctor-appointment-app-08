import React from 'react';
import { Link } from 'react-router';

const Button = ({btnText,link}) => {
    return (
        <div>
            <Link to={link}><button className='bg-[#176ae5] text-white font-medium text-base md:text-lg px-4 md:px-8 py-2 rounded-full cursor-pointer'>{btnText}</button></Link>
        </div>
    );
};

export default Button;