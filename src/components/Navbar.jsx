import React, { useState } from "react";
import logo from "../assets/image.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-[#0d0d0d] text-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* LOGO */}
        <a href="#" className="flex items-center gap-3 font-bold text-lg">
          VyomGarud
          <img src={logo} className="w-14 h-14" />
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 items-center">
          {/* PRODUCT DROPDOWN */}
          <div className="relative group">
            <button className="flex items-center gap-1">
              Products
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
              </svg>
            </button>

            {/* DROPDOWN CONTENT */}
            <div className="absolute left-0 top-full hidden group-hover:block bg-white text-black shadow-xl rounded-xl p-6 w-[450px] z-50">
              <div className="grid grid-cols-2 gap-6">
                {/* ITEM 1: UAV SYSTEMS */}
                <div className="flex flex-col gap-2">
                  <div className="bg-black text-white w-10 h-10 flex items-center justify-center rounded-lg">
                    🛩️
                  </div>
                  <a href="#" className="font-semibold hover:text-orange-500">
                    UAV Systems
                  </a>
                  <p className="text-sm text-gray-600">
                    High-endurance drones for defense and industrial missions.
                  </p>
                </div>

                {/* ITEM 2: GCS */}
                <div className="flex flex-col gap-2">
                  <div className="bg-black text-white w-10 h-10 flex items-center justify-center rounded-lg">
                    🎛️
                  </div>
                  <a href="#" className="font-semibold hover:text-orange-500">
                    Ground Control Station
                  </a>
                  <p className="text-sm text-gray-600">
                    Real-time telemetry and mission planning interface.
                  </p>
                </div>

                {/* ITEM 3: PAYLOAD MODULES */}
                <div className="flex flex-col gap-2">
                  <div className="bg-black text-white w-10 h-10 flex items-center justify-center rounded-lg">
                    📡
                  </div>
                  <a href="#" className="font-semibold hover:text-orange-500">
                    Payload Modules
                  </a>
                  <p className="text-sm text-gray-600">
                    Thermal cameras, LiDAR, and surveillance payloads.
                  </p>
                </div>

                {/* ITEM 4: AUTONOMOUS NAVIGATION */}
                <div className="flex flex-col gap-2">
                  <div className="bg-black text-white w-10 h-10 flex items-center justify-center rounded-lg">
                    🤖
                  </div>
                  <a href="#" className="font-semibold hover:text-orange-500">
                    Autonomous Navigation
                  </a>
                  <p className="text-sm text-gray-600">
                    AI-powered route optimization and obstacle avoidance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* OTHER MENU ITEMS */}
          <a href="#" className="hover:text-orange-500">
            Home
          </a>
          <a href="#about" className="hover:text-orange-500">
            About
          </a>
          <a href="#capabilities" className="hover:text-orange-500">
            Capabilities
          </a>
          <a href="#highlights" className="hover:text-orange-500">
            Highlights
          </a>
          <a
            href="#contact"
            className="bg-orange-600 px-4 py-2 rounded-lg hover:bg-orange-700"
          >
           Login
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden p-2 rounded hover:bg-white/10"
          onClick={() => setMobileOpen(true)}
        >
          <svg
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
            fill="none"
          >
            <path
              d="M4 6h16M4 12h16M4 18h16"
              strokeLinecap="round"
              strokeWidth="2"
            />
          </svg>
        </button>
      </nav>

      {/* MOBILE MENU DRAWER */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="absolute right-0 top-0 w-64 h-full bg-[#0d0d0d] text-white shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between mb-6">
              <span className="text-lg font-semibold">VyomGarud</span>

              <button onClick={() => setMobileOpen(false)}>
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6"
                  fill="none"
                >
                  <path
                    d="M6 18 18 6M6 6l12 12"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-4 text-gray-300">
              <a href="#">Products</a>
              <a href="#">Home</a>
              <a href="#about">About</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#highlights">Highlights</a>
              <a href="#contact">Contact</a>
              <button className="bg-orange-600 px-4 py-2 rounded-lg mt-4">
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
