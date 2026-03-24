import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";

const BlogCard = ({
  title,
  description,
  link,
}: {
  title: string;
  description: string;
  link: string;
}) => {
  return (
    <div className="w-full flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 group">
      <div className="flex-1">
        <h3 className="font-(family-name:--font-instrument-serif) text-base sm:text-lg font-semibold mb-2 dark:text-white text-black group-hover:opacity-80 transition-opacity duration-200">
          {title}
        </h3>
        <p className="font-(family-name:--font-ubuntu) text-sm dark:text-white/60 text-black/60 leading-relaxed">
          {description}
        </p>
      </div>
      <Link
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 flex items-center gap-1 text-sm font-medium dark:text-white/70 text-black/70 hover:dark:text-white hover:text-black transition-colors duration-200 mt-1 sm:mt-0"
      >
        Read
        <IconArrowUpRight
          size={16}
          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
        />
      </Link>
    </div>
  );
};

export default BlogCard;
