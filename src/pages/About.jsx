import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
        <div className='text-center text-2xl pt-10 text-gray-500'>
            <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
        </div>

        <div className='my-10 flex flex-col md:flex-row gap-12'>
            <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
            <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
                <p>
                    Welcome to Prescripto, your trusted partner for professional plumbing
                    services delivered conveniently and efficiently.
                    We understand how stressful plumbing issues can be—from leaking pipes
                    to emergency repairs—and our platform makes it easy to book reliable
                    plumbers in just a few clicks.
                </p>

                <p>
                    Prescripto is committed to excellence in home service management.
                    We continuously improve our platform to connect you with skilled
                    plumbing professionals who deliver quality workmanship and timely
                    service.
                    Whether it’s a small repair or a major installation, we’re here to
                    support you every step of the way.
                </p>

                <b className='text-gray-800'>Our Vision</b>
                <p>
                    Our vision at Prescripto is to simplify plumbing services for every
                    household and business.
                    We aim to bridge the gap between customers and trusted plumbers,
                    ensuring fast, transparent, and dependable service whenever you
                    need it.
                </p>
            </div>
        </div>

        <div className='text-xl my-4'>
            <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
        </div>

        <div className='flex flex-col md:flex-row mb-20'>
            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>EFFICIENCY:</b>
                <p>Quick and hassle-free booking for plumbing services that fit your schedule.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>CONVENIENCE:</b>
                <p>Easy access to verified and experienced plumbers in your local area.</p>
            </div>

            <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                <b>RELIABILITY:</b>
                <p>Trusted professionals, transparent pricing, and dependable service every time.</p>
            </div>
        </div>
    </div>
  )
}

export default About
