import DiagonalPattern from "@/components/DiagonalPattern";
import BlogCard from "@/components/BlogCard";
import CallToAction from "@/components/CallToAction";
import { blogPosts } from "@/constants/blogs";

const BlogPage = () => {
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
            <h1 className="font-(family-name:--font-instrument-serif) text-3xl sm:text-4xl md:text-3xl font-semibold mb-3 dark:text-white text-black">
              Blog
            </h1>
            <p className="text-base font-(family-name:--font-ubuntu) dark:text-white/70 text-black/70">
              Thoughts, tutorials, and deep dives
            </p>
          </div>

          <div className="space-y-0 pb-12">
            {blogPosts.map((blog, index) => (
              <div
                key={index}
                className="w-full border-y border-dashed px-6 sm:px-8 py-6 sm:py-8"
              >
                <BlogCard
                  title={blog.title}
                  description={blog.description}
                  link={blog.link}
                />
              </div>
            ))}

            <div className="px-6 sm:px-8">
              <CallToAction
                preText="Want to read more of my writing?"
                linkText="Visit My Medium"
                linkUrl="https://medium.com/@thesoumen"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
