import { GoArrowUpRight } from "react-icons/go";
import { blogs } from "../assets/assets";
import { Link } from "react-router-dom";

export default function AllBlogPosts() {
    const recentBlogs = blogs.filter((blog) => blog.id >= 7);

    return (
        <section className="max-w-6xl mx-auto my-27 px-6  bg-[#F3F4F6]">
            <h2 className="text-xl font-bold font-arimo text-[#0A0A0A] mb-10">
                All blog posts
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {recentBlogs.map((blog) => (
                    <Link to={`/blog/${blog.id}`} className="block hover:shadow-lg transition-shadow rounded-xl p-2">
                        <article className="flex flex-col cursor-pointer">
                           
                            <div className="rounded-xl overflow-hidden mb-4">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-56 object-cover"
                                />
                            </div>

                            
                            <p className="text-sm text-[#5856D6] font-arima mb-2">
                                {blog.author} · {blog.date}
                            </p>

                        
                            <h3 className="group text-lg font-bold text-[#0A0A0A] leading-[28px] font-arima mb-2 flex items-center gap-2">
                                <span className="flex-1 ">
                                    {blog.title}
                                </span>

                                <span className="shrink-0 mb-6 size-4 text-[#0A0A0A] font-bold">
                                    <GoArrowUpRight />
                                </span>
                            </h3>

                         
                            <p className="text-[#4A5565] font-arima text-sm mb-4 line-clamp-3">
                                {blog.excerpt}
                            </p>

                           
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {blog.tags?.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 text-xs text-[#364153] font-arimo bg-[#F3F4F6] rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </article>
                    </Link>

                ))}
            </div>
        </section>
    );
}
