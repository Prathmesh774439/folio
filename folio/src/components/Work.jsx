import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "SlappyVerse",
    description:
      "A creative developer portfolio focused on interactive experiences, smooth animations, and expressive UI.",
    tech: ["React", "GSAP", "Tailwind"],
    image: p1,
  },
  {
    number: "02",
    title: "TrolleyNuke",
    description:
      "A hackathon project built around creating a simple and engaging digital experience.",
    tech: ["React", "Redux", "JavaScript"],
    image: p2,
  },
  {
    number: "03",
    title: "StackTrack Pro",
    description:
      "A modern web experience designed for a farm brand with a focus on clean visuals and responsive design.",
    tech: ["React", "CSS", "JavaScript"],
    image: p3,
  },
];

const Work = () => {
  useGSAP(() => {
    gsap.from(".project-card", {
      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ".work-section",
        start: "top 70%",
      },
    });
  });

  return (
    <section
      id="work"
      className="work-section w-full px-6 py-32 text-[#009A67] md:px-12"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-20 flex items-end justify-between">
          <div>
            <p className="mb-4 font-['DM_Sans'] text-sm uppercase tracking-[0.3em]">
              Selected work
            </p>

            <h2 className="font-['Cormorant_Garamond'] text-6xl md:text-8xl">
              Things I've built.
            </h2>
          </div>

          <span className="hidden font-['DM_Sans'] text-sm md:block">
            03 projects
          </span>
        </div>

        {/* Projects */}
        <div className="flex gap-8">
  {projects.map((project) => (
    <article
      key={project.number}
      className="project-card min-w-0 flex-1"
    >
      {/* Project Image */}
      <div className="aspect-video w-full object-cover overflow-hidden rounded-3xl bg-[#009A67]/10">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Project Information */}
      <div className="mt-6">

        <div className="flex gap-4">
          <span className="font-['DM_Sans'] text-sm opacity-60">
            {project.number}
          </span>

          <div>
            <h3 className="font-['Cormorant_Garamond'] text-4xl">
              {project.title}
            </h3>

            <p className="mt-3 font-['DM_Sans'] text-sm leading-relaxed opacity-70">
              {project.description}
            </p>
          </div>
        </div>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#009A67]/40 px-3 py-1.5 font-['DM_Sans'] text-xs"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </article>
  ))}
</div>

      </div>
    </section>
  );
};

export default Work;