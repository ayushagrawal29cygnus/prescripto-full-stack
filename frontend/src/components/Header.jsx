// src/components/Header.jsx

import React from 'react';
import { assets } from '../assets/assets';
import ActionButton from './ActionButton'; // Import the new button component

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row bg-primary rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden'>

      {/* --------- Left Section: Content --------- */}
      <div className='md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left gap-6 py-10 z-10'>
        
        <h1 className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight'>
          Book Appointment <br /> With Trusted Doctors
        </h1>
        
        <div className='flex flex-col md:flex-row items-center gap-4 text-white font-light text-sm'>
          <img className='w-28' src={assets.group_profiles} alt="Happy patients" />
          <p>
            Simply browse our extensive list of trusted doctors and<br className='hidden sm:block' /> schedule your appointment hassle-free.
          </p>
        </div>
        
        <ActionButton 
          href='#speciality'
          text='Book appointment'
          icon={assets.arrow_icon}
        />
        
      </div>

      {/* --------- Right Section: Image --------- */}
      <div className='md:w-1/2 md:relative'>
        <img 
          className='w-full h-auto object-cover md:absolute md:bottom-0 md:left-0' 
          src={assets.header_img} 
          alt="Doctor smiling" 
        />
      </div>

    </div>
  );
};

export default Header;