"use client";

export default function Hero() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Video container with aspect ratio preservation */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
          poster="/nuts_image_poster.jpg"
        >
          <source src="/nuts_videos1.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlay - tighter control */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/70 z-10 pointer-events-none" />

        {/* Hero content with constrained size */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 text-center">
          <div className="max-w-3xl w-full space-y-4 sm:space-y-6 px-4">
            {/* Welcome tagline */}
            <div className="flex items-center justify-center space-x-2">
              <span className="block w-2 h-2 bg-amber-400 rounded-full"></span>
              <p className="uppercase text-xs sm:text-sm font-medium text-amber-400 tracking-wider">
                Welcome to MACADEMIA
              </p>
            </div>

            {/* Main headline */}
            <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-white">
              Rooted in Nature,
              <br />
              Crafted with Care
            </h1>

            {/* Subheading */}
            <div className="relative inline-block mt-2 sm:mt-0">
              <p className="text-white text-sm sm:text-base md:text-lg font-normal">
                Where Every Nut Tells a Story of Quality
              </p>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-amber-400 rounded-full" />
            </div>

            {/* CTA Button */}
            <div className="mt-6 sm:mt-8">
              <a
                href="/products"
                className="inline-flex items-center px-6 py-2.5 sm:px-7 sm:py-3 bg-amber-400 rounded-full font-semibold text-sm sm:text-base tracking-wide text-black hover:bg-white hover:text-amber-400 transition"
              >
                Discover Our Products
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-2 h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator - smaller and positioned better */}
        <div className="absolute bottom-6 sm:bottom-8 inset-x-0 flex justify-center z-20">
          <div className="w-6 h-10 sm:w-7 sm:h-11 border border-white/30 rounded-full flex justify-center items-start p-0.5">
            <div className="w-1.5 h-1.5 bg-white/80 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </div>
  );
}
