"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between font-sans transition-all duration-300
      ${
        scrolled
          ? "bg-white shadow-md text-black"
          : "bg-white/10 backdrop-blur-md text-white"
      }`}
    >
      {/* Left Side */}
      <div className="flex items-center space-x-8">
        <a
          href="#"
          className="flex items-center space-x-2 font-bold text-2xl tracking-tight"
        >
          <span className="border-2 border-current p-1 rounded-md text-xl">
            🔲
          </span>
          <span>FRAMIOX</span>
        </a>

        <div className="hidden md:flex items-center space-x-6 font-medium">
          <Link className="hover:opacity-80 transition" href="/explore">
            Explore
          </Link>
          <Link className="hover:opacity-80 transition" href="/creaters">
            For Creater
          </Link>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-4">
        <div className="relative hidden lg:block w-80">
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-white text-gray-800 pl-4 pr-10 py-2.5 rounded-full focus:outline-none shadow-sm placeholder-gray-400"
          />
          <span className="absolute right-4 top-3.5 text-gray-400">🔍</span>
        </div>

        <button className="bg-[#111] hover:bg-gray-900 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition shadow-md">
          + Start a Campaign
        </button>

        <button className="bg-white p-2.5 rounded-full text-gray-900 hover:bg-gray-100 transition shadow-sm">
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
