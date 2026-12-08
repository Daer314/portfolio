import React from 'react';
import { Link } from 'react-scroll';
import { HiArrowNarrowRight } from 'react-icons/hi';

const Home = () => {
  return (
    <div name='home' className='w-full h-screen bg-[#f5f7fb] dark:bg-[#0a192f]'>
      {/* Container */}
      <div className='max-w-[1000px] mx-auto px-8 flex flex-col justify-center h-full'>
        <p className='text-pink-700 dark:text-pink-600'>Hi, my name is</p>
        <h1 className='text-4xl sm:text-7xl font-bold text-[#0a192f] dark:text-[#ccd6f6]'>
          Diego Estrada
        </h1>
        <h2 className='text-4xl sm:text-7xl font-bold text-[#4a5578] dark:text-[#8892b0]'>
          I'm a Full Stack Developer.
        </h2>
        <p className='text-[#4a5578] dark:text-[#8892b0] py-4 max-w-[700px]'>
          I’m a full-stack developer specializing in building exceptional digital experiences. Currently, I’m focused on
          building responsive front-end web applications.
        </p>
        <div>
          <button className='text-[#0a192f] border-[#0a192f] dark:text-white dark:border-gray-200 group border-2 px-6 py-3 my-2 flex items-center hover:bg-pink-600 hover:border-pink-600 hover:text-white dark:hover:border-pink-600'>
            <Link to="work" smooth={true} duration={500}>View Work</Link>
            <span className='group-hover:rotate-90 duration-300'>
              <HiArrowNarrowRight className='ml-3 ' />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
