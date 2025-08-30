import React, { useState } from 'react'
import { FaBars, FaClipboard } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
    const location = useLocation()
    const [showMenu, setShowMenu] = useState(false);

  return (
    <div className=' text-dark fixed top-0 z-50 backdrop-blur-2xl w-full'>
        <div className='container mx-auto px-6 py-6'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                    {/* <div className='w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center'>
                        <FaClipboard />
                    </div> */}
                    <img className='w-10 h-10' src="./logo.svg" alt="" />
                    <span className='text-3xl font-bold text-dark cursor-pointer'>Clipboard</span>
                </div>
                <div className='hidden md:flex items-center space-x-6 font-bold'>
                    <Link onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} to={'/'} className={`${location.pathname==='/' ? 'text-primary' : ''}`}>Home</Link>
                    <Link onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} to={'/feature'} className={`${location.pathname==='/feature' ? "text-primary": ""}`}>Feature</Link>
                    <Link onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} to={'/download'} className={location.pathname ==='/download' ? "text-primary" : ""}>Download</Link>
                    <Link onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} to={'/pricing'} className={location.pathname==='/pricing' ? "text-primary" : ""}>Pricing</Link>
                    <Link onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} to={'/about'} className={location.pathname === '/about' ? "text-primary" : ""}>About</Link>
                    <Link onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} to={'/contact'} className={location.pathname==='/contact' ? "text-primary" : ""}>Contact</Link>

                </div>

                <div className='md:hidden z-10'>
                    {showMenu ? 
                    <FaXmark className='text-2xl text-dark cursor-pointer' onClick={()=>setShowMenu(!showMenu)} /> : 
                    <FaBars className='text-2xl text-dark cursor-pointer' onClick={()=>setShowMenu(!showMenu)} />}
                </div>
            </div>
        </div>

        {showMenu && (
            <div className='flex flex-col items-center justify-center space-y-6 h-screen bg-light text-white w-64 fixed right-0 top-0'>
                <Link onClick={()=>{setShowMenu(!showMenu); window.scrollTo({top:0, behavior:'smooth'})}} to={'/'} className={`${location.pathname==='/' ? 'text-primary' : ''}`}>Home</Link>
                    <Link onClick={()=>{setShowMenu(!showMenu); window.scrollTo({top:0, behavior:'smooth'})}} to={'/feature'} className={`${location.pathname==='/feature' ? "text-primary": ""}`}>Feature</Link>
                    <Link onClick={()=>{setShowMenu(!showMenu); window.scrollTo({top:0, behavior:'smooth'})}} to={'/download'} className={location.pathname ==='/download' ? "text-primary" : ""}>Download</Link>
                    <Link onClick={()=>{setShowMenu(!showMenu); window.scrollTo({top:0, behavior:'smooth'})}} to={'/pricing'} className={location.pathname==='/pricing' ? "text-primary" : ""}>Pricing</Link>
                    <Link onClick={()=>{setShowMenu(!showMenu); window.scrollTo({top:0, behavior:'smooth'})}} to={'/about'} className={location.pathname === '/about' ? "text-primary" : ""}>About</Link>
                    <Link onClick={()=>{setShowMenu(!showMenu); window.scrollTo({top:0, behavior:'smooth'})}} to={'/contact'} className={location.pathname==='/contact' ? "text-primary" : ""}>Contact</Link>
            </div>
        )}
    </div>
  )
}

export default Navbar