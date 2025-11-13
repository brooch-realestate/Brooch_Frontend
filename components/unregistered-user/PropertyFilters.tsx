'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface PropertyFiltersProps {
  onSearch?: (filters: FilterValues) => void;
}

interface FilterValues {
  location: string;
  propertyType: string;
  bedrooms: string;
  minPrice: string;
  maxPrice: string;
}

export default function PropertyFilters({ onSearch }: PropertyFiltersProps) {
  const [filters, setFilters] = useState<FilterValues>({
    location: '',
    propertyType: '',
    bedrooms: '',
    minPrice: '',
    maxPrice: '',
  });

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const propertyTypes = ['Villa', 'Apartment', 'Duplex', 'House', 'Land'];
  const bedroomOptions = ['1', '2', '3', '4', '5', '6+'];
  const priceOptions = [
    '₦5,000,000',
    '₦10,000,000',
    '₦20,000,000',
    '₦50,000,000',
    '₦100,000,000',
    '₦200,000,000+',
  ];

  const handleDropdownToggle = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const handleFilterChange = (key: keyof FilterValues, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setOpenDropdown(null);
  };

  const handleSearch = () => {
    onSearch?.(filters);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 md:p-6">
      <div className="flex flex-wrap items-center gap-2 md:gap-3">
        {/* Location Input */}
        <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:border-primary-500 transition-colors flex-1 min-w-[160px]">
          <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
            <Image
              src="/location-04.svg"
              alt="Location"
              width={14}
              height={14}
              className="w-3.5 h-3.5"
            />
          </div>
          <input
            type="text"
            placeholder="Location"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="flex-1 outline-none text-sm text-gray-700 placeholder:text-gray-500"
          />
        </div>

        {/* Property Type Dropdown */}
        <div className="relative">
          <button
            onClick={() => handleDropdownToggle('propertyType')}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:border-primary-500 transition-colors min-w-[140px]"
          >
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Image
                src="/villa-icon.svg"
                alt="Property Type"
                width={14}
                height={14}
                className="w-3.5 h-3.5"
              />
            </div>
            <span className="flex-1 text-left text-sm text-gray-700">
              {filters.propertyType || 'Property Type'}
            </span>
            <Image
              src="/dropdown.svg"
              alt=""
              width={14}
              height={14}
              className={`w-3.5 h-3.5 transition-transform ${
                openDropdown === 'propertyType' ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openDropdown === 'propertyType' && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => handleFilterChange('propertyType', type)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bedrooms Dropdown */}
        <div className="relative">
          <button
            onClick={() => handleDropdownToggle('bedrooms')}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:border-primary-500 transition-colors min-w-[120px]"
          >
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Image
                src="/bed-double.svg"
                alt="Bedrooms"
                width={14}
                height={14}
                className="w-3.5 h-3.5"
              />
            </div>
            <span className="flex-1 text-left text-sm text-gray-700">
              {filters.bedrooms || 'Bedrooms'}
            </span>
            <Image
              src="/dropdown.svg"
              alt=""
              width={14}
              height={14}
              className={`w-3.5 h-3.5 transition-transform ${
                openDropdown === 'bedrooms' ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openDropdown === 'bedrooms' && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {bedroomOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterChange('bedrooms', option)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Min Price Dropdown */}
        <div className="relative">
          <button
            onClick={() => handleDropdownToggle('minPrice')}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:border-primary-500 transition-colors min-w-[115px]"
          >
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Image
                src="/Currency.svg"
                alt="Min Price"
                width={14}
                height={14}
                className="w-3.5 h-3.5"
              />
            </div>
            <span className="flex-1 text-left text-sm text-gray-700">
              {filters.minPrice || 'Min Price'}
            </span>
            <Image
              src="/dropdown.svg"
              alt=""
              width={14}
              height={14}
              className={`w-3.5 h-3.5 transition-transform ${
                openDropdown === 'minPrice' ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openDropdown === 'minPrice' && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {priceOptions.map((price) => (
                <button
                  key={price}
                  onClick={() => handleFilterChange('minPrice', price)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                >
                  {price}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Max Price Dropdown */}
        <div className="relative">
          <button
            onClick={() => handleDropdownToggle('maxPrice')}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:border-primary-500 transition-colors min-w-[120px]"
          >
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
              <Image
                src="/Currency.svg"
                alt="Max Price"
                width={14}
                height={14}
                className="w-3.5 h-3.5"
              />
            </div>
            <span className="flex-1 text-left text-sm text-gray-700">
              {filters.maxPrice || 'Max Price'}
            </span>
            <Image
              src="/dropdown.svg"
              alt=""
              width={14}
              height={14}
              className={`w-3.5 h-3.5 transition-transform ${
                openDropdown === 'maxPrice' ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openDropdown === 'maxPrice' && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {priceOptions.map((price) => (
                <button
                  key={price}
                  onClick={() => handleFilterChange('maxPrice', price)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                >
                  {price}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* More Filters Button */}
        <Button
          variant="outline"
          className="flex items-center gap-2 border-gray-300 hover:border-primary-500 px-3 py-2 h-auto text-sm"
        >
          <Image
            src="/Filters-Icon.svg"
            alt="Filters"
            width={16}
            height={16}
            className="w-4 h-4"
          />
          <span className="text-gray-700">More Filters</span>
        </Button>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 h-auto flex items-center gap-2 text-sm"
        >
          Search
          <Image
            src="/right-arrow.svg"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4"
          />
        </Button>
      </div>
    </div>
  );
}
