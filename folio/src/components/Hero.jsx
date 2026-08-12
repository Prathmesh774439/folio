import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// import Typewriter from "typewriter-effect/dist/core";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useGSAP(() => {
    // Typewriter
    const typewriter = new Typewriter("#title", {
      strings: [
        "FULLSTACK DEVELOPER",
        "DEVOPS ENGINEER",
        "UI/UX DESIGNER",
        "CREATIVE DEVELOPER",
      ],
      autoStart: true,
      loop: true,
      delay: 100,
    });

    // Build text animation
    gsap.to(".build", {
      x: 0,
      opacity: 1,
      duration: 0.7,
      stagger: {
        each: 0.8,
        from: "random",
      },
      ease: "power3.out",
    });

    return () => {
      typewriter.stop();
    };
  });

  return (
    <div className="flex items-center w-full justify-center min-h-screen text-center px-4">
      
      <div className="hero-builds">
        <h1 className="build select-none opacity-0">build.</h1>

        <h1 className="build select-none opacity-0">
          break.
        </h1>

        <h1 className="build select-none opacity-0">
          learn.
        </h1>

        <h1 className="build select-none opacity-0">
          rebuild.
        </h1>
      </div>

      <div className="sec-subsec">
        <h2>
          I am <br />
          <span id="name">Prathmesh Kolam</span>
        </h2>

        <h1 id="title"></h1>
      </div>

      
    </div>
  );
};

export default Hero;