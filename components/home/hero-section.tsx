"use client";

import BadgeHighlight from "../ui/badge-highlight";

const HeroSection = () => {
  return (
    <div className="relative h-screen bg-black text-white overflow-hidden flex flex-col items-center">
      {/* Planet Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src="/home.svg"
          alt="planet background"
          className="absolute bottom-0 left-1/2 translate-y-15 -translate-x-1/2 w-full md:w-full opacity-80 pointer-events-none select-none"
        />
      </div>

      {/* Navbar */}
      <header className="flex items-center justify-between px-6 py-3 z-15 my-4 w-4/6 rounded-full border border-gray-700 fixed top-0 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-xs">
        <div className="flex items-center space-x-2">
          <img src="/logo.png"></img>
          <h1 className="font-semibold text-lg tracking-tight">Neonspark.</h1>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-xs text-gray-100">
          <a href="#" className="hover:text-white transition">
            HOME
          </a>
          <a href="#" className="hover:text-white transition">
            ABOUT
          </a>
          <a href="#" className="hover:text-white transition">
            SERVICE
          </a>
          <a href="#" className="hover:text-white transition">
            WORKS
          </a>
          <a href="#" className="hover:text-white transition">
            CONTACT
          </a>
        </nav>

        <button className="bg-white text-black font-medium px-5 py-3 rounded-full text-sm hover:bg-gray-100 transition">
          Get Started
        </button>
      </header>

      {/* Hero Content */}
      <div className="flex flex-col items-center justify-center text-center flex-1 z-10 px-6">
        <BadgeHighlight showDot>
          Build Your Online Identity Today
        </BadgeHighlight>

        <h1 className="text-5xl md:text-7xl font-[550] mb-4">
          Build Your Digital Future.
        </h1>

        <h2 className="text-3xl md:text-7xl italic text-gray-300 mb-6">
          We Build Your Website.
        </h2>

        <p className="max-w-xl text-sm md:text-base text-white mb-10">
          We don’t just build websites; we create powerful digital experiences
          that drive growth and connect with your audience.
        </p>

        <div className="flex space-x-4">
          <button className="bg-white text-black px-5 py-1 rounded-full font-medium text-sm hover:bg-gray-100 transition">
            Discover More
          </button>
          <button className="text-white border border-white/30 px-6 py-3 rounded-full font-medium text-sm hover:border-white transition">
            Our Services
          </button>
        </div>
      </div>

      {/* Logo Row */}
      <div className="flex justify-center items-center space-x-10 pb-12 opacity-70 z-10 relative">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center space-x-2 text-gray-500 text-sm"
          >
            <div className="w-4 h-4 bg-gray-500 rounded-full opacity-50" />
            <span>Logopipsum</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
