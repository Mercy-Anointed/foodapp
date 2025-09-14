import React from 'react';

const NewsLetter = () => {
    return (
        <div className='flex flex-col items-center justify-center mt-24 space-y-2 pb-14 text-center'>

            <h1 className='font-semibold text-2xl md:text-4xl'>Never Miss a Deal!</h1>
            <p className='pb-8 md:text-lg text-gray-500/70'>Subscribe to get the latest offers, new arrivals, and exclusive discounts</p>
            <form className='flex items-center justify-between max-w-2xl w-full md:h-13 h-12'>
                <input className='border border-gray-300 rounded-md h-full border-r-0 outline-none 
                rounded-r-none w-full text-gray-500 px-3'  type="text" 
                placeholder='Enter your email id' required />
                <button className='text-white bg-primary h-full md:px-12 px-8 cursor-pointer
                rounded-md rounded-l-none hover:bg-primary-dull'>Subscribe</button>
            </form>
        </div>
    );
};

export default NewsLetter;