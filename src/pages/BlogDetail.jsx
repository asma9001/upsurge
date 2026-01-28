import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { agents, assets, blogs } from "../assets/assets";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { IoIosArrowRoundBack } from "react-icons/io";

export default function BlogDetail() {
    const navigate = useNavigate();
    const { id } = useParams();
    const blog = blogs.find((b) => b.id === Number(id));
    const relatedBlog = blogs.filter((b) => b.id >= 13);
    if (!blog) return <p className="text-center mt-20 text-gray-500">Blog post not found.</p>;

    const agent = agents[0];

    return (
        <div>
            <Navbar />

            {/* Back Button */}
            <div className="border-b border-gray-200 py-4">
                <div
                    onClick={() => navigate("/blog")}
                    className="max-w-6xl mx-auto flex items-center gap-2 px-4 sm:px-6 cursor-pointer"
                >
                    <IoIosArrowRoundBack className="text-2xl text-gray-700" />
                    <span className="text-sm font-medium text-[#4B5563]">Back to Blog</span>
                </div>
            </div>

            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
                {/* Category */}
                <span className="inline-block mb-4 px-3 py-1 text-xs sm:text-sm font-semibold text-[#2563EB] bg-[#EFF6FF] rounded-full">
                    {blog.category}
                </span>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] leading-tight mb-6 sm:mb-8">
                    {blog.title}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm text-[#4B5563] font-medium mb-8">
                    <span className="flex items-center gap-1 sm:gap-2">
                        <img src={assets.account} alt="author" className="w-4 h-4" />
                        {blog.author}
                    </span>
                    <span className="flex items-center gap-1 sm:gap-2">
                        <img src={assets.calendar} alt="date" className="w-4 h-4" />
                        {blog.date}
                    </span>
                    <span className="flex items-center gap-1 sm:gap-2">
                        <img src={assets.clock} alt="read time" className="w-4 h-4" />
                        {blog.readTime}
                    </span>
                </div>

                {/* Share Icons */}
                <div className="flex items-center gap-2 sm:gap-3 mb-10">
                    <img src={assets.share} className="w-4 h-4" alt="share" />
                    <span className="text-xs text-[#4B5563] font-medium">Share:</span>
                    <a className="p-2 rounded-full bg-gray-100">
                        <img src={assets.facebook_icon} alt="Facebook" className="w-4 h-4" />
                    </a>
                    <a className="p-2 rounded-full bg-gray-100">
                        <img src={assets.linkedin_icon} alt="LinkedIn" className="w-4 h-4" />
                    </a>
                    <a className="p-2 rounded-full bg-gray-100">
                        <img src={assets.instagram_icon} alt="Instagram" className="w-4 h-4" />
                    </a>
                </div>

                {/* Featured Image */}
                <div className="rounded-2xl overflow-hidden mb-10 sm:mb-12">
                    <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-60 sm:h-80 md:h-96 lg:h-[460px] object-cover rounded-lg"
                    />
                </div>

                {/* Blog Content */}
                <div className="space-y-6 sm:space-y-8  text-sm sm:text-base leading-relaxed">
                    <p>
                        When it comes to selling a home, certain features can make a property
                        stand out and significantly influence a buyer’s decision. Understanding
                        what buyers are looking for can help you highlight your home’s best
                        assets and potentially increase its market value.
                    </p>

                    <div>
                        <h3 className="font-semibold ">
                            1. Updated Kitchen
                        </h3>
                        <p className="mt-1">
                            The kitchen is often considered the heart of the home, and an updated
                            kitchen can be a major selling point. Modern appliances, quality
                            countertops, and ample storage space are highly desirable features
                            that buyers actively seek.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold ">
                            2. Open Floor Plan
                        </h3>
                        <p className="mt-1">
                            Today’s buyers prefer open, flowing spaces that facilitate family
                            interaction and entertaining. An open floor plan that connects the
                            kitchen, dining, and living areas creates a sense of spaciousness and
                            modern living.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold ">
                            3. Energy Efficiency
                        </h3>
                        <p className="mt-1">
                            With rising energy costs and environmental awareness, energy-efficient
                            features are increasingly important. Double-pane windows, efficient
                            HVAC systems, and proper insulation can be strong selling points.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold ">
                            4. Outdoor Living Space
                        </h3>
                        <p className="mt-1">
                            A well-maintained yard, patio, or deck extends the living space and
                            provides opportunities for outdoor entertainment and relaxation.
                            This feature has become especially valuable in recent years.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold ">
                            5. Master Suite
                        </h3>
                        <p className="mt-1">
                            A spacious master bedroom with an ensuite bathroom and walk-in closet
                            is a highly sought-after feature. Buyers appreciate the privacy and
                            convenience of a well-designed master suite.
                        </p>
                    </div>

                    <p>
                        <strong>Conclusion:</strong> While every buyer has unique preferences,
                        these features consistently rank high on wish lists. If your home has
                        these attributes, make sure to highlight them in your listing and
                        during showings. If not, consider strategic updates that could increase
                        your home’s appeal and value.
                    </p>
                </div>

                {/* Author Box */}
                <div className="mt-12 bg-gray-50 rounded-xl p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
                    <img src={agent.image} alt={agent.name} className="w-16 h-16 rounded-full object-cover" />
                    <div>
                        <h4 className="font-bold text-gray-900">{agent.name}</h4>
                        <p className="text-gray-600 mt-1 text-sm sm:text-base">{agent.bio || "Helen Edwards-Jackson is a seasoned real estate professional with over 15 years of experience helping clients navigate the Charlotte market. Specializing in residential properties and investment opportunities."}</p>
                        <Link to={`/agents/${agent.id}`} className="mt-2 text-[#2563EB] font-medium hover:underline inline-block text-sm sm:text-base">
                            View Profile →
                        </Link>
                    </div>
                </div>

                {/* Related Blog */}
                <section className="mt-16">
                    <h2 className="text-2xl sm:text-3xl  lg:text-4xl font-bold mb-6 text-[#171B2A] font-plus-jakarta uppercase">
                        Related Blogs
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {relatedBlog.map((blog) => (
                            <Link
                                to={`/blog/${blog.id}`}
                                key={blog.id}
                                className="block rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                            >
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover transition-transform duration-300 hover:scale-105"
                                />
                                <div className="p-3 sm:p-4">
                                    <p className="text-xs sm:text-sm text-[#171B2A] font-plus-jakarta">By admin • {blog.readTime}</p>
                                    <h3 className="mt-1 sm:mt-2 text-base text-[#171B2A] font-plus-jakarta sm:text-lg font-bold uppercase leading-snug">{blog.title}</h3>
                                    <button className="mt-2 text-[#5856D6] font-plus-jakarta font-semibold  text-xs sm:text-sm flex items-center gap-1">Read More →</button>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </section>

            <Footer />
        </div>
    );
}
