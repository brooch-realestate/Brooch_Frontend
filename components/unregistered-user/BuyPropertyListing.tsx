'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PropertyFilters from './PropertyFilters';
import PropertyCard from './PropertyCard';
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

export default function BuyPropertyListing() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [displayedProperties] = useState<Property[]>(
    // Display 9 properties (3 columns × 3 rows)
    (propertiesData as Property[]).slice(0, 9)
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

  return (
    <section className="py-8 md:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8">
          <PropertyFilters onSearch={handleSearch} />
        </div>

        {/* Property Cards Grid - 3 columns × 3 rows = 9 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={favorites.includes(property.id)}
              onToggleFavorite={toggleFavorite}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
