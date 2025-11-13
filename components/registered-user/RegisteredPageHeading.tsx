'use client';

import Link from 'next/link';
import Image from 'next/image';

interface RegisteredPageHeadingProps {
  breadcrumbText: string;
  title: string;
  totalProperties: number;
  currentSort: string;
  onSortChange: (sort: string) => void;
}

export default function RegisteredPageHeading({
  breadcrumbText,
  title,
  totalProperties,
  currentSort,
  onSortChange,
}: RegisteredPageHeadingProps) {
  return (
    <div className=" border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-4">
          <Link href="/" className="text-gray-600 hover:text-primary-500">
            Home
          </Link>
          <Image 
            src="/right-arrow-black.svg" 
            alt="" 
            width={16} 
            height={16}
            className="w-4 h-4"
          />
          <span className="text-primary-500 font-medium">{breadcrumbText}</span>
        </div>

        {/* Title and Sort */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {title}
            </h1>
            <p className="text-gray-600">Total {totalProperties}</p>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-gray-700 text-sm">Sort by</span>
            <div className="relative">
              <select
                value={currentSort}
                onChange={(e) => onSortChange(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 border border-gray-300 rounded-lg text-sm text-gray-900 font-medium focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image 
                  src="/dropdown.svg" 
                  alt="" 
                  width={16} 
                  height={16}
                  className="w-4 h-4"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
