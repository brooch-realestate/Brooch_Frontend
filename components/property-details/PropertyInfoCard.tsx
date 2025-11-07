'use client';

import Image from 'next/image';

interface PropertyInfoCardProps {
  title: string;
  listingType: string;
  rating: number;
  detailReviews: number;
  fullAddress: string;
  price: number;
  pricePerSqFt: number;
  currency: string;
}

export default function PropertyInfoCard({
  title,
  listingType,
  rating,
  detailReviews,
  fullAddress,
  price,
  pricePerSqFt,
  currency,
}: PropertyInfoCardProps) {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-NG').format(amount);
  };

  const getCurrencySymbol = () => {
    return currency === 'NGN' ? '₦' : '$';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
      {/* Title */}
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>

      {/* For Sale Badge and Rating */}
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 bg-pink-100 text-pink-600 text-sm font-semibold rounded">
          {listingType}
        </span>

        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, index) => (
            <Image
              key={index}
              src="/star.svg"
              alt=""
              width={16}
              height={16}
              className="w-4 h-4"
            />
          ))}
          <span className="text-sm text-gray-600 ml-1">
            ({detailReviews} reviews)
          </span>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-start gap-2 mb-6 pb-6 border-b border-gray-200">
        <Image
          src="/location-04.svg"
          alt=""
          width={20}
          height={20}
          className="w-5 h-5 flex-shrink-0 mt-1"
        />
        <p className="text-sm text-gray-600">{fullAddress}</p>
      </div>

      {/* Price */}
      <div>
        <p className="text-4xl font-bold text-primary-500 mb-1">
          {getCurrencySymbol()}
          {formatPrice(price)}
        </p>
        <p className="text-sm text-gray-600">
          {formatPrice(pricePerSqFt)}/sq ft
        </p>
      </div>
    </div>
  );
}
