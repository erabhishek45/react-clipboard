import React from 'react'

const CallToAction = () => {
  return (
    <div className='py-20'>
        <div className='container mx-auto px-6'>
            <div className='text-center'>
                <h1 className='text-3xl md:text-4xl text-dark font-bold mb-6'>Clipboard for iOS and Mac OS</h1>
                <p className='text-lg text-light max-w-xl mx-auto mb-6'>Available for free on the App Store. Download for Mac or iOS, sync with iCloud and you're ready to start adding to your clipboard.</p>
                <div className='flex flex-col md:flex-row items-center gap-6 justify-center'>
                    <button className='px-8 py-4 bg-primary text-white rounded-full cursor-pointer'>Download for iOS</button>
                    <button className='px-8 py-4 bg-secondary text-white rounded-full cursor-pointer'>Download for Mac</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CallToAction