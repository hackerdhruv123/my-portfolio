"use client";

import BannerSection from "./BannerSection";
import ProfileHeader from "./ProfileHeader";
import ContentSection from "./ContentSection";
import ContentParagraph from "./ContentParagraph";
import SectionBorder from "./SectionBorder";
import Reachout from "./Reachout";
import CallToAction from "./CallToAction";
import { Reveal } from "./Reveal";
import DiagonalPattern from "./DiagonalPattern";
import TechStackMarquee from "./TechStackMarquee";
import ProjectCard from "./ProjectCard";
import { projects } from "@/constants/projects";

export default function NewHeroSection() {
  const dob = new Date(2006, 7, 16);
  const now = new Date();
  const age =
    now.getFullYear() -
    dob.getFullYear() -
    (now < new Date(now.getFullYear(), dob.getMonth(), dob.getDate()) ? 1 : 0);

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      <div className="relative mx-auto max-w-4xl">
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />

        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <Reveal delay={0.1}>
            <BannerSection
              bannerImage="/banner.webp"
              quote="Code • Create • Innovate • Repeat"
            />
          </Reveal>

          <Reveal delay={0.2}>
            <ProfileHeader
              name="Dhruv Kumar"
              age={String(age)}
              title="Frontend Engineer"
              profileImage="/profile_image.jpeg"
              socialLinks={{
                github: "https://github.com/hackerdhruv123",
                linkedin: "https://www.linkedin.com/in/dhruv-kumar-a40067376/",
                resume:
                  "https://drive.google.com/file/d/1qoxjp2HXyuUJq4a1ROrpLPgcv8Al4NlG/view?usp=drive_link",
              }}
            />
          </Reveal>

          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              <Reveal delay={0.1}>
                <ContentSection
                  subtitle="Full stack developer"
                  title=""
                  className="mt-6"
                >
                  <div></div>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              <Reveal delay={0.1}>
                <ContentSection className="pb-6 sm:pb-8 pt-4 sm:pt-6 px-2 sm:px-0">
                  <ContentParagraph className="mb-2 text-base sm:text-lg font-(family-name:--font-ubuntu)">
                    <span className="font-medium dark:text-white text-black">
                      I&apos;m Dhruv Kumar
                    </span>{" "}
                    — a passionate frontend engineer with a strong foundation in
                    C, C++, HTML, CSS, JavaScript,react.js,node.js,express.js,git,github and Data Structures &
                    Algorithms. I love crafting clean, performant user interfaces
                    and solving complex problems with elegant code.
                  </ContentParagraph>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 pb-4 sm:pb-6">
                    <TechStackMarquee />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="font-(family-name:--font-instrument-serif) text-base sm:text-xl mb-3 opacity-50 mt-4 sm:mt-6 px-4">
                    What I Do
                  </h2>
                  <div className="px-4 space-y-3 sm:space-y-4 dark:text-white/70 text-black/70 pb-4 sm:pb-6 font-(family-name:--font-merriweather)">
                    <ContentParagraph className="text-sm sm:text-base">
                      <span className="font-medium dark:text-white text-black">
                        Crafting pixel-perfect UIs
                      </span>{" "}
                      using HTML, CSS, and JavaScript. I focus on building
                      interfaces that are not only beautiful but also fast,
                      accessible, and responsive across all devices.
                    </ContentParagraph>
                    <ContentParagraph className="text-sm sm:text-base">
                      <span className="font-medium dark:text-white text-black">
                        Grounded in fundamentals —
                      </span>{" "}
                      my strong background in C and C++ gives me a deep
                      understanding of how things work under the hood, making me
                      a better, more deliberate engineer.
                    </ContentParagraph>
                    <ContentParagraph className="text-sm sm:text-base">
                      I enjoy{" "}
                      <span className="font-semibold text-black dark:text-white">
                        solving DSA problems
                      </span>{" "}
                      and applying algorithmic thinking to build efficient,
                      scalable solutions that stand up under real-world conditions.
                    </ContentParagraph>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="px-4 sm:px-0">
                  <CallToAction />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="font-(family-name:--font-instrument-serif) text-base sm:text-xl mb-3 opacity-50 mt-4 sm:mt-6 px-4">
                    Projects
                  </h2>
                  <div className="px-4 space-y-10 sm:space-y-12 pb-4 sm:pb-6">
                    {projects.map((project, index) => (
                      <ProjectCard key={index} {...project} />
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-4 sm:mt-6">
                  <Reachout
                    title="Let's connect"
                    subtitle="Find me on these platforms"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
