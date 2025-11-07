'use client';

import Image from 'next/image';

interface KeyFeaturesAmenitiesProps {
  keyFeatures: string[];
  amenities: string[];
}

export default function KeyFeaturesAmenities({
  keyFeatures,
  amenities,
}: KeyFeaturesAmenitiesProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Key Features */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
          <div className="space-y-3">
            {keyFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 pl-4 border-l-2 border-primary-500"
              >
                <Image
                  src="/features-icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 flex-shrink-0"
                />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Amenities</h3>
          <div className="space-y-3">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 pl-4 border-l-2 border-primary-500"
              >
                <Image
                  src="/features-icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 flex-shrink-0"
                />
                <span className="text-gray-700">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
