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
  // Combine features and amenities, limit to 7 items
  const allItems = [...keyFeatures, ...amenities].slice(0, 7);

  return (
    <div className="p-2 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Key Features and Amenities
      </h2>
      
      {/* Single Column List - Max 7 items */}
      <div className="space-y-3">
        {allItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-4 py-3 bg-accent-100 rounded-lg border-l-4 border-primary-500 hover:bg-accent-200 transition-colors duration-200"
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
