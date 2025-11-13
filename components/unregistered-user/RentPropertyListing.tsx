'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PropertyFilters from './PropertyFilters';
import PropertyCard from './PropertyCard';
import PropertyPagination from './PropertyPagination';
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

const PROPERTIES_PER_PAGE = 9;

export default function RentPropertyListing() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  
  const properties = propertiesData as Property[];
  const totalPages = Math.ceil(properties.length / PROPERTIES_PER_PAGE);

  // Get current page properties
  const currentProperties = properties.slice(
    currentPage * PROPERTIES_PER_PAGE,
    (currentPage + 1) * PROPERTIES_PER_PAGE
  );

  // Load favorites from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('favoriteProperties');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  const toggleFavorite = (propertyId: string) => {
    const newFavorites = favorites.includes(propertyId)
      ? favorites.filter(id => id !== propertyId)
      : [...favorites, propertyId];
    
    setFavorites(newFavorites);
    sessionStorage.setItem('favoriteProperties', JSON.stringify(newFavorites));
  };

  const handleViewDetails = (propertyId: string) => {
    // Navigate to property details page (to be created later)
    router.push(`/property/${propertyId}`);
  };

  const handleSearch = (filters: any) => {
    // TODO: Implement search/filter logic
    console.log('Search filters:', filters);
  };

  const handlePageChange = (selectedItem: { selected: number }) => {
    setCurrentPage(selectedItem.selected);
    // Scroll to top of property listing
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-8 md:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8">
          <PropertyFilters onSearch={handleSearch} />
        </div>

        {/* Property Cards Grid - 3 columns × 3 rows = 9 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {currentProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={toggleFavorite}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <PropertyPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </section>
  );
}
