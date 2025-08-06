"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Swiper
        pagination={{
          dynamicBullets: true,
          clickable: true,
        }}
        navigation={!isMobile}
        loop={true}
        modules={[Pagination, Navigation]}
        className="absolute inset-0 w-full h-full z-0 [&_.swiper-pagination]:!bottom-8"
        touchRatio={1.5}
        slidesPerView={1}
        speed={800}
      >
        <SwiperSlide>
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-bottom"
            poster="/nuts_image_poster.jpg"
          >
            <source src="/nuts_videos1.mp4" type="video/mp4" />
          </video>

          {/* Enhanced Gradient Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* Premium Text Container */}
          <div className="relative z-20 flex flex-col items-center justify-center h-full px-4 text-center">
            <div className="max-w-3xl space-y-6 px-4">
              {/* Main Heading */}
              <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight drop-shadow-2xl">
                <span className="block font-light opacity-90 tracking-wider text-lg sm:text-xl md:text-2xl mb-2">
                  Welcome to MACADEMIA
                </span>
                <span className="block font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.15] mt-2">
                  Rooted in Nature, Crafted with Care
                </span>
              </h1>

              {/* Subheading */}
              <div className="relative inline-block">
                <p className="text-gray-100 text-base sm:text-lg md:text-xl font-normal leading-relaxed tracking-wider max-w-2xl mx-auto drop-shadow-md">
                  <span className="opacity-95">
                    Where Every Nut Tells a Story of Quality
                  </span>
                </p>
                <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-amber-400/80 rounded-full"></div>
              </div>

              {/* CTA Button */}
              <div className="mt-10">
                <button className="px-10 py-3 bg-transparent border-2 border-white text-white rounded-full font-medium tracking-wider text-base sm:text-lg transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 group">
                  <span className="block group-hover:-translate-y-[1px] transition-transform">
                    DISCOVER OUR PRODUCTS
                  </span>
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-amber-400 transition-all duration-300 group-hover:w-16"></span>
                </button>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center">
            <div className="w-8 h-12 border-2 border-white/40 rounded-full flex justify-center p-1">
              <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce"></div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
