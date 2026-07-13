"use client";

import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";

const techStack = [
  {
    name: "C",
    category: "language",
    icon: "",
    color: "bg-blue-600",
  },
  {
    name: "C++",
    category: "language",
    icon: "",
    color: "bg-blue-700",
  },
  {
    name: "HTML",
    category: "language",
    icon: "/tech-icons/html.png",
    color: "bg-orange-500",
  },
  {
    name: "CSS",
    category: "language",
    icon: "/tech-icons/css.png",
    color: "bg-blue-400",
  },
  {
    name: "JavaScript",
    category: "language",
    icon: "/tech-icons/javascript.svg",
    color: "bg-yellow-500",
  },
  {
    name: "DSA",
    category: "concept",
    icon: "",
    color: "bg-purple-600",
  },
  {
    name: "Git",
    category: "tool",
    icon: "/tech-icons/git.svg",
    color: "bg-orange-600",
  },
  {
    name: "GitHub",
    category: "tool",
    icon: "/tech-icons/github.svg",
    color: "bg-gray-800",
  },
  {
    name: "Node.js",
    category: "runtime",
    icon: "/tech-icons/nodejs.svg",
    color: "bg-green-600",
  },
  {
    name: "Express.js",
    category: "framework",
    icon: "/tech-icons/express.svg",
    color: "bg-gray-600",
  },
  {
    name: "React.js",
    category: "framework",
    icon: "/tech-icons/react.svg",
    color: "bg-cyan-500",
  },
];



interface TechIconProps {
  tech: (typeof techStack)[0];
  className?: string;
}

function TechIcon({ tech, className = "" }: TechIconProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-2 sm:p-3 transition-all duration-300 hover:scale-105 min-w-20 sm:min-w-[90px] group ${className}`}
    >
      <div className="relative w-8 h-8 sm:w-10 sm:h-10 mb-1.5 sm:mb-2 flex items-center justify-center">
        <div className="w-full h-full relative">
          {tech.icon ? (
            <Image
              src={tech.icon}
              alt={tech.name}
              width={40}
              height={40}
              className="w-full h-full object-contain transition-all hover:opacity-80 grayscale hover:grayscale-0"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `
                    <div class="w-full h-full ${
                      tech.color
                    } rounded-lg flex items-center justify-center text-white text-sm font-bold">
                      ${tech.name.charAt(0)}
                    </div>
                  `;
                }
              }}
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center text-black dark:text-white text-base font-(family-name:--font-instrument-serif) font-semibold"
            >
              {tech.name}
            </div>
          )}
        </div>
      </div>


      <span className="text-[10px] sm:text-xs text-center font-medium text-gray-700 dark:text-gray-300 leading-tight group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
        {tech.name}
      </span>
    </div>
  );
}

interface TechStackMarqueeProps {
  className?: string;
}

export default function TechStackMarquee({
  className = "",
}: TechStackMarqueeProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="mb-4">
        <h2 className="font-(family-name:--font-instrument-serif) text-base sm:text-xl mb-3 opacity-50 mt-4 sm:mt-6 -tracking-[0.01em]">
          Stack I use
        </h2>
        <p className="text-sm sm:text-base dark:text-white/70 text-black/70 leading-relaxed font-(family-name:--font-merriweather)">
          Technologies I work with to build products that solve real problems
        </p>
      </div>

      <div className="relative">
        <Marquee pauseOnHover className="[--duration:40s] [--gap:1rem]">
          {techStack.map((tech, index) => (
            <TechIcon key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </Marquee>
        <div className="absolute left-0 top-0 w-20 h-full bg-linear-to-r from-white dark:from-stone-950 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 top-0 w-20 h-full bg-linear-to-l from-white dark:from-stone-950 to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
}
