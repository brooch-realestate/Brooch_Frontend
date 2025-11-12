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
  // Combine all features and amenities into one list
  const allItems = [...keyFeatures, ...amenities];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Key Features and Amenities
      </h2>
      
      {/* Single Column List */}
      <div className="space-y-3">
        {allItems.map((item, index) => (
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
            <span className="text-gray-700">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
