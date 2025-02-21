import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-800 via-gray-900 to-black">
      <div className="max-w-[1140px] mx-auto px-4 text-center flex flex-col items-center justify-center flex-grow">
        <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-gray-50  via-gray-100 to-gray-200 text-transparent bg-clip-text drop-shadow-lg">
          Manage your tasks effortlessly, boost your productivity, and turn your goals into achievements.
        </h1>

        <p className="text-gray-300 mt-5 text-lg sm:text-xl font-light leading-relaxed max-w-2xl">
          Take control of your day with a seamless and elegant to-do experience.  
          Stay organized, achieve your goals, and unlock your full potential.
        </p>
      </div>
    </section>
  );
};

export default Hero;
