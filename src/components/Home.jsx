import React from "react";
import logo2 from "../assets/pngtree-portrait-of-business-man-crying-victory-motion-face-expression-ok-photo-image_4971690-removebg-preview.png";
const Home = () => {
  return (
    <div className="relative  bg-[#0d0d0d] overflow-hidden">
      <div className=" relative bottom-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:flex lg:items-center lg:justify-between">
        {/* Hero Text */}
        <div className="lg:w-1/2 flex flex-col gap-6">
          {/* Announcement Banner */}
          <div className="text-[#fff] px-4 py-2 rounded-full inline-block text-sm font-medium w-fit">
          
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#fff] leading-tight">
            Data to enrich your online business
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl">
            Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure qui
            lorem cupidatat commodo. Elit sunt amet fugiat veniam occaecat.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href="#"
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all font-medium text-center"
            >
              Get started
            </a>
            <a
              href="#"
              className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-100  hover:text-black font-medium transition-all text-center"
            >
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="  lg:mt-0 lg:w-1/2 flex justify-center ">
          <img
            src={logo2}
            alt="Hero Illustration"
            className="w-90 rotate-9   object-contain max-w-lg rounded-xl "
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
