import React from 'react'
import { assets } from '../assets/assets'

const Feature = () => {
  return (
    <div className='bg-gray-50 py-20'>
        <div className='container mx-auto px-6'>
            <div className='text-center mb-16'>
                <h3 className='text-3xl md:text-4xl text-dark mb-6 font-bold'>Keep track of your snippets</h3>
                <p className='text-lg text-light max-w-2xl mx-auto'>Clipboard instantly stores any item you copy in the cloud, meaning you can access your snippets immediately on all your devices.</p>
            </div>
            <div className='flex flex-col md:flex-row'>
                <div className='w-full md:w-1/2'>
                    <img className='rounded-lg shadow-lg' src={assets.image1} alt="" />
                </div>
                <div className='w-full md:w-1/2 md:pl-16'>
                    <div className='flex flex-col py-12'>
                        <div className='mb-12'>
                            <h1 className='text-xl text-dark font-bold mb-3'>Quick Search</h1>
                            <p className='text-light'>Easily search your snippets by content, category, web address, application, and more
                            </p>
                        </div>
                        <div className='mb-12'>
                            <h1 className='text-xl text-dark font-bold mb-3'>iCloud Sync</h1>
                            <p className='text-light'>Instantly saves and syncs snippets across all your devices.</p>
                        </div>
                        <div className='mb-12'>
                            <h1 className='text-xl text-dark font-bold mb-3'>Complete History</h1>
                            <p className='text-light'>Retrieve any snippets from the first moment you started using the app.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Feature