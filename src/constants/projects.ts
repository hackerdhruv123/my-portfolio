import { ProjectCardProps } from "@/components/ProjectCard";

export const projects: ProjectCardProps[] = [
  {
    projectDemoImage: "/projects/project_one.jpeg",
    projectTitle: "draftdb",
    projectDescription:
      "DraftDB is a modern, visual database schema designer that enables developers to create tables, define properties, and establish relationships through an intuitive interactive interface.",
    projectTags: [
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
      { name: "React Flow", icon: "IconWorkflow" },
      { name: "React", icon: "IconBrandReact" },
      { name: "Zustand", icon: "IconDatabase" },
    ],
    liveLink: "https://draftdb.vercel.app/",
    repoLink: "https://github.com/TheSoumenMondal/draftdb",
  },
  {
    projectDemoImage: "/projects/project_two.jpeg",
    projectTitle: "picode",
    projectDescription:
      "picode is a beautifully designed, modern code snippet generation tool that allows users to create unlimited code snippets in various programming languages for free.",
    projectTags: [
      { name: "React", icon: "IconBrandReact" },
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
    ],
    liveLink: "https://picode-sand.vercel.app",
    repoLink: "https://github.com/TheSoumenMondal/picode",
  },
  {
    projectDemoImage: "/projects/project_three.jpeg",
    projectTitle: "bgclick",
    projectDescription:
      "bgclick is a collection of beautiful, high quality modern css background patterns that are free to use in your projects. It provides a wide range of customizable background patterns that can be easily integrated into any web design.",
    projectTags: [
      { name: "React", icon: "IconBrandReact" },
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
    ],
    liveLink: "https://bgclick-xi.vercel.app/",
    repoLink: "https://github.com/TheSoumenMondal/bgclick",
  },
];
