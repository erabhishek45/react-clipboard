import React from 'react'
import { FaClipboard } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='bg-dark text-white py-20'>
        <div className='container mx-auto px-6'>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-10 mb-12'>
                <div>
                    <div className='flex items-center gap-2 mb-6'>
                        <div className='w-10 h-10 bg-primary text-white rounded flex items-center justify-center'>
                            <FaClipboard className='text-xl' />
                        </div>
                        <span className=' text-xl font-bold'>Clipboard</span>
                    </div>
                    <p className=' text-gray-400'>Simplifying how you work with your digital content across all devices.</p>
                </div>
                <div>
                    <h4 className='text-lg font-semibold mb-6'>Product</h4>
                    <ul className='space-y-4 text-gray-400'>
                        <li> <a href="#" className='hover:text-white transition'>Features</a></li>
                        <li> <a href="#pricing" className='hover:text-white transition'>Pricing</a></li>
                        <li> <a href="#download" className='hover:text-white transition'>Download</a></li>
                        <li> <a href="#integration" className='hover:text-white transition'>Integrations</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className='text-lg font-semibold mb-6'>Company</h4>
                    <ul className='space-y-4 text-gray-400'>
                        <li>
                            <a href="#" className='hover:text-white transition'>About us</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-white transition'>Career</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-white transition'>Blog</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-white transition'>Press</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className='text-lg font-semibold mb-6'>Support</h4>
                    <ul className='space-y-4 text-gray-400'>
                        <li>
                            <a href="#" className='hover:text-white transition'>Help and Center</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-white transition'>Contact us</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-white transition'>Privacy and Policy</a>
                        </li>
                        <li>
                            <a href="#" className='hover:text-white transition'>Term and Serivices</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='border-t border-gray-700 text-center pt-8'>
                <p className='text-gray-400'>© 2023 Clipboard. All rights reserved.</p>
            </div>
        </div>        
    </div>
  )
}

export default Footer