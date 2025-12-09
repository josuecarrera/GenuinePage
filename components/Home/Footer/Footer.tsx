import React from 'react'
import { LuNetwork } from 'react-icons/lu'

const Footer = () => {
  return (
    <div className='pt-16 pb-16 bg-gray-200 dark:bg-gray-900'>
      <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-10 items-start'>
        {/* 1st part */}
        <div className='xl:col-span-2'>
          {/*  Logo */}
          <div className='flex items-center space-x-2'>
            <div className='w-10 h-10 bg-cyan-800 dark:bg-white rounded-full flex items-center justify-center flex-col'>
              <LuNetwork className='w-5 h-5 text-white dark:text-black' />
            </div>
            <h1 className='text-xl hidden sm:block md:text-2xl text-cyan-800 dark:text-white font-bold'>
              DevHire
            </h1>
          </div>
          <p className='mt-4 text-sm text-gray-600 dark:text-gray-400'>
            Lorem ipsum
          </p>
          {/* call */}
          <div className='mt-5'>
            <h1 className='lg:text-xl text-base text-gray-700 dark:text-gray-300 font-medium'>
              Call Us
            </h1>
            <p className='mt-1 text-gray-600 dark:text-gray-300 lg:text-lg text-base font-bold'>
              1122233344555
            </p>
          </div>
          {/* address */}
          <p className='text-sm text-gray-600 dark:text-gray-400 mt-4'>
            Ale
          </p>
          <p className='text-sm text-gray-600 dark:text-gray-400 mt-2'>
            Ale 2
          </p>
          <p className='text-sm text-gray-600 dark:text-gray-400 mt-2'>
            ale@gmail.com
          </p>
        </div>
        {/* 2nd part */}
        <div className='space-y-6'>
          <h1 className='text-lg font-bold text-gray-800 dark:text-gray-200'>
            for Candites
          </h1>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>

        </div>
        {/* 3nd part */}
        <div className='space-y-6'>
          <h1 className='text-lg font-bold text-gray-800 dark:text-gray-200'>
            For employers
          </h1>
          <p className='footer__link'>
            Browse Candidates
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>

        </div>
        {/* 4nd part */}
        <div className='space-y-6'>
          <h1 className='text-lg font-bold text-gray-800 dark:text-gray-200'>
            About Us
          </h1>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>

        </div>
        {/* 5nd part */}
        <div className='space-y-6'>
          <h1 className='text-lg font-bold text-gray-800 dark:text-gray-200'>
            Helpfull Resources
          </h1>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>
          <p className='footer__link'>
            Browae jobs
          </p>

        </div>
      </div>
      <div className='pt-6 mt-10 border-t w-[90%] mx-auto border-gray-300 dark:border-gray-800'>
        <p className='text-gray-500'>
          All righ Reserved
        </p>
      </div>
    </div>
  )
}

export default Footer