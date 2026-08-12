import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Harald from './components/Harald'
import Work from './components/Work';

const App = () => {
  return (
    <div
      className="flex flex-col items-center gap-4 w-full min-h-screen bg-black"
      style={{ background: "var(--hero-gradient)" }}
    >
      <div className="hero-bg fixed inset-0 -z-10"></div>

      <Navbar />
      <Hero />
      <Harald />
      <Work/>
    </div>
  );
};

export default App