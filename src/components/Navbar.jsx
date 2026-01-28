import React, { useState } from "react";
import Button from "./Button";
import { assets } from "../assets/assets";
import { FiMenu, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation(); // get current route

    const navItems = [
        { name: "Search", path: "/" },
        { name: "Sell", path: "/sell" },
        { name: "Agents", path: "/agents" },
        { name: "Blogs", path: "/blog" },
        { name: "About Us", path: "/about" },
    ];

    return (
        <header className="relative w-full z-50">

            {/* TOP BAR */}
            <div className="bg-black text-white text-sm">
                <div className="container mx-auto flex flex-wrap items-center justify-between px-6 py-3 md:px-27">

                    {/* Left – icons only on mobile, text+icons on desktop */}
                    <div className="flex items-center gap-6">

                        {/* Email */}
                        <a
                            href="mailto:queen@gmail.com"
                            className="flex items-center gap-2 hover:underline"
                        >
                            <img
                                src={assets.email_icon}
                                className="md:w-4 md:h-4 w-6 h-6 filter brightness-0 invert"
                                alt="Email"
                            />
                            <span className="hidden md:inline">queen@gmail.com</span>
                        </a>

                        {/* Phone */}
                        <a
                            href="tel:1234567890"
                            className="flex items-center gap-2 hover:underline"
                        >
                            <img
                                src={assets.phone_icon}
                                className="md:w-4 md:h-4 w-6 h-6 filter brightness-0 invert"
                                alt="Phone"
                            />
                            <span className="hidden md:inline">(123) 456-7890</span>
                        </a>

                        {/* Location */}
                        <a
                            href="https://www.google.com/maps/place/New+York,+USA"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 hover:underline"
                        >
                            <img
                                src={assets.location_icon}
                                className="md:w-4 md:h-4 w-6 h-6 filter brightness-0 invert"
                                alt="Location"
                            />
                            <span className="hidden md:inline">New York, USA</span>
                        </a>
                    </div>

                    {/* Right – Language & Sign in */}
                    <div className="flex items-center gap-6 ml-auto">

                        {/* Language */}
                        <a
                            href="#language"
                            className="flex items-center gap-1 cursor-pointer hover:opacity-100"
                        >
                            <span className="flex items-center gap-2">
                                <img src={assets.flag_icon} alt="Language" className="w-4 h-4" /> ENG
                            </span>

                            {/* Dropdown arrow */}
                            <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </a>

                        {/* Sign in – hidden on mobile */}
                        <a href="/login" className="cursor-pointer font-medium hidden md:inline hover:underline">
                            SIGN IN
                        </a>
                    </div>

                </div>
            </div>

            {/* MAIN NAVBAR */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto flex items-center px-6 py-3 md:px-20 lg:px-40">

                    {/* Logo */}
                    <span className="font-semibold text-lg text-black">
                        PrimeHaven
                    </span>

                    {/* Desktop Menu */}
                    <ul className="ml-auto hidden md:flex items-center gap-8 text-sm font-medium">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`hover:text-purple-600 ${location.pathname === item.path ? "text-purple-600" : "text-[#030E0F]"
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="ml-6 hidden md:block">
                        <Button text="Login" className="px-5 py-2" />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="ml-auto md:hidden text-2xl"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <FiX /> : <FiMenu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50
              transform transition-transform duration-300 ease-in-out
              ${open ? "translate-x-0" : "translate-x-full"}`}
                >
                    <div className="flex justify-end px-6 py-4">
                        <button onClick={() => setOpen(false)} className="text-2xl">
                            <FiX />
                        </button>
                    </div>

                    <ul className="flex flex-col gap-6 px-6 mt-4 text-sm font-medium">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    className={`block w-full ${location.pathname === item.path ? "text-purple-600" : "text-[#030E0F]"
                                        }`}
                                    onClick={() => setOpen(false)} // close on click
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                        <Button text="Login" className="mt-6 px-6 py-3 w-full" />
                    </ul>
                </div>



            </div>
        </header>
    );
};

export default Navbar;
