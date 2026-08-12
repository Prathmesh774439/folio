import React from "react";
import gsap from "gsap";
import { ScrollTrigger, } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText);
const Harald = () => {

  

  useGSAP(() => {

     const split = SplitText.create(".about-text", {
    type: "chars",
  });

 gsap.from(".harald", {
  y: 80,
  opacity: 0,
  scale: 0.95,

  scrollTrigger: {
    trigger: ".harald",
    start: "top 80%",
    end: "+=600",
    scrub: true,
  },
});


 gsap.from(split.chars, {
    y: 100,
    opacity: 0,
    stagger: 0.03,

    scrollTrigger: {
      trigger: ".about-text",
      start: "top 80%",
      end: "+=500",
      scrub: true,
    },
  });

  });

  return (
    <section className="w-full min-h-screen  flex flex-col  items-center  px-10 py-32 text-white">

      <div className="mx-auto flex flex-col gap-12 max-w-6xl">

        <p className="mb-8 font-['DM_Sans'] text-sm uppercase tracking-[0.3em] text-[#009A67]">
          About me
        </p>

        <h2 className="harald max-w-5xl font-['Cormorant_Garamond'] text-5xl leading-tight md:text-7xl">
          I’m a developer who enjoys turning ideas into
          <span className="text-[#009A67]"> interactive experiences.</span>
        </h2>

        <div className="mt-16 max-w-3xl font-['DM_Sans'] text-lg leading-relaxed text-neutral-400">
          <p className="about-text">
            I’m Prathmesh, a developer who loves building things for the web.
            I enjoy exploring modern technologies, experimenting with
            interfaces, and turning simple ideas into experiences that feel
            alive.
          </p>

          <p className="about-text mt-6">
            I'm constantly learning, breaking things, rebuilding them, and
            figuring out better ways to create.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Harald;
