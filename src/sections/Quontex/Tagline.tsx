import React from "react";

const Tagline = () => {
  return (
    <div>
      <div className="w-full py-8 sm:py-10 bg-linear-to-r from-purple-500 via-pink-500 to-purple-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-widest font-bold text-green-950 mt-4 sm:mt-10 wrap-break-word">
            We build digital experiences
          </p>

          <h2 className="mt-3 text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-amber-400 leading-snug wrap-break-word">
            From ideas to impact — we design, build, and scale your digital
            presence
          </h2>

          <p className="mt-3 text-sm sm:text-base text-white max-w-2xl mx-auto wrap-break-word">
            Websites, applications, and social media solutions crafted to grow
            your brand.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Tagline;
