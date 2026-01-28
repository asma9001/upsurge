import { GoArrowUpRight } from "react-icons/go";
import { blogs } from "../assets/assets";
import { Link } from "react-router-dom";

export default function RecentBlogPosts() {
  const recentBlogs = blogs.filter((blog) => blog.id >= 4);

  const featuredBlog = recentBlogs[0];
  const sideBlogs = recentBlogs.slice(1, 3);

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h2 className="text-xl font-bold text-[#0A0A0A] mb-8">
        Recent blog posts
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left – Featured Post */}
        {featuredBlog && (
          <Link
            to={`/blog/${featuredBlog.id}`}
            className="md:col-span-2 group"
          >
            <div>
              <div className="rounded-xl overflow-hidden mb-4">
                <img
                  src={featuredBlog.image}
                  alt={featuredBlog.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition"
                />
              </div>

              <p className="text-sm text-[#5856D6] font-arimo mb-2">
                {featuredBlog.author} · {featuredBlog.date}
              </p>

              <h3 className="font-bold text-[#0A0A0A] font-arimo mb-2 flex items-center gap-2">
                {featuredBlog.title}
                <GoArrowUpRight className="size-4" />
              </h3>

              <p className="text-[#4A5565] font-arimo mb-4">
                {featuredBlog.excerpt}
              </p>

              <div className="flex gap-2 flex-wrap">
                {featuredBlog.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs text-[#364153] bg-[#F3F4F6] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        )}

        {/* Right – Stacked Posts */}
        <div className="md:col-span-2 flex flex-col gap-8">
          {sideBlogs.map((blog) => (
            <Link
              key={blog.id}
              to={`/blog/${blog.id}`}
              className="group"
            >
              <div>
                <div className="rounded-xl overflow-hidden mb-4">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition"
                  />
                </div>

                <p className="text-sm text-[#5856D6] font-arimo mb-2">
                  {blog.author} · {blog.date}
                </p>

                <h3 className="font-bold text-[#0A0A0A] font-arimo mb-2 flex items-center gap-2">
                  {blog.title}
                  <GoArrowUpRight className="size-4" />
                </h3>

                <p className="text-[#4A5565] font-arimo mb-4">
                  {blog.excerpt}
                </p>

                <div className="flex gap-2 flex-wrap">
                  {blog.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs text-[#364153] bg-[#F3F4F6] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
