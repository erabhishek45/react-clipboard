import React from 'react'
import { FaClock, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaMapMarker, FaMapMarkerAlt, FaPhoneAlt, FaTwitter } from 'react-icons/fa'

const Contact = () => {
  return (
    <div className='bg-white py-40'>
        <div className='container mx-auto px-6'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark font-bold mb-6'>Get in Touch</h1>
                <p className='text-xl text-light'>Have questions or want to learn more? We'd love to hear from you.</p>
            </div>

            <div className='flex flex-col md:flex-row gap-6'>
                <div className='w-full md:w-1/2 bg-gray-50 rounded-xl shadow-xl overflow-hidden px-8 py-12'>
                    <div className='mb-6'>
                        <label className='block text-dark mb-2'>Full Name</label>
                        <input
                        className='w-full bg-white px-6 py-2 rounded border border-gray-300 outline-none placeholder:text-listh placeholder:text-sm'
                        placeholder='Enter your name' 
                        type="text" />
                    </div>
                    <div className='mb-6'>
                        <label className='block text-dark mb-2'>Email Address</label>
                        <input
                        className='w-full bg-white px-6 py-2 rounded border border-gray-300 outline-none placeholder:text-listh placeholder:text-sm'
                        placeholder='Enter your email address' 
                        type="email" />
                    </div>

                    <div className='mb-6'>
                        <label className='block text-dark mb-2'>Subjects</label>
                        <input
                        className='w-full bg-white px-6 py-2 rounded border border-gray-300 outline-none placeholder:text-listh placeholder:text-sm'
                        placeholder='Enter your subjects' 
                        type="text" />
                    </div>
                    <div className='mb-6'>
                        <label className='block text-dark mb-2'>Message</label>
                        <textarea
                        className='w-full h-40 bg-white px-6 py-2 rounded border border-gray-300 outline-none placeholder:text-listh placeholder:text-sm'
                        placeholder='Enter your message' 
                        type="textarea" />
                    </div>
                    <button className='w-full text-center py-3 bg-primary text-white cursor-pointer rounded'>Send Message</button>
                </div>

                <div className='w-full md:w-1/2 bg-gray-50 rounded-xl shadow-xl overflow-hidden px-8 py-12'>
                    <h3 className='text-2xl text-dark font-bold mb-8'>Contact Information</h3>
                    <div className='flex items-start mb-6'>
                        <div className='w-10 h-10 bg-primary/20 rounded flex items-center justify-center text-white'>
                            <FaMapMarkerAlt className='text-primary' />
                        </div>
                        <div className='ml-4'>
                            <h3 className='text-dark font-semibold mb-1'>Address</h3>
                            <p className='text-light'>123 Productivity Street, San Francisco, CA 94107</p>
                        </div>
                    </div>

                    <div className='flex items-start mb-6'>
                        <div className='w-10 h-10 bg-primary/20 rounded flex items-center justify-center text-white'>
                            <FaPhoneAlt className='text-primary' />
                        </div>
                        <div className='ml-4'>
                            <h3 className='text-dark font-semibold mb-1'>Phone</h3>
                            <p className='text-light'>+1 (555) 123-4567</p>
                        </div>
                    </div>

                    <div className='flex items-start mb-6'>
                        <div className='w-10 h-10 bg-primary/20 rounded flex items-center justify-center text-white'>
                            <FaEnvelope className='text-primary' />
                        </div>
                        <div className='ml-4'>
                            <h3 className='text-dark font-semibold mb-1'>Email</h3>
                            <p className='text-light'>hello@clipboard.com</p>
                        </div>
                    </div>

                    <div className='flex items-start mb-6'>
                        <div className='w-10 h-10 bg-primary/20 rounded flex items-center justify-center text-white'>
                            <FaClock className='text-primary' />
                        </div>
                        <div className='ml-4'>
                            <h3 className='text-dark font-semibold mb-1'>Support Hours</h3>
                            <p className='text-light'>Monday-Friday: 9am-6pm PST</p>
                            <p className='text-light'>Weekends: 10am-4pm PST</p>
                        </div>
                    </div>

                    <h3 className='mt-8 mb-6 text-dark font-bold'>Follow Us</h3>
                    <div className='flex items-center gap-4'>
                        <div className='w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer'>
                            <FaTwitter className='text-dark' />
                        </div>
                        <div className='w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer'>
                            <FaFacebook className='text-dark'/>
                        </div>
                        <div className='w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer'>
                            <FaLinkedin className='text-dark'/>
                        </div>
                        <div className='w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer'>
                            <FaInstagram className='text-dark'/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact