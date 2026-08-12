import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useGSAP(() => {
    gsap.set([".logo", ".navlinks", ".git-nav"], { opacity: 0 });

    const tl = gsap.timeline();

    tl.to(".logo", {
      y: 0,
      x: 50,
      opacity: 1,
      duration: 1.5,
      ease: "power3.out",
    })
      .to(
        ".navlinks",
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" },
        "-=1",
      )
      .to(
        ".git-nav",
        { x: 0, opacity: 1, rotate: 360, duration: 1, ease: "power2.out" },
        "-=0.8",
      );
  });

  return (
    <div className="sticky mt-3 z-50 top-0 flex items-center justify-around rounded-4xl border border-b-black h-18 bg-amber-300 w-[70%] mx-auto">
      <h1 className='logo opacity-0 font-["Instrument_Serif",serif] text-3xl'>
        Prathmesh designs
      </h1>

      <div className="hidden items-center gap-10 md:flex">
        <a
          href="#work"
          className="navlinks opacity-0 font-['DM_Sans'] font-bold text-md transition duration-300 hover:text-[#e7492d]"
        >
          WORK
        </a>

        <a
          href="#lab"
          className="navlinks opacity-0 font-['DM_Sans'] font-bold text-md transition duration-300 hover:text-[#e7492d]"
        >
          ABOUT ME
        </a>

        <a
          href="#lab"
          className="navlinks opacity-0 font-['DM_Sans'] font-bold text-md transition duration-300 hover:text-[#e7492d]"
        >
          CONTACT
        </a>
      </div>

      <a
        href="https://github.com/Prathmesh774439"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="git-nav opacity-0 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition duration-300 hover:scale-110 hover:bg-[#e7492d] hover:text-white"
      >
        <i className="ri-github-fill text-2xl"></i>
      </a>
    </div>
  );
};

export default Navbar;
