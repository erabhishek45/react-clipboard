import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'
import { FaCircleXmark } from 'react-icons/fa6'

const Price = () => {
  return (
    <div className='bg-white py-40'>
        <div className='container mx-auto px-6'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl md:text-5xl text-dark font-bold mb-4'>Simple, Transparent Pricing</h1>
                <p className='text-xl text-light max-w-2xl mx-auto'>Choose the plan that works best for you. All plans include our core features.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-16'>
                <div className='bg-gray-50 border border-gray-300 p-8 rounded-2xl'>
                    <h3 className='text-dark text-xl font-bold mb-4'>Free</h3>
                    <p className='text-light mb-6'>
                        <span className='text-4xl text-dark font-bold'>$0</span>
                        <span>/ forever</span>
                    </p>
                    <p className='text-light mb-8'>Perfect for individuals getting started with clipboard management</p>
                    <ul className='space-y-6 mb-6'>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Basic clipboard history</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Sync across 2 devices</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>30-day history</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCircleXmark className='text-light' />
                            <span className='text-light'>Advanced search</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCircleXmark className='text-light' />
                            <span className='text-light'>Priority support</span>
                        </li>
                    </ul>
                    <button className='w-full rounded bg-gray-300 py-3 text-dark'>Get Started</button>
                </div>

                <div className='relative bg-gray-50 border-2 border-primary p-8 rounded-2xl'>
                    <div className='absolute -top-4 left-30'>
                        <button className='px-6 py-1.5 bg-primary rounded-full text-sm text-white'>Most Popular</button>
                    </div>
                    <h3 className='text-dark text-xl font-bold mb-4'>Pro</h3>
                    <p className='text-light mb-6'>
                        <span className='text-4xl text-dark font-bold'>$4</span>
                        <span>/ month</span>
                    </p>
                    <p className='text-light mb-8'>Ideal for professionals who rely on clipboard productivity.</p>
                    <ul className='space-y-6 mb-6'>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Unlimited clipboard history</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Sync across 5 devices</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>1-year history</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Advanced search & filters</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Priority email support</span>
                        </li>
                    </ul>
                    <button className='w-full rounded bg-primary py-3 text-white'>Get Started</button>
                </div>

                <div className='bg-gray-50 border border-gray-300 p-8 rounded-2xl'>
                    <h3 className='text-dark text-xl font-bold mb-4'>Teams</h3>
                    <p className='text-light mb-6'>
                        <span className='text-4xl text-dark font-bold'>$10</span>
                        <span>/ user / month</span>
                    </p>
                    <p className='text-light mb-8'>For teams that need to share and collaborate on content.</p>
                    <ul className='space-y-6 mb-6'>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Everything in Pro</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Unlimited devices</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCheckCircle className='text-primary' />
                            <span className='text-light'>Unlimited history</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCircleXmark className='text-light' />
                            <span className='text-light'>Shared Clipboard</span>
                        </li>
                        <li className='flex items-center gap-2'>
                            <FaCircleXmark className='text-light' />
                            <span className='text-light'>24/7 priority support</span>
                        </li>
                    </ul>
                    <button className='w-full rounded bg-gray-300 py-3 text-dark'>Get Started</button>
                </div>
            </div>

            <div className='bg-gray-50 mt-12 p-8 text-center'>
                <h3 className='text-2xl text-dark font-bold mb-6'>Enterprise Solutions</h3>
                <p className='text-light max-w-2xl mx-auto mb-6'>Need custom deployment, security, or compliance features? Our enterprise plan has you covered.</p>
                <button className='px-6 py-3 bg-dark text-white rounded cursor-pointer'>Contact Sales</button>
            </div>
        </div>
    </div>
  )
}

export default Price