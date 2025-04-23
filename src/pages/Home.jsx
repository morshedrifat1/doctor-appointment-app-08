import React from 'react';
import Hero from '../components/Hero';
import DoctorsContainer from '../components/DoctorsContainer';
import { useLoaderData } from 'react-router';
import HospitalDetails from '../components/HospitalDetails';

const Home = () => {
  const data = useLoaderData();
    return (
        <div>
          <Hero></Hero>
          <DoctorsContainer data={data}></DoctorsContainer>
          <HospitalDetails></HospitalDetails>
        </div>
    );
};

export default Home;