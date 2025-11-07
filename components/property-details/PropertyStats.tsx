'use client';

import Image from 'next/image';

interface PropertyStatsProps {
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit?: string;
}

export default function PropertyStats({
  bedrooms,
  bathrooms,
  area,
  areaUnit = 'Square Feet',
}: PropertyStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-200">
      {/* Bedrooms */}
      <div className="flex items-start gap-3">
        <Image
          src="/bed-double.svg"
          alt=""
          width={24}
          height={24}
          className="w-6 h-6 text-gray-600"
        />
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {bedrooms < 10 ? `0${bedrooms}` : bedrooms}
          </p>
          <p className="text-sm text-gray-600">Bedrooms</p>
        </div>
      </div>

      {/* Bathrooms */}
      <div className="flex items-start gap-3">
        <Image
          src="/bathtub.svg"
          alt=""
          width={24}
          height={24}
          className="w-6 h-6 text-gray-600"
        />
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {bathrooms < 10 ? `0${bathrooms}` : bathrooms}
          </p>
          <p className="text-sm text-gray-600">Bathrooms</p>
        </div>
      </div>

      {/* Area */}
      <div className="flex items-start gap-3">
        <Image
          src="/villa-icon.svg"
          alt=""
          width={24}
          height={24}
          className="w-6 h-6 text-gray-600"
        />
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {area.toLocaleString()}
          </p>
          <p className="text-sm text-gray-600">{areaUnit}</p>
        </div>
      </div>
    </div>
  );
}
