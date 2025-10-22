'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface Property {
  id: number;
  title: string;
  description: string;
  image: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
}

const properties: Property[] = [
  {
    id: 1,
    title: 'DUPLEX IN LEKKI',
    description: 'A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood',
    image: '/house-image2.png',
    price: '$550,000',
    bedrooms: 4,
    bathrooms: 3,
    type: 'Villa'
  },
  {
    id: 2,
    title: 'MODERN APARTMENT',
    description: 'Luxurious 3-bedroom apartment with contemporary design and amenities',
    image: '/house-image-3.png',
    price: '$425,000',
    bedrooms: 3,
    bathrooms: 2,
    type: 'Apartment'
  },
  {
    id: 3,
    title: 'FAMILY RESIDENCE',
    description: 'Spacious family home with garden and premium facilities',
    image: '/house-image-4.png',
    price: '$680,000',
    bedrooms: 5,
    bathrooms: 4,
    type: 'House'
  }
];

export default function PropertyCardCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % properties.length;
        return nextIndex;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentProperty = properties[currentIndex];

  return (
    <div className="relative w-full max-w-md mx-auto px-4 py-6">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-xl transition-all duration-500 ease-in-out">
        {/* Property Image */}
        <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden">
          <Image 
            src={currentProperty.image}
            alt={currentProperty.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Property Details */}
        <div className="text-gray-800">
          <h3 className="font-bold text-lg mb-2">{currentProperty.title}</h3>
          <p className="text-sm text-gray-600 mb-4">
            {currentProperty.description}... <span className="text-primary-500">Read More</span>
          </p>

          {/* Property Features */}
          <div className="flex items-center gap-4 mb-4 text-sm">
            <div className="flex items-center gap-1 bg-[#F3F3F3] rounded-2xl p-2 whitespace-nowrap">
              <div className="w-5 h-5 rounded flex items-center justify-center">
                <Image
                  src="/bed-double.svg"
                  alt="Bedroom" 
                  width={16}
                  height={16}
                />
              </div>
              <span>{currentProperty.bedrooms}-bedroom</span>
            </div>
            <div className="flex items-center gap-1 bg-[#F3F3F3] rounded-2xl p-2 whitespace-nowrap">
              <div className="w-5 h-5 rounded flex items-center justify-center">
                <Image
                  src="/bathtub.svg"
                  alt="Bathroom"
                  width={16}
                  height={16}
                />
              </div>
              <span>{currentProperty.bathrooms}-bathroom</span>
            </div>
            <div className="flex items-center gap-1 bg-[#F3F3F3] rounded-2xl p-3 whitespace-nowrap">
              <div className="w-5 h-5 rounded flex items-center justify-center">
                <Image
                  src="/villa-icon.svg"
                  alt="Property Type"
                  width={16}
                  height={16}
                />
              </div>
              <span>{currentProperty.type}</span>
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Price</p>
              <p className="font-bold text-md">{currentProperty.price}</p>
            </div>
            <Button className="bg-primary-500 hover:bg-primary-600 text-white p-6 rounded-lg text-sm">
              View property Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
