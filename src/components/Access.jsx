import React from 'react'
import { assets } from '../assets/assets'

const Access = () => {
  return (
    <div className='bg-gray-50 py-20'>
        <div className='container mx-auto px-6'>
            <div className='text-center'>
                <h1 className='text-3xl md:text-4xl text-dark font-bold mb-3'>Access Clipboard anywhere</h1>
                <p className='text-light max-w-2xl mx-auto text-lg mb-16'>Whether you're on the go, or at your computer, you can access all your Clipboard snippets in a few simple clicks.</p>
                <img className='rounded-lg shadow-lg mx-auto w-full h-full object-cover' src={assets.image2} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Access