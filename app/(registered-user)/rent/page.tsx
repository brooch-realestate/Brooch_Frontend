'use client';

import { useState, useEffect } from 'react';
import RegisteredNavbar from '@/components/registered-user/RegisteredNavbar';
import RegisteredBuyPageHeading from '@/components/registered-user/RegisteredBuyPageHeading';
import RegisteredPropertyFilters, {
  PropertyFilterValues,
} from '@/components/registered-user/RegisteredPropertyFilters';
import RegisteredPropertyGrid from '@/components/registered-user/RegisteredPropertyGrid';
import Footer from '@/components/landing/Footer';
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
  isPopular?: boolean;
}

const ITEMS_PER_PAGE = 6;

export default function RegisteredUserRentPage() {
  // TODO: Replace with actual user data from Auth.js session
  const mockUser = {
    name: "Aramide Lawal",
    email: "aramide@example.com",
  };

  // Filter for rent properties only and add isPopular flag
  const [allProperties] = useState<Property[]>(
    propertiesData
      .filter(property => property.listingType === 'For Rent')
      .map((property, index) => ({
        ...property,
        priceType: property.priceType as 'sale' | 'monthly',
        currency: property.currency as 'NGN' | 'USD',
        isPopular: index === 1 || index === 3 || index === 5, // Make some popular
      }))
  );

  const [filters, setFilters] = useState<PropertyFilterValues>({
    location: 'Lagos',
    datePosted: ['Last 7 days'],
    propertyTypes: ['Apartment', 'Studio Apartment', 'Room'],
    bedrooms: ['1 Bedroom', '2 Bedroom'],
    features: ['Balcony', 'Terrace'],
    priceFrom: '',
    priceTo: '',
    negotiable: true,
  });

  const [currentSort, setCurrentSort] = useState('newest');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...allProperties];

    // Filter by property type
    if (filters.propertyTypes.length > 0) {
      result = result.filter(property =>
        filters.propertyTypes.includes(property.propertyType)
      );
    }

    // Filter by bedrooms
    if (filters.bedrooms.length > 0) {
      const bedroomNumbers = filters.bedrooms.map(b => {
        const match = b.match(/\d+/);
        return match ? parseInt(match[0]) : 0;
      });
      result = result.filter(property =>
        bedroomNumbers.includes(property.bedrooms)
      );
    }

    // Filter by price range
    if (filters.priceFrom) {
      const minPrice = parseFloat(filters.priceFrom.replace(/,/g, ''));
      result = result.filter(property => property.price >= minPrice);
    }
    if (filters.priceTo) {
      const maxPrice = parseFloat(filters.priceTo.replace(/,/g, ''));
      result = result.filter(property => property.price <= maxPrice);
    }

    // Apply sorting
    switch (currentSort) {
      case 'newest':
        // Already in order
        break;
      case 'oldest':
        result.reverse();
        break;
      case 'price-low-high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
        break;
    }

    setFilteredProperties(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [filters, currentSort, allProperties]);

  const handleFilterChange = (newFilters: PropertyFilterValues) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      location: 'Lagos',
      datePosted: [],
      propertyTypes: [],
      bedrooms: [],
      features: [],
      priceFrom: '',
      priceTo: '',
      negotiable: false,
    });
  };

  const handleToggleFavorite = (propertyId: string) => {
    setFavorites(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  // Pagination
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <RegisteredNavbar 
        user={mockUser}
        notificationCount={3}
        messageCount={5}
      />
      
      <RegisteredBuyPageHeading
        totalProperties={filteredProperties.length}
        currentSort={currentSort}
        onSortChange={setCurrentSort}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
          {/* Filters Sidebar */}
          <div>
            <RegisteredPropertyFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleResetFilters}
            />
          </div>

          {/* Property Grid */}
          <div>
            <RegisteredPropertyGrid
              properties={paginatedProperties}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
