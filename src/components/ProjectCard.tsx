import Image from "next/image";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import * as TablerIcons from "@tabler/icons-react";
import Link from "next/link";

export type ProjectTag = {
  name: string;
  icon: string;
};

export type ProjectCardProps = {
  projectDemoImage?: string;
  projectTitle: string;
  projectDescription: string;
  highlights?: string[];
  projectTags: ProjectTag[];
  liveLink?: string;
  repoLink?: string;
};

const ProjectCard = ({
  projectDemoImage,
  projectTitle,
  projectDescription,
  highlights,
  projectTags,
  liveLink,
  repoLink,
}: ProjectCardProps) => {
  const getIcon = (iconName: string) => {
    const IconComponent = (
      TablerIcons as unknown as Record<
        string,
        React.ComponentType<{ size?: number }>
      >
    )[iconName];
    return IconComponent ? (
      <IconComponent size={4} />
    ) : (
      <TablerIcons.IconFileUnknown size={4} />
    );
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 lg:gap-8 items-center lg:items-start">
      <div className="w-full lg:w-1/2 flex flex-col order-2 lg:order-1">
        <div className="mb-4">
          <h3 className="text-2xl lg:text-3xl font-semibold mb-3 font-(family-name:--font-merriweather)">
            {projectTitle}
          </h3>
          <p className="font-(family-name:--font-ubuntu) text-sm dark:text-white/70 text-black/70 leading-relaxed">
            {projectDescription}
          </p>
          {highlights && highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5">
              {highlights.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm dark:text-white/60 text-black/60 font-(family-name:--font-ubuntu) leading-relaxed"
                >
                  <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {projectTags.map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="flex items-center text-xs font-(family-name:--font-ubuntu)"
            >
              {getIcon(tag.icon)}
              <span className="ml-1">{tag.name}</span>
            </Badge>
          ))}
        </div>

        <div className="flex gap-3">
          {liveLink && (
            <Button size={"sm"} asChild className="text-xs">
              <Link href={liveLink} target="_blank" rel="noopener noreferrer">
                Live Demo
                <TablerIcons.IconArrowBigDownLinesFilled className="rotate-270" />
              </Link>
            </Button>
          )}
          {repoLink && (
            <Button size={"sm"} variant="outline" asChild className="text-xs">
              <Link href={repoLink} target="_blank" rel="noopener noreferrer">
                <TablerIcons.IconBrandGithub className="mr-1" />
                View Code
              </Link>
            </Button>
          )}
        </div>
      </div>

      <div className="w-full lg:w-1/2 order-1 lg:order-2">
        <div className="w-full rounded-lg overflow-hidden border dark:border-white/10 border-black/10">
          {projectDemoImage && (
            <Image
              src={projectDemoImage}
              alt={projectTitle}
              width={800}
              height={600}
              className="w-full h-auto"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
