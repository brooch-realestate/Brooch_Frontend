'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ReactPaginate from 'react-paginate';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import propertiesData from '@/data/properties.json';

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

export default function FeaturedProperties() {
  const [currentPage, setCurrentPage] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  // Load favorites from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('favoriteProperties');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  // Update cards per page based on screen size
  useEffect(() => {
    const updateCardsPerPage = () => {
      if (window.innerWidth < 768) {
        setCardsPerPage(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2); // Tablet
      } else {
        setCardsPerPage(3); // Desktop
      }
    };

    updateCardsPerPage();
    window.addEventListener('resize', updateCardsPerPage);
    return () => window.removeEventListener('resize', updateCardsPerPage);
  }, []);

  const properties = propertiesData as Property[];
  const totalPages = Math.ceil(properties.length / cardsPerPage);

  const toggleFavorite = (propertyId: string) => {
    const newFavorites = favorites.includes(propertyId)
      ? favorites.filter(id => id !== propertyId)
      : [...favorites, propertyId];
    
    setFavorites(newFavorites);
    sessionStorage.setItem('favoriteProperties', JSON.stringify(newFavorites));
  };

  const formatPrice = (property: Property) => {
    const symbol = property.currency === 'NGN' ? '₦' : '$';
    const formattedAmount = property.price.toLocaleString();
    const suffix = property.priceType === 'monthly' ? '/month' : '';
    
    return (
      <>
        {symbol}{formattedAmount}
        {suffix && <span className="text-md font-normal text-gray-600">{suffix}</span>}
      </>
    );
  };

  const handlePageChange = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
  };

  const currentProperties = properties.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex justify-between items-start mb-8 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
              Featured Properties
            </h2>
            <p className="text-base md:text-lg text-gray-600">
              Explore top listings handpicked for you — verified and ready to move in.
            </p>
          </div>
          <Button
            variant="link"
            className="text-gray-900 font-semibold hover:text-primary-500 flex items-center gap-2 border border-gray-900"
          >
            View All Properties
            <Image src="/right-arrow-black.svg" alt="" width={20} height={20} className="w-5 h-5" />
          </Button>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {currentProperties.map((property) => (
            <Card key={property.id} className="bg-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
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
                  onClick={() => toggleFavorite(property.id)}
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
                    <p className="text-md font-semibold text-primary-500">
                      {formatPrice(property)}
                    </p>
                  </div>
                  <Button variant="outline" className="font-semibold">
                    View Property Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="border-t border-gray-200 pt-8 mt-6 md:mt-9 lg:mt-14 ">
          <div className="flex items-center justify-between">
            <div className="text-gray-600">
              <span className="text-2xl font-bold text-gray-900">
                {String(currentPage + 1).padStart(2, '0')}
              </span>
              <span className="text-lg"> of {String(totalPages).padStart(2, '0')}</span>
            </div>

            <ReactPaginate
            previousLabel={
              <div className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-primary-500 transition-colors">
                <Image
                  src="/left-arrow.svg"
                  alt="Previous"
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </div>
            }
            nextLabel={
              <div className="w-12 h-12 rounded-full bg-tertiary-500 flex items-center justify-center hover:bg-tertiary-600 transition-colors">
                <Image
                  src="/right-arrow.svg"
                  alt="Next"
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </div>
            }
            breakLabel={''}
            pageCount={totalPages}
            marginPagesDisplayed={0}
            pageRangeDisplayed={0}
            onPageChange={handlePageChange}
            forcePage={currentPage}
            containerClassName="flex gap-1"
            previousClassName=""
            nextClassName=""
            previousLinkClassName=""
            nextLinkClassName=""
            disabledClassName="opacity-50 cursor-not-allowed"
            activeClassName=""
            pageLinkClassName="hidden"
            breakClassName="hidden"
          />
          </div>
        </div>
      </div>
    </section>
  );
}
