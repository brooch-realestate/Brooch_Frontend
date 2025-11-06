'use client';

import Image from 'next/image';
import { useState } from 'react';
import PropertyTypePills from './filters/PropertyTypePills';
import PriceRangeSlider from './filters/PriceRangeSlider';
import PriceInputFields from './filters/PriceInputFields';

export interface BuyPropertyFilterValues {
  location: string;
  datePosted: string[];
  propertyTypes: string[];
  bedrooms: string[];
  priceRange: [number, number];
  negotiable: boolean;
}

interface RegisteredPropertyBuyFiltersProps {
  filters: BuyPropertyFilterValues;
  onFilterChange: (filters: BuyPropertyFilterValues) => void;
  onReset: () => void;
}

export default function RegisteredPropertyBuyFilters({
  filters,
  onFilterChange,
  onReset,
}: RegisteredPropertyBuyFiltersProps) {
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  const locationOptions = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano'];
  const datePostedOptions = ['Last 24 hours', 'Last 7 days', 'Last 30 days'];
  const bedroomOptions = ['1 Bedroom', '2 Bedroom', '3 Bedroom', '4+ Bedroom'];

  const handleCheckboxChange = (category: keyof BuyPropertyFilterValues, value: string) => {
    const currentValues = filters[category] as string[];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    onFilterChange({
      ...filters,
      [category]: newValues,
    });
  };

  const handleInputChange = (field: keyof BuyPropertyFilterValues, value: string | boolean) => {
    onFilterChange({
      ...filters,
      [field]: value,
    });
  };

  const handlePropertyTypeToggle = (type: string) => {
    handleCheckboxChange('propertyTypes', type);
  };

  const handlePriceRangeChange = (range: [number, number]) => {
    onFilterChange({
      ...filters,
      priceRange: range,
    });
  };

  const handlePriceFromChange = (value: number) => {
    const newRange: [number, number] = [
      Math.min(value, filters.priceRange[1]),
      filters.priceRange[1]
    ];
    onFilterChange({
      ...filters,
      priceRange: newRange,
    });
  };

  const handlePriceToChange = (value: number) => {
    const newRange: [number, number] = [
      filters.priceRange[0],
      Math.max(value, filters.priceRange[0])
    ];
    onFilterChange({
      ...filters,
      priceRange: newRange,
    });
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>
        <button
          onClick={onReset}
          className="text-sm text-red-500 hover:text-red-600 font-medium"
        >
          Reset all
        </button>
      </div>

      {/* Location */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Location
        </label>
        <div className="relative">
          <button
            onClick={() => setIsLocationOpen(!isLocationOpen)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-left text-gray-900 flex items-center justify-between hover:border-primary-500 transition-colors"
          >
            <span className="text-sm">{filters.location || 'Lagos'}</span>
            <Image 
              src="/dropdown.svg" 
              alt="" 
              width={16} 
              height={16}
              className={`w-4 h-4 transition-transform ${isLocationOpen ? 'rotate-180' : ''}`}
            />
          </button>
          {isLocationOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {locationOptions.map((location) => (
                <button
                  key={location}
                  onClick={() => {
                    handleInputChange('location', location);
                    setIsLocationOpen(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-gray-900 hover:bg-primary-500 hover:text-white first:rounded-t-lg last:rounded-b-lg transition-colors"
                >
                  {location}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Date Posted */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Date Posted
        </label>
        <div className="space-y-2.5">
          {datePostedOptions.map((option) => (
            <label key={option} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="datePosted"
                checked={filters.datePosted.includes(option)}
                onChange={() => handleCheckboxChange('datePosted', option)}
                className="w-4 h-4 accent-primary-500 border-gray-300 focus:ring-primary-500"
              />
              <span className="ml-3 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property Type - Pills */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Property type
        </label>
        <PropertyTypePills
          selectedTypes={filters.propertyTypes}
          onToggle={handlePropertyTypeToggle}
        />
      </div>

      {/* Number of Bedrooms */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Number of Bedrooms
        </label>
        <div className="space-y-2.5">
          {bedroomOptions.map((option) => (
            <label key={option} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={filters.bedrooms.includes(option)}
                onChange={() => handleCheckboxChange('bedrooms', option)}
                className="w-4 h-4 accent-primary-500 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="ml-3 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range with Slider */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-900 mb-3">
          Price (NGN)
        </label>
        
        {/* Slider with City Skyline */}
        <PriceRangeSlider
          value={filters.priceRange}
          onValueChange={handlePriceRangeChange}
        />

        {/* Input Fields */}
        <div className="mt-4">
          <PriceInputFields
            fromValue={filters.priceRange[0]}
            toValue={filters.priceRange[1]}
            onFromChange={handlePriceFromChange}
            onToChange={handlePriceToChange}
          />
        </div>
      </div>

      {/* Negotiable */}
      <div>
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={filters.negotiable}
            onChange={(e) => handleInputChange('negotiable', e.target.checked)}
            className="w-4 h-4 accent-primary-500 border-gray-300 rounded focus:ring-primary-500"
          />
          <span className="ml-3 text-sm text-gray-700">Negotiable</span>
        </label>
      </div>
    </div>
  );
}
