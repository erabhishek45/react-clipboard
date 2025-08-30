import React from 'react'
import { FaBolt, FaCheck, FaSearch, FaShieldAlt, FaSyncAlt } from 'react-icons/fa'
import { featureData } from '../assets/assets'

const FeaturePage = () => {
    return (
        <div className='min-h-screen bg-white py-40'>
            <div className='container mx-auto px-6'>
                <div className='text-center mb-12'>
                    <h1 className='text-3xl md:text-5xl text-dark font-bold mb-4'>Powerful Features</h1>
                    <p className='text-xl text-light max-w-2xl mx-auto'>Discover all the ways Clipboard can enhance your productivity and workflow.</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                    {/* first grid */}
                    {
                        featureData.map((feature, index) => (
                            <div key={index} className='bg-gray-50 rounded-xl shadow p-8'>
                                <div className='flex flex-col items-start'>
                                    <div className='w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-6'>
                                        <feature.icon className='text-white text-2xl' />
                                    </div>
                                    <h3 className='text-2xl text-dark font-bold mb-6'>{feature.title}</h3>
                                    <p className='text-light mb-6'>{feature.content}</p>
                                    {feature.features.map((item, index) => (
                                        <div className='flex items-center gap-3 mb-4'>
                                            <item.icon className='text-primary' />
                                            <p className=' text-light'>{item.data}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    }
                  
                </div>
            </div>

            {/* next section */}
            <div className='mt-16 bg-gray-50 py-12'>
                <div className='container mx-auto px-6'>
                    <div className='text-center'>
                        <h1 className='text-3xl md:text-4xl text-dark font-bold mb-3'>How it Works</h1>
                        <p className='text-light max-w-2xl mx-auto'>See how Clipboard simplifies your workflow in three easy steps.</p>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-12 mt-16'>
                        <div className='flex flex-col items-center jsutify-center'>
                            <div className='w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center mb-6'>
                                1
                            </div>
                            <h3 className='text-xl text-dark font-bold mb-6 text-center'>Copy Anything</h3>
                            <p className='text-center text-light'>Copy text, images, links, or files as you normally would. Clipboard automatically saves them.</p>

                        </div>

                        <div className='flex flex-col items-center jsutify-center'>
                            <div className='w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center mb-6'>
                                2
                            </div>
                            <h3 className='text-xl text-dark font-bold mb-6 text-center'>Organize & Search</h3>
                            <p className='text-center text-light'>Find what you need with powerful search and organizational tools.</p>

                        </div>

                        <div className='flex flex-col items-center jsutify-center'>
                            <div className='w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center mb-6'>
                                3
                            </div>
                            <h3 className='text-xl text-dark font-bold mb-6 text-center'>Access Anywhere</h3>
                            <p className='text-center text-light'>Your clips are available on all your devices, whenever you need them.</p>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FeaturePage