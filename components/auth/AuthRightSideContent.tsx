'use client';

import Image from 'next/image';
import PropertyCardCarousel from './PropertyCardCarousel';

export default function AuthRightSideContent() {
  return (
    <div className="flex flex-col justify-center items-center h-full w-full px-4 md:px-6 lg:px-8 py-4 md:py-6 overflow-hidden">
      {/* Header */}
      <div className="text-left mt-8 md:mt-12 lg:mt-16 max-w-md w-full">
        <h1 className="text-xl md:text-2xl lg:text-2xl 2xl:text-3xl font-bold mb-3 md:mb-4 2xl:mb-5 text-primary-500">
          Welcome to Brooch! Let's find your space together
        </h1>
        <p className="text-gray-700 text-xs md:text-sm 2xl:text-base">
          Discover your ideal space, whether it's a dream home or a smart investment
        </p>
      </div>

      {/* Testimonial */}
      <div className="text-left mt-3 md:mt-4 2xl:mt-6 max-w-md w-full">
        <div className="flex items-start gap-2 md:gap-3 2xl:gap-4">
          <Image 
            src="/Ade.png" 
            alt="User testimonial" 
            width={40} 
            height={40}
            className="w-8 h-8 md:w-10 md:h-10 2xl:w-12 2xl:h-12 rounded-full object-cover flex-shrink-0 mt-5"
          />
          <div className="bg-white/90 backdrop-blur-sm rounded-4xl p-4 md:p-5 2xl:p-6 text-gray-800 text-xs md:text-sm 2xl:text-base max-w-[240px] md:max-w-[280px] 2xl:max-w-[320px]">
            I love this house! It feels just right. Can't wait to move in
          </div>
        </div>
      </div>

      {/* Property Card Carousel */}
      <div className="w-full max-w-md">
        <PropertyCardCarousel />
      </div>
    </div>
  );
}
