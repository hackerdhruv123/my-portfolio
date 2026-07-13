import { ProjectCardProps } from "@/components/ProjectCard";

export const projects: ProjectCardProps[] = [
  {
    projectTitle: "Dashboard – Admin Dashboard",
    projectDescription:
      "A responsive admin dashboard with a modern UI and reusable React components, featuring interactive analytics cards, charts, tables, and layouts.",
    highlights: [
      "Built a responsive admin dashboard with a modern UI and reusable React components.",
      "Developed interactive analytics cards, charts, tables, and dashboard layouts.",
      "Implemented responsive design using Tailwind CSS for desktop and mobile devices.",
      "Focused on clean component architecture and optimized frontend performance.",
    ],
    projectTags: [
      { name: "React.js", icon: "IconBrandReact" },
      { name: "JavaScript", icon: "IconBrandJavascript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
      { name: "Vite", icon: "IconBolt" },
    ],
    liveLink: undefined,
    repoLink: "https://github.com/dhruv4680",
  },
  {
    projectTitle: "AnyForm – Full Stack Form Builder",
    projectDescription:
      "A production-ready full-stack form builder with secure authentication, relational data management, and a scalable monorepo architecture.",
    highlights: [
      "Developed a production-ready full-stack form builder with secure authentication.",
      "Integrated PostgreSQL using Drizzle ORM for relational data management.",
      "Implemented email authentication, session management, and protected routes using Better Auth.",
      "Built a scalable monorepo architecture using TurboRepo with separate web, API, and database packages.",
    ],
    projectTags: [
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "PostgreSQL", icon: "IconDatabase" },
      { name: "Drizzle ORM", icon: "IconDatabase" },
      { name: "Better Auth", icon: "IconShield" },
      { name: "Express.js", icon: "IconServer" },
      { name: "tRPC", icon: "IconBolt" },
      { name: "TurboRepo", icon: "IconPackage" },
    ],
    liveLink: undefined,
    repoLink: "https://github.com/dhruv4680",
  },
];
