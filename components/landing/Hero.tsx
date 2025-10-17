'use client';

import Image from 'next/image';
import { useState } from 'react';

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
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 lg:py-24">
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
          <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6 md:p-12">
            {/* Rent/Buy Tabs */}
            <div className="flex gap-2 mb-6 ">
              <button
                onClick={() => setActiveTab('rent')}
                className={`flex-1 py-3 px-6 border-b-4 font-semibold transition-all ${
                  activeTab === 'rent'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Rent
              </button>
              <button
                onClick={() => setActiveTab('buy')}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                  activeTab === 'buy'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Buy
              </button>
            </div>

            {/* Search Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Location */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500">
                    <Image 
                      src="/location-04.svg" 
                      alt="" 
                      width={20} 
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white appearance-none cursor-pointer text-gray-700"
                  >
                    <option value="">Select location</option>
                    <option value="lagos">Lagos</option>
                    <option value="abuja">Abuja</option>
                    <option value="portharcourt">Port Harcourt</option>
                    <option value="ibadan">Ibadan</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Image 
                      src="/dropdown.svg" 
                      alt="" 
                      width={20} 
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                </div>
              </div>

              {/* Property Type */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Type
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500">
                    <Image 
                      src="/search-list-02.svg" 
                      alt="" 
                      width={20} 
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white appearance-none cursor-pointer text-gray-700"
                  >
                    <option value="">Select type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="land">Land</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Image 
                      src="/dropdown.svg" 
                      alt="" 
                      width={20} 
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                </div>
              </div>

              {/* Number of Rooms */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Rooms
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500">
                    <Image 
                      src="/bed-double.svg" 
                      alt="" 
                      width={20} 
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                  <select
                    value={numberOfRooms}
                    onChange={(e) => setNumberOfRooms(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white appearance-none cursor-pointer text-gray-700"
                  >
                    <option value="">Select rooms</option>
                    <option value="1">1 Room</option>
                    <option value="2">2 Rooms</option>
                    <option value="3">3 Rooms</option>
                    <option value="4">4 Rooms</option>
                    <option value="5+">5+ Rooms</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Image 
                      src="/dropdown.svg" 
                      alt="" 
                      width={20} 
                      height={20}
                      className="w-5 h-5"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="w-full bg-primary-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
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
    </section>
  );
}
