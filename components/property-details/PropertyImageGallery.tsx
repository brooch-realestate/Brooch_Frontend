'use client';

import Image from 'next/image';
import { useState } from 'react';

interface PropertyImageGalleryProps {
  images: string[];
  hasVideo?: boolean;
  propertyTitle: string;
}

export default function PropertyImageGallery({
  images,
  hasVideo = false,
  propertyTitle,
}: PropertyImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showAllImages, setShowAllImages] = useState(false);

  // Show first 4 thumbnails
  const visibleThumbnails = images.slice(1, 5);
  const remainingCount = images.length - 5;

  return (
    <div className="mb-8">
      {/* 2-Column Layout: 60% Main Image | 40% Thumbnails */}
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
        {/* Main Image - Left (60%) */}
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={images[selectedImage]}
            alt={`${propertyTitle} - Image ${selectedImage + 1}`}
            fill
            className="object-cover"
            priority
          />

          {/* Play Button Overlay (if video exists) */}
          {hasVideo && selectedImage === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                className="hover:scale-110 transition-transform"
                aria-label="Play video"
              >
                <Image
                  src="/play button.svg"
                  alt="Play"
                  width={98}
                  height={98}
                  className="w-24 h-24"
                />
              </button>
            </div>
          )}
        </div>

        {/* Thumbnails Grid - Right (40%) - 2x2 Grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full">
          {visibleThumbnails.map((image, index) => {
            const actualIndex = index + 1;
            const isLast = index === 3 && remainingCount > 0;

            return (
              <button
                key={actualIndex}
                onClick={() => {
                  if (isLast) {
                    setShowAllImages(true);
                  } else {
                    setSelectedImage(actualIndex);
                  }
                }}
                className="relative w-full h-full rounded-lg overflow-hidden bg-gray-100 hover:opacity-90 transition-opacity"
              >
                <Image
                  src={image}
                  alt={`${propertyTitle} - Thumbnail ${actualIndex}`}
                  fill
                  className="object-cover"
                />

                {/* +X Overlay on last thumbnail */}
                {isLast && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">
                      +{remainingCount}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* All Images Modal/Grid (if showAllImages is true) */}
      {showAllImages && (
        <div className="fixed inset-0 bg-black/90 z-50 overflow-y-auto">
          <div className="min-h-screen p-4">
            {/* Close Button */}
            <button
              onClick={() => setShowAllImages(false)}
              className="fixed top-4 right-4 text-white hover:text-gray-300 text-4xl font-light"
            >
              ×
            </button>

            {/* All Images Grid */}
            <div className="max-w-7xl mx-auto py-12">
              <h2 className="text-white text-2xl font-bold mb-6">
                All Images ({images.length})
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedImage(index);
                      setShowAllImages(false);
                    }}
                    className="relative aspect-square rounded-lg overflow-hidden bg-gray-800 hover:opacity-90 transition-opacity"
                  >
                    <Image
                      src={image}
                      alt={`${propertyTitle} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
