import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Button from '../components/Button';


const ErrorPage = () => {
    return (
        <div className='flex h-screen flex-col justify-center items-center'>
            <DotLottieReact className='w-full md:w-[80%]'
      src="https://lottie.host/42755c24-0e1c-4748-a9dc-af33ec9655ad/QfoGVA66Uz.lottie"
      loop
      autoplay
    />
    <Button btnText={'Go Back Home'} link={'/'}></Button>
        </div>
    );
};

export default ErrorPage;