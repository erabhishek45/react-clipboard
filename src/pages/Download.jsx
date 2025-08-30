import React from 'react'
import { FaAndroid, FaApple, FaAppStoreIos, FaCheckCircle } from 'react-icons/fa'
import { FaWindows } from 'react-icons/fa6'

const Download = () => {
  return (
    <div className='bg-white py-40'>
        <div className='container mx-auto px-6'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark font-bold mb-4'>Download Clipboard</h1>
                <p className='text-xl text-light'>Get started with Clipboard on your favorite devices and platforms.</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:grid-cols-4'>
                <div className='p-10 bg-gray-50 text-center'>
                    <FaWindows className='mx-auto mb-6 text-5xl text-blue-500' />
                    <h3 className='text-xl text-dark font-bold mb-4'>Windows</h3>
                    <p className='text-light mb-6'>For Windows 10 and later</p>
                    <button className='w-full py-3 bg-primary text-white rounded cursor-pointer'>Download</button>
                </div>

                <div className='p-10 bg-gray-50 text-center'>
                    <FaApple className='mx-auto mb-6 text-5xl text-gray-600' />
                    <h3 className='text-xl text-dark font-bold mb-4'>Mac OS</h3>
                    <p className='text-light mb-6'>For Mac OS 10.2+</p>
                    <button className='w-full py-3 bg-primary text-white rounded cursor-pointer'>Download</button>
                </div>

                <div className='p-10 bg-gray-50 text-center'>
                    <FaAndroid className='mx-auto mb-6 text-5xl text-green-600' />
                    <h3 className='text-xl text-dark font-bold mb-4'>Android</h3>
                    <p className='text-light mb-6'>For Android 8.0 or up</p>
                    <button className='w-full py-3 bg-primary text-white rounded cursor-pointer'>Download</button>
                </div>
                <div className='p-10 bg-gray-50 text-center'>
                    <FaAppStoreIos className='mx-auto mb-6 text-5xl text-blue-500' />
                    <h3 className='text-xl text-dark font-bold mb-4'>iOS</h3>
                    <p className='text-light mb-6'>For iOS 13.0+</p>
                    <button className='w-full py-3 bg-primary text-white rounded cursor-pointer'>Download</button>
                </div>
            </div>

            <div className='bg-gray-50 px-6 py-8 mt-12'>
                <h3 className='text-2xl text-dark font-bold mb-8'>Systemt Requirement</h3>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    <div>
                        <h3 className='text-xl text-dark font-bold mb-4'>Minimum Requirement</h3>
                        <ul className='space-y-2'>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>Windows 10 / macOS 10.12 / Android 8.0 / iOS 13.0</span>
                            </li>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>2GB RAM</span>
                            </li>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>100MB free storage</span>
                            </li>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>Internet connection for sync</span>
                            </li>

                        </ul>
                    </div>
                    
                    <div>
                        <h3 className='text-xl text-dark font-bold mb-4'>Recommended Specifications</h3>
                        <ul className='space-y-2'>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>Windows 11 / macOS 12.0 / Android 10 / iOS 15.0</span>
                            </li>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>4GB RAM or more</span>
                            </li>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>500MB free storage</span>
                            </li>
                            <li className='flex items-center gap-2'>
                                <FaCheckCircle className='text-primary' />
                                <span className='text-light'>Broadband internet connection</span>
                            </li>

                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Download