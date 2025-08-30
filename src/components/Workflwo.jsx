import React from 'react'
import { FaAws, FaEye, FaFacebook, FaFont, FaGoogle, FaInstagram, FaList, FaMicrosoft, FaTwitter } from 'react-icons/fa'
import { logos, workflowData } from '../assets/assets'

const Workflwo = () => {
  return (
    <div className='py-20'>
        <div className='container mx-auto px-6'>
            <div className='text-center mb-16'>
                <h1 className='text-3xl md:text-4xl text-dark font-bold mb-3'>Supercharge your workflow</h1>
                <p className='text-lg text-light max-w-2xl mx-auto'>We've got the tools to boost your productivity.</p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12'>
                {
                    workflowData.map((data, index)=>(
                       <div className='text-center'>
                            <div className='mx-auto w-12 h-12 bg-primary/20 bg-opacity-10 rounded-lg flex items-center justify-center mb-6'>
                                <data.icon className='text-primary text-xl' />
                            </div>
                            <h3 className='text-xl text-dark font-bold mb-6'>{data.title}</h3>
                            <p className='text-lg text-light'>{data.content}</p>
                        </div> 
                    ))
                }
            </div>

            {/* Logos */}
            <div className='mt-24'>
                <div className='flex flex-wrap items-center justify-center gap-12'>
                    
                    {
                        logos.map((logo, index)=>(
                            <div key={index} className='w-32 opacity-60'>
                                <logo.icon className='text-5xl text-gray-600' />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Workflwo