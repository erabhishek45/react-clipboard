import React from 'react'
import { FaClipboard } from 'react-icons/fa'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='py-40 w-full h-screen relative bg-cover bg-center bg-white ' style={{backgroundImage:`url(${assets.bgImage})`}}>
        <div className='container mx-auto px-6'>
            <div className='flex flex-col items-center justify-center text-center'>
                {/* <div className='mt-12 mb-12 w-30 h-30 bg-primary rounded-full flex items-center justify-center border-2 border-white'>
                    <FaClipboard className='text-white w-16 h-16' />
                </div> */}
                <img className='mb-8' src={assets.logoImg} alt="" />
                <h3 className='text-4xl sm:text-4xl md:text-5xl font-bold text-dark mb-6'>A history of everything you copy</h3>
                <p className='text-xl text-dark max-w-2xl mx-auto mb-6'>Clipboard allows you to track and organize everything you copy. Instantly access your clipboard on all your devices.</p>
                <div className='flex flex-col md:flex-row items-center gap-4'>
                    <button className='px-8 py-4 bg-primary rounded-full text-white cursor-pointer'>Download for iOS</button>
                    <button className='px-8 py-4 bg-secondary rounded-full text-white cursor-pointer'>Download for Mac</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero