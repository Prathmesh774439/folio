import React from "react";
// import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Harald from "./components/Harald";
import Work from "./components/Work";

const App = () => {
  return (
    <div
      className="flex min-h-screen w-full flex-col items-center gap-4 bg-black"
      style={{ background: "var(--hero-gradient)" }}
    >
      <div className="hero-bg fixed inset-0 -z-10" />

      <Navbar />
      <Hero />
      <Harald />
      <Work />
    </div>
  );
};

export default App;
