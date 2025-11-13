'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Property {
  id: string;
  title: string;
  description: string;
  image: string;
  propertyType: string;
  listingType: string;
  bedrooms: number;
  bathrooms: number;
  price: number;
  priceType: 'sale' | 'monthly';
  currency: 'NGN' | 'USD';
  isPopular?: boolean;
}

interface RegisteredPropertyGridProps {
  properties: Property[];
  favorites: string[];
  onToggleFavorite: (propertyId: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function RegisteredPropertyGrid({
  properties,
  favorites,
  onToggleFavorite,
  currentPage,
  totalPages,
  onPageChange,
}: RegisteredPropertyGridProps) {
  const formatPrice = (property: Property) => {
    const symbol = property.currency === 'NGN' ? '₦' : '$';
    const formattedAmount = property.price.toLocaleString();
    const suffix = property.priceType === 'monthly' ? '/month' : '';
    
    return `${symbol}${formattedAmount}${suffix}`;
  };

  return (
    <div>
      {/* Property Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {properties.map((property) => (
          <Card key={property.id} className="bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
            {/* Property Image */}
            <div className="relative h-64 w-full">
              <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover p-2 rounded-xl"
                priority
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-white px-4 py-1.5 rounded-full text-sm font-medium text-gray-700">
                  {property.propertyType}
                </span>
                <span className="bg-white px-4 py-1.5 rounded-full text-sm font-medium text-gray-700">
                  {property.listingType}
                </span>
              </div>

              {/* Popular Badge */}
              {property.isPopular && (
                <div className="absolute top-4 right-14 bg-tertiary-500 px-3 py-1.5 rounded-md flex items-center gap-1.5">
                  <svg 
                    className="w-4 h-4 text-white fill-current" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                  <span className="text-white text-xs font-semibold uppercase">
                    Popular
                  </span>
                </div>
              )}

              {/* Favorite Button */}
              <button
                onClick={() => onToggleFavorite(property.id)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                aria-label="Add to favorites"
              >
                <svg
                  className={`w-6 h-6 ${
                    favorites.includes(property.id)
                      ? 'fill-red-500 stroke-red-500'
                      : 'fill-none stroke-gray-600'
                  }`}
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                  />
                </svg>
              </button>
            </div>

            {/* Card Content */}
            <CardContent className="p-6">
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {property.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-4">
                {property.description}...{' '}
                <span className="text-gray-900 font-medium cursor-pointer hover:text-primary-500">
                  Read More
                </span>
              </p>

              {/* Property Details */}
              <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <Image
                    src="/bed-double.svg"
                    alt="Bedrooms"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {property.bedrooms}-Bedroom
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Image
                    src="/bathtub.svg"
                    alt="Bathrooms"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {property.bathrooms}-Bathroom
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Image
                    src="/villa-icon.svg"
                    alt="Property Type"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {property.propertyType}
                  </span>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Price</p>
                  <p className="text-lg font-semibold text-primary-500">
                    {formatPrice(property)}
                  </p>
                </div>
                <Link href={`/property-details/${property.id}`}>
                  <Button
                    variant="outline"
                    className="font-semibold"
                  >
                    View Property Details
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                currentPage === page
                  ? 'bg-primary-500 text-white'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
          
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
