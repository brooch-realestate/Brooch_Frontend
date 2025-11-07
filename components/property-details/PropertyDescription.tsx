'use client';

import PropertyStats from './PropertyStats';

interface PropertyDescriptionProps {
  description: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit?: string;
}

export default function PropertyDescription({
  description,
  bedrooms,
  bathrooms,
  area,
  areaUnit,
}: PropertyDescriptionProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
      <p className="text-gray-600 leading-relaxed">{description}</p>

      <PropertyStats
        bedrooms={bedrooms}
        bathrooms={bathrooms}
        area={area}
        areaUnit={areaUnit}
      />
    </div>
  );
}
