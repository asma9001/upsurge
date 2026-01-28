import React from "react";

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-12">
            <div className="container mx-auto px-6 max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">


                <div className="space-y-4">
                    <span className="font-semibold text-lg text-white">
                        PrimeHaven
                    </span>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Lorem Ipsum is simply dummy text of the printing and typesetting
                        industry. Lorem Ipsum has been the industry's standard dummy text.
                    </p>
                </div>

                {/* Company Links */}
                <div>
                    <h3 className="text-white font-bold mb-4">Company</h3>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li className="hover:text-white cursor-pointer"><a href="/agents">Agents</a> </li>
                        <li className="hover:text-white cursor-pointer"><a href="/sell">Sell</a></li>
                        <li className="hover:text-white cursor-pointer"><a href="/blog">Blogs</a></li>
                        <li className="hover:text-white cursor-pointer"><a href="/about">About us</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="">
                    <h3 className="text-white font-bold mb-4">Subscribe to our newsletter</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        The latest news, articles, and resources, sent to your inbox weekly.
                    </p>
                    <div className="flex flex-col  gap-4">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-2 rounded-md bg-[#1E253B] text-gray-300 placeholder-gray-500 focus:outline-none"
                        />
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright */}
            <div className="mt-10 pb-4 border-t border-gray-700 pt-6 text-center text-white text-sm">
                Copyright 2026 © PrimeHaven. All Right Reserved.
            </div>
        </footer>
    );
};

export default Footer;
