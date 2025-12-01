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
import SendMessageModal from '@/components/property-details/SendMessageModal';
import propertyDetailsData from '@/data/property-details.json';
import agentsData from '@/data/agents.json';

export default function PropertyDetailsPage() {
  const mockUser = {
    name: "Aramide Lawal",
    email: "aramide@example.com",
  };

  const property = propertyDetailsData[0];
  const agent = agentsData.find(a => a.id === property.agentId) || agentsData[0];
  
  const [isFavorite, setIsFavorite] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

  const handleShare = () => {
    console.log('Share property');
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleScheduleViewing = () => {
    console.log('Schedule viewing');
  };

  const handleSubmitReview = (rating: number, comment: string) => {
    console.log('Submit review:', { rating, comment });
  };

  const similarProperties = [
    {
      id: '2',
      title: 'Modern Apartment in Victoria Island',
      image: '/house-image-3.png',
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
      image: '/house-image-4.png',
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
      image: '/house-image2.png',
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
          <PropertyImageGallery
          images={property.images}
          hasVideo={property.hasVideo}
          propertyTitle={property.title}
          />

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
            <div>
              <PropertyDescription
              description={property.description}
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              area={property.area}
              areaUnit={property.areaUnit}
              />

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

              <KeyFeaturesAmenities
              keyFeatures={property.keyFeatures}
              amenities={property.amenities}
              />

              <CustomerReviews
              reviews={property.reviews}
              onSubmitReview={handleSubmitReview}
              />
            </div>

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

              <AgentDetails
                name={agent.name}
                image={agent.image}
                closedDeals={agent.closedDeals}
                phone={agent.phone}
                email={agent.email}
                onSendMessage={() => setIsMessageModalOpen(true)}
              />              <InspectionSchedule
              days={property.inspection.days}
              time={property.inspection.time}
              onSchedule={handleScheduleViewing}
              />

              <LocationMap
              propertyTitle={property.title}
              address={property.location.fullAddress}
              propertyImage={property.images[0]}
              />
            </div>
          </div>

          <SimilarProperties properties={similarProperties} />
        </div>
      </div>

      <SendMessageModal
        isOpen={isMessageModalOpen}
        onClose={() => setIsMessageModalOpen(false)}
        agent={{
          name: agent.name,
          image: agent.image,
          closedDeals: agent.closedDeals,
        }}
        propertyId={property.id}
        userFirstName={mockUser.name.split(' ')[0]}
        userLastName={mockUser.name.split(' ')[1]}
      />

      <Footer />
    </div>
  );
}
