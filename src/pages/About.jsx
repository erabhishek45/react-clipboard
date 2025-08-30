import React from 'react'
import { FaHeart, FaLightbulb, FaShieldAlt } from 'react-icons/fa'
import { FaShield } from 'react-icons/fa6'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='bg-white py-40'>
        <div className='container mx-auto px-6'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark font-bold mb-6'>About Clipboard</h1>
                <p className='text-light'>Our mission is to simplify how people work with their digital content.</p>
            </div>
            <div className='flex flex-col md:flex-row items-center mb-16'>
                <div className='w-full md:w-1/2 rounded-xl shadow-xl overflow-hidden'>
                    <img className='object-cover' src={assets.image3} alt="" />
                </div>
                <div className='w-full md:w-1/2 flex flex-col items-start justify-center p-16'>
                    <h1 className='text-3xl text-dark font-bold mb-6'>Our Story</h1>
                    <p className='text-light mb-6'>Clipboard was founded in 2018 by a team of productivity enthusiasts who were frustrated with the limitations of existing clipboard managers.</p>
                    <p className='text-light mb-6'>What started as a simple side project has grown into a platform used by millions of people around the world to save time and be more productive.</p>
                    <p className='text-light mb-6'>Today, we're a distributed team of 25 people working across 15 countries to build the best clipboard experience possible.</p>
                </div>
            </div>

            <h1 className='text-3xl md:text-4xl text-dark font-bold text-center mb-12'>Our Values</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='text-center space-y-4'>
                    <div className='w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto'>
                        <FaLightbulb className='text-3xl' />
                    </div>
                    <h3 className='text-xl text-dark font-bold'>Innovation</h3>
                    <p className='text-light'>We constantly explore new ways to solve old problems, always looking for better approaches.</p>
                </div>
                <div className='text-center space-y-4'>
                    <div className='w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto'>
                        <FaShieldAlt className='text-3xl' />
                    </div>
                    <h3 className='text-xl text-dark font-bold'>Privacy</h3>
                    <p className='text-light'>We believe your data belongs to you. We never sell data and implement privacy by design.</p>
                </div>
                <div className='text-center space-y-4'>
                    <div className='w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto'>
                        <FaHeart className='text-3xl' />
                    </div>
                    <h3 className='text-xl text-dark font-bold'>User Focus</h3>
                    <p className='text-light'>Everything we do is driven by what's best for our users. Their success is our success.</p>
                </div>
            </div>

            <div className='bg-gray-50 mt-20 text-center space-y-4 p-8'>
                <h3 className='text-2xl text-dark font-bold'>Join our Team</h3>
                <p className='max-w-2xl mx-auto text-light'>We're always looking for talented people who share our passion for productivity and great software.</p>
                <button className='px-4 py-3 bg-primary text-white rounded cursor-pointer'>View Open Position</button>
            </div>
        </div>
    </div>
  )
}

export default About