'use client';

import Image from 'next/image';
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
}

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
  onViewDetails: (propertyId: string) => void;
}

export default function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
}: PropertyCardProps) {
  const formatPrice = () => {
    const symbol = property.currency === 'NGN' ? '₦' : '$';
    const formattedAmount = property.price.toLocaleString();
    const suffix = property.priceType === 'monthly' ? '/month' : '';
    
    return (
      <>
        {symbol}{formattedAmount}
        {suffix && <span className="text-sm font-normal text-gray-600">{suffix}</span>}
      </>
    );
  };

  return (
    <Card className="bg-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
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

        {/* Favorite Button */}
        <button
          onClick={() => onToggleFavorite(property.id)}
          className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Add to favorites"
        >
          <svg
            className={`w-6 h-6 ${
              isFavorite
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
              {formatPrice()}
            </p>
          </div>
          <Button
            variant="outline"
            className="font-semibold"
            onClick={() => onViewDetails(property.id)}
          >
            View Property Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
