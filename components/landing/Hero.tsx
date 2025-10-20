'use client';

import Image from 'next/image';
import { useState } from 'react';

// Common styles for reuse
const selectStyles = "w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-[#F7F7F7] appearance-none cursor-pointer text-gray-700";
const iconWrapperStyles = "absolute left-3 top-1/2 -translate-y-1/2 text-primary-500";
const labelStyles = "block text-sm font-medium text-gray-700 mb-2";

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  icon: string;
}

const SelectField = ({ label, value, onChange, options, icon }: SelectFieldProps) => (
  <div className="relative">
    <label className={labelStyles}>{label}</label>
    <div className="relative">
      <div className={iconWrapperStyles}>
        <Image src={icon} alt="" width={20} height={20} className="w-5 h-5" />
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectStyles}
      >
        <option value="" className="text-gray-500">
          {/* Select */}
        </option>
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <Image src="/dropdown.svg" alt="" width={20} height={20} className="w-5 h-5" />
      </div>
    </div>
  </div>
);

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'rent' | 'buy'>('rent');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [numberOfRooms, setNumberOfRooms] = useState('');

  const handleSearch = () => {
    console.log({ activeTab, location, propertyType, numberOfRooms });
  };

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] lg:min-h-[800px] xl:min-h-[900px] 2xl:min-h-[1000px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/hero-landing-image-.jpg" 
          alt="Brooch Real Estate" 
          fill
          className="object-cover"
          priority
          quality={75}
        />
  
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24 ">
        <div>
          {/* Hero Text Container */}
          <div className="max-w-[800px] lg:max-w-[960px] xl:max-w-[1080px] mx-auto lg:mx-0">
            <h1 className="text-white text-4xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold mb-4 md:mb-6 leading-tight">
              Find and List Verified<br />
              Property with Ease
            </h1>
            <p className="text-white/90 text-base sm:text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 max-w-2xl">
              Real estate made simple. Discover verified properties, compare options with ease, and connect directly with owners, agents, and developers — all on one secure platform.
            </p>
          </div>

          {/* Search Card */}
          <div className="bg-[#FFFFFF] rounded-2xl shadow-2xl p-4 sm:p-6 md:p-12 space-y-6 md:space-y-8 lg:space-y-10">
            {/* Rent/Buy Tabs */}
            <div className="flex gap-4 mb-6 md:mb-8 lg:mb-10 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('rent')}
                className={`py-3 px-8 font-semibold transition-all text-gray-700 ${
                  activeTab === 'rent'
                    ? 'border-b-4 border-primary-500 text-primary-500'
                    : 'hover:text-primary-500'
                }`}
              >
                Rent
              </button>
              <button
                onClick={() => setActiveTab('buy')}
                className={`py-3 px-8 font-semibold transition-all text-gray-700 ${
                  activeTab === 'buy'
                    ? 'border-b-4 border-primary-500 text-primary-500'
                    : 'hover:text-primary-500'
                }`}
              >
                Buy
              </button>
            </div>

            {/* Search Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-10 lg:gap-20 items-end">
              <SelectField
                label="Location"
                value={location}
                onChange={setLocation}
                icon="/location-04.svg"
                options={[
                  { value: 'lagos', label: 'Lagos' },
                  { value: 'abuja', label: 'Abuja' },
                  { value: 'portharcourt', label: 'Port Harcourt' },
                  { value: 'ibadan', label: 'Ibadan' }
                ]}
              />

              <SelectField
                label="Property Type"
                value={propertyType}
                onChange={setPropertyType}
                icon="/setting-05.svg"
                options={[
                  { value: 'apartment', label: 'Apartment' },
                  { value: 'house', label: 'House' },
                  { value: 'villa', label: 'Villa' },
                  { value: 'land', label: 'Land' }
                ]}
              />

              <SelectField
                label="Number of Rooms"
                value={numberOfRooms}
                onChange={setNumberOfRooms}
                icon="/bed-double.svg"
                options={[
                  { value: '1', label: '1 Room' },
                  { value: '2', label: '2 Rooms' },
                  { value: '3', label: '3 Rooms' },
                  { value: '4', label: '4 Rooms' },
                  { value: '5+', label: '5+ Rooms' }
                ]}
              />
              {/* Search Button (narrower) */}
              <div className="flex">
                <button
                  onClick={handleSearch}
                  className="bg-primary-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 h-[46px] md:min-w-[150px]"
                >
                  <span>Search</span>
                  <Image 
                    src="/right-arrow.svg" 
                    alt="" 
                    width={20} 
                    height={20}
                    className="w-5 h-5"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
