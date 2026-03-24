"use client";
import DiagonalPattern from "@/components/DiagonalPattern";
import ProjectCard from "@/components/ProjectCard";
import CallToAction from "@/components/CallToAction";
import { projects } from "@/constants/projects";

const ProjectsPage = () => {
  return (
    <div
      className="min-h-screen transition-colors duration-300 relative pt-12 sm:pt-16"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      <div className="relative mx-auto max-w-4xl">
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />

        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl px-4 sm:px-0 min-h-screen">
          <div className="mb-8 sm:mb-12 px-8 pt-8">
            <h1 className="font-(family-name:--font-instrument-serif) text-3xl sm:text-4xl md:text-4xl font-semibold mb-3 dark:text-white text-black">
              Projects
            </h1>
            <p className="text-base font-(family-name:--font-ubuntu) dark:text-white/70 text-black/70">
              A showcase of my work and side projects
            </p>
          </div>

          <div className="space-y-8 sm:space-y-12 pb-12">
            {projects.map((project, index) => (
              <div
                key={index}
                className="w-full border-y border-dashed px-6 py-8"
              >
                <ProjectCard {...project} />
              </div>
            ))}

            <div className="px-6 sm:px-8">
              <CallToAction
                preText="Want to explore all my repositories?"
                linkText="Visit My GitHub"
                linkUrl="https://github.com/TheSoumenMondal"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
