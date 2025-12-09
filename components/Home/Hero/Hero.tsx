"use client";
import React from 'react'
import JobSearchBar from './JobSearchBar'
import Image from 'next/image'
import ImagenUno from "../../../public/images/LogoPro1.png"

const Hero = () => {
    return (
        <div className='relative w-full h-screen flex justify-center flex-col'>
            <div className='w-[90%] md:w-[80%] mx-auto items-center grid grid-cols-1 xl:grid-cols-2 gap-10'>
                {/* Text Content */}
                <div>
                    {/* Heading */}
                    <h1 className='text-3x1 sm:text-6x1 font-bold'>Join us Explore</h1>
                    <p className='mt-4 text-sm sm:test-lg font-bold'>Find Jobs</p>
                    {/* JobSearchBar */}
                    <JobSearchBar />
                    {/* Popular search */}
                    <div className='text-base font-semibold text-gray-700 dark:text-gray-300 mt-6 flex items-center space-x-6'>
                        <span>Popular Search: </span>
                        <span className='text-sm text-gray-700 dark:text-gray-300 font-light'>
                            Designer, Developer, Web, Ios, Android
                        </span>
                    </div>
                </div>
                {/* Image content */}
                <div className='mx-auto hidden xl:block'>
                    <Image src={ImagenUno} alt='hero' width={600} height={600} />
                </div>
            </div>
        </div>
    )
}

export default Hero