import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FeaturePage from './pages/FeaturePage'
import Download from './pages/Download'
import Price from './pages/Price'
import About from './pages/About'
import Contact from './pages/Contact'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/feature' element={<FeaturePage />} />
        <Route path='/download' element={<Download />} />
        <Route path='/pricing' element={<Price />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App