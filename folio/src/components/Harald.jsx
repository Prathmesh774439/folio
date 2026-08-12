import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
const Harald = () => {
useGSAP(()=>{
    gsap.from('.harald', {
        x: 300,
        duration: 1.5,
        delay: 1,
        opacity:0
    })
})

  return <div className="text-white">
 <h1 className="harald text-4xl font-['Cormorant_Garamond']">
  I’m a freelance developer based in <span className="text-[#009A67]"> Norwich, UK.</span> I build interactive
  <br />
  experiences for creative teams. I have over six years of commercial
  experience
  <br />
  working with{" "}
  <span className="text-[#009A67]">LEGO, Microsoft, Porsche,</span> and more.
</h1>
  </div>;
};

export default Harald;
