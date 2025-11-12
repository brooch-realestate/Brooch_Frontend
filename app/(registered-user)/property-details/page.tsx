'use client';

import { useState } from 'react';
import RegisteredNavbar from '@/components/registered-user/RegisteredNavbar';
import Footer from '@/components/landing/Footer';
import PropertyDetailsHeader from '@/components/property-details/PropertyDetailsHeader';
import PropertyImageGallery from '@/components/property-details/PropertyImageGallery';
import PropertyDescription from '@/components/property-details/PropertyDescription';
import PropertyDetails from '@/components/property-details/PropertyDetails';
import PropertyInfoCard from '@/components/property-details/PropertyInfoCard';
import AgentDetails from '@/components/property-details/AgentDetails';
import KeyFeaturesAmenities from '@/components/property-details/KeyFeaturesAmenities';
import InspectionSchedule from '@/components/property-details/InspectionSchedule';
import LocationMap from '@/components/property-details/LocationMap';
import CustomerReviews from '@/components/property-details/CustomerReviews';
import SimilarProperties from '@/components/property-details/SimilarProperties';
import propertyDetailsData from '@/data/property-details.json';

export default function PropertyDetailsPage() {
  // TODO: Replace with actual user data from Auth.js session
  const mockUser = {
    name: "Aramide Lawal",
    email: "aramide@example.com",
  };

  // TODO: Get property ID from URL params and fetch specific property
  const property = propertyDetailsData[0];
  
  const [isFavorite, setIsFavorite] = useState(false);

  const handleShare = () => {
    // TODO: Implement share functionality
    console.log('Share property');
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleScheduleViewing = () => {
    // TODO: Implement schedule viewing functionality
    console.log('Schedule viewing');
  };

  const handleSubmitReview = (rating: number, comment: string) => {
    // TODO: Implement review submission
    console.log('Submit review:', { rating, comment });
  };

  // Mock similar properties (reusing same data for demo)
  const similarProperties = [
    {
      id: '2',
      title: 'Modern Apartment in Victoria Island',
      image: '/property-2.jpg',
      price: 45000000,
      currency: 'NGN',
      location: 'Victoria Island, Lagos',
      bedrooms: 3,
      bathrooms: 2,
      area: 1800,
      listingType: 'For Sale',
    },
    {
      id: '3',
      title: 'Luxury Villa in Ikoyi',
      image: '/property-3.jpg',
      price: 85000000,
      currency: 'NGN',
      location: 'Ikoyi, Lagos',
      bedrooms: 5,
      bathrooms: 4,
      area: 3500,
      listingType: 'For Sale',
    },
    {
      id: '4',
      title: 'Cozy Flat in Lekki Phase 2',
      image: '/property-4.jpg',
      price: 28000000,
      currency: 'NGN',
      location: 'Lekki Phase 2, Lagos',
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      listingType: 'For Sale',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <RegisteredNavbar 
        user={mockUser}
        notificationCount={3}
        messageCount={5}
      />
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <PropertyDetailsHeader
          title={property.title}
          category={property.category}
          location={{
            city: property.location.city,
            state: property.location.state,
          }}
          rating={property.rating}
          totalReviews={property.totalReviews}
          onShare={handleShare}
          onToggleFavorite={handleToggleFavorite}
          isFavorite={isFavorite}
        />
          <div className='border p-4 rounded-lg bg-white'>
        {/* Image Gallery */}
        <PropertyImageGallery
          images={property.images}
          hasVideo={property.hasVideo}
          propertyTitle={property.title}
        />

        {/* Two Column Layout: 60% Left | 33% Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
          {/* Left Column - 60% */}
          <div>
            {/* Description */}
            <PropertyDescription
              description={property.description}
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              area={property.area}
              areaUnit={property.areaUnit}
            />

            {/* Details Section */}
            <PropertyDetails
              propertyType={property.propertyType || property.category}
              furnishing={property.furnishing || 'Not specified'}
              costPerSqFt={property.pricePerSqFt}
              currency={property.currency}
              developer={property.developer || 'Not specified'}
              saleOrRent={property.listingType}
              listingDate={property.listingDate || 'Not specified'}
              floorSize={property.floorSize || property.area}
              floorSizeUnit={property.floorSizeUnit || property.areaUnit}
              totalUnits={property.totalUnits || 1}
              tenant={property.tenant || 'N/A'}
              top={property.top || 'N/A'}
              tenure={property.tenure || 'N/A'}
              listingId={property.listingId || property.id}
            />

            {/* Key Features & Amenities - Single Column */}
            <KeyFeaturesAmenities
              keyFeatures={property.keyFeatures}
              amenities={property.amenities}
            />

            {/* Customer Reviews */}
            <CustomerReviews
              reviews={property.reviews}
              onSubmitReview={handleSubmitReview}
            />

            {/* Similar Properties */}
            <SimilarProperties properties={similarProperties} />
          </div>

          {/* Right Column - Info Card & Agent Details & Inspection & Map */}
          <div>
            <PropertyInfoCard
              title={property.title}
              listingType={property.listingType}
              rating={property.rating}
              detailReviews={property.detailReviews}
              fullAddress={property.location.fullAddress}
              price={property.price}
              pricePerSqFt={property.pricePerSqFt}
              currency={property.currency}
            />

            {/* Agent Details */}
            <AgentDetails
              name="Ade Johnson"
              image="/agent-avatar.jpg"
              closedDeals={5}
              phone="(+234) 801 123 4567"
              email="adejohnson@gmail.com"
            />

            {/* Inspection Schedule */}
            <InspectionSchedule
              days={property.inspection.days}
              time={property.inspection.time}
              onSchedule={handleScheduleViewing}
            />

            {/* Location Map */}
            <LocationMap
              propertyTitle={property.title}
              address={property.location.fullAddress}
              propertyImage={property.images[0]}
            />
          </div>
        </div>
      </div>
              </div>
      <Footer />
    </div>
  );
}
