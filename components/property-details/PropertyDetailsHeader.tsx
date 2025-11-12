'use client';

import Image from 'next/image';
import { useState } from 'react';

interface PropertyDetailsHeaderProps {
  title: string;
  category: string;
  location: {
    city: string;
    state: string;
  };
  rating: number;
  totalReviews: number;
  onShare?: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
}

export default function PropertyDetailsHeader({
  title,
  category,
  location,
  rating,
  totalReviews,
  onShare,
  onToggleFavorite,
  isFavorite = false,
}: PropertyDetailsHeaderProps) {
  const [showOptionsMenu, setShowOptionsMenu] = useState(false);

  return (
    <div className="flex items-start justify-between mb-6">
      {/* Left Section */}
      <div>
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          {title}
        </h1>

        {/* Category, Location, and Rating */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Category Badge */}
          <span className="px-3 py-1 bg-cyan-100 text-cyan-700 text-sm font-medium rounded">
            {category}
          </span>

          {/* Location */}
          <div className="flex items-center gap-2 text-gray-600">
            <Image
              src="/location-04.svg"
              alt=""
              width={20}
              height={20}
              className="w-5 h-5"
            />
            <span className="text-sm font-medium">
              {location.city}, {location.state}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <Image
              src="/star.svg"
              alt=""
              width={20}
              height={20}
              className="w-5 h-5"
            />
            <span className="text-sm font-semibold text-gray-900">
              {rating.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">
              ({totalReviews} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Right Section - Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Share Button */}
        <button
          onClick={onShare}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Share property"
        >
          <Image
            src="/share-05.svg"
            alt="Share"
            width={24}
            height={24}
            className="w-6 h-6"
          />
        </button>

        {/* Favorite Button */}
        <button
          onClick={onToggleFavorite}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Add to favorites"
        >
          <Image
            src="/favourite.svg"
            alt="Favorite"
            width={24}
            height={24}
            className={`w-6 h-6 transition-all duration-200 ${
              isFavorite 
                ? 'scale-110 drop-shadow-lg animate-pulse' 
                : 'opacity-40 hover:opacity-60'
            }`}
          />
        </button>

        {/* Options Menu */}
        <div className="relative">
          <button
            onClick={() => setShowOptionsMenu(!showOptionsMenu)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="More options"
          >
            <Image
              src="/options-horzontal-icon.svg"
              alt="Options"
              width={24}
              height={24}
              className="w-6 h-6"
            />
          </button>

          {/* Dropdown Menu */}
          {showOptionsMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Report Property
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Contact Agent
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
                Save for Later
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
