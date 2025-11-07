'use client';

import Image from 'next/image';

interface LocationMapProps {
  propertyTitle: string;
  address: string;
  propertyImage: string;
}

export default function LocationMap({
  propertyTitle,
  address,
  propertyImage,
}: LocationMapProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>

      {/* Map Container */}
      <div className="relative w-full h-[400px] rounded-lg overflow-hidden">
        {/* Map Image */}
        <Image
          src="/prop-details-map.png"
          alt="Property location map"
          fill
          className="object-cover"
        />

        {/* Map Button - Top Left */}
        <button className="absolute top-4 left-4 bg-white rounded-lg shadow-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Image
            src="/location-04.svg"
            alt="Map"
            width={20}
            height={20}
            className="text-primary-500"
          />
          <span className="text-sm font-medium text-gray-900">Map</span>
        </button>

        {/* Zoom Controls - Right Side */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          <button className="bg-white rounded shadow-lg w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-xl font-medium text-gray-700">+</span>
          </button>
          <button className="bg-white rounded shadow-lg w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-xl font-medium text-gray-700">−</span>
          </button>
        </div>

        {/* Property Marker with Popup */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {/* Marker Pin */}
          <div className="relative">
            <Image
              src="/location-04.svg"
              alt="Property location"
              width={40}
              height={40}
              className="text-primary-500"
            />
            
            {/* Property Info Popup */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-lg shadow-xl p-3 min-w-[250px]">
              <div className="flex gap-3">
                {/* Property Thumbnail */}
                <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0">
                  <Image
                    src={propertyImage}
                    alt={propertyTitle}
                    fill
                    className="object-cover"
                  />
                </div>
                
                {/* Property Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm text-gray-900 truncate">
                    {propertyTitle}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {address}
                  </p>
                </div>
              </div>
              
              {/* Arrow pointer */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
            </div>
          </div>
        </div>

        {/* Google Logo - Bottom Left */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white px-2 py-1 rounded text-xs font-bold text-gray-700">
            Google
          </div>
        </div>

        {/* Map Data Copyright - Bottom Right */}
        <div className="absolute bottom-4 right-4 text-xs text-gray-600 bg-white bg-opacity-80 px-2 py-1 rounded">
          Map data ©2025
        </div>
      </div>
    </div>
  );
}
