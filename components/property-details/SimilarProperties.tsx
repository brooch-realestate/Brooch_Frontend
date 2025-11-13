'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface SimilarProperty {
  id: string;
  title: string;
  image: string;
  price: number;
  currency: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  listingType: string;
}

interface SimilarPropertiesProps {
  properties: SimilarProperty[];
}

export default function SimilarProperties({ properties }: SimilarPropertiesProps) {
  const formatPrice = (amount: number, currency: string) => {
    const symbol = currency === 'NGN' ? '₦' : '$';
    return `${symbol}${new Intl.NumberFormat('en-NG').format(amount)}`;
  };

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-gray-900 mb-6">Similar Properties</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div
            key={property.id}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Property Image */}
            <div className="relative aspect-[4/3]">
              <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover"
              />

              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2 py-1 bg-white text-gray-900 text-xs font-medium rounded">
                  {property.listingType}
                </span>
              </div>

              {/* Favorite Button */}
              <button className="absolute top-3 right-3 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
                <Image
                  src="/heart-icon.svg"
                  alt="Favorite"
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </button>
            </div>

            {/* Property Info */}
            <div className="p-4">
              <h4 className="font-semibold text-gray-900 mb-2 line-clamp-1">
                {property.title}
              </h4>

              <p className="text-sm text-gray-600 mb-3 line-clamp-1">
                {property.location}
              </p>

              {/* Property Details */}
              <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Image
                    src="/bed-double.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  <span>{property.bedrooms}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Image
                    src="/bathtub.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  <span>{property.bathrooms}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Image
                    src="/villa-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  <span>{property.area} sqft</span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center justify-between mb-3">
                <p className="text-xl font-bold text-primary-500">
                  {formatPrice(property.price, property.currency)}
                </p>
              </div>

              {/* View Details Button */}
              <Link href={`/property-details/${property.id}`}>
                <Button className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold">
                  View Property Details
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
