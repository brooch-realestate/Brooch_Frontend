'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const propertyImages = [
  '/house-image2.png',
  '/house-image-3.png', 
  '/house-image-4.png',
];

export default function AuthRightSideContent() {
  const [currentProperty, setCurrentProperty] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProperty((prev) => (prev + 1) % propertyImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col justify-center items-center h-full p-8">
      {/* Header */}
      <div className="text-center mb-8 max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-primary-700">
          Welcome to Brooch! Let's find your space together
        </h1>
        <p className="text-gray-700 text-sm">
          Discover your ideal space, whether it's a dream home or a smart investment
        </p>
      </div>

      {/* Testimonial */}
      <div className="mb-8 max-w-sm">
        <div className="flex items-start gap-3">
          <Image 
            src="/Ade.png" 
            alt="User testimonial" 
            width={40} 
            height={40}
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-gray-800 text-sm">
            "I love this house! It feels just right. Can't wait to move in"
          </div>
        </div>
      </div>

      {/* Property Card */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 max-w-sm w-full shadow-lg">
        <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden">
          <Image 
            src={propertyImages[currentProperty]}
            alt="Property showcase"
            fill
            className="object-cover transition-opacity duration-500"
          />
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {propertyImages.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentProperty === index ? 'bg-white' : 'bg-white/50'
                }`}
                onClick={() => setCurrentProperty(index)}
              />
            ))}
          </div>
        </div>

        <div className="text-gray-800">
          <h3 className="font-bold text-lg mb-2">DUPLEX IN LEKKI</h3>
          <p className="text-sm text-gray-600 mb-4">
            A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More
          </p>

          <div className="flex items-center gap-4 mb-4 text-sm">
            {[
              { icon: '🛏️', text: '4-bedroom', color: 'bg-primary-500' },
              { icon: '🛁', text: '3-bathroom', color: 'bg-secondary-500' },
              { icon: '🏠', text: 'Villa', color: 'bg-tertiary-500' }
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-1">
                <div className={`w-4 h-4 ${feature.color} rounded flex items-center justify-center`}>
                  <span className="text-white text-xs">{feature.icon}</span>
                </div>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Price</p>
              <p className="font-bold text-lg">$550,000</p>
            </div>
            <Button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-lg">
              View Property Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
