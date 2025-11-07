'use client';

import Image from 'next/image';

interface LocationMapProps {
  mapImage: string;
  address: string;
}

export default function LocationMap({ mapImage, address }: LocationMapProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Location</h3>

      {/* Map Image with Frame */}
      <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100 mb-4">
        <Image src={mapImage} alt="Property location map" fill className="object-cover" />

        {/* Map Frame Overlay */}
        <div className="absolute bottom-4 left-4">
          <Image
            src="/map-frame.svg"
            alt="Map"
            width={92}
            height={52}
            className="drop-shadow-lg"
          />
        </div>
      </div>

      {/* Address */}
      <div className="flex items-start gap-2">
        <Image
          src="/location-04.svg"
          alt=""
          width={20}
          height={20}
          className="w-5 h-5 flex-shrink-0 mt-0.5"
        />
        <p className="text-sm text-gray-600">{address}</p>
      </div>
    </div>
  );
}
