import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Harald from './components/Harald'

const App = () => {
  return (
    <div className='flex flex-col gap-4 items-center w-full min-h-screen'
    style={{ background: "var(--hero-gradient)" }}>
      <div className="hero-bg fixed inset-0 -z-10"></div>
      <Navbar/>
      <Hero/>
      <Harald/>
    </div>
  )
}

export default App