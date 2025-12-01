'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import RegisteredNavbar from '@/components/registered-user/RegisteredNavbar';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import FormInput from '@/components/forms/FormInput';
import FormSelect from '@/components/forms/FormSelect';
import FormTextarea from '@/components/forms/FormTextarea';
import FormCheckbox from '@/components/forms/FormCheckbox';
import FileUpload from '@/components/forms/FileUpload';
import SuccessModal from '@/components/modals/SuccessModal';

// Property Type options from existing data
const propertyTypeOptions = [
  { value: 'Villa', label: 'Villa' },
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Duplex', label: 'Duplex' },
  { value: 'House', label: 'House' },
  { value: 'Penthouse', label: 'Penthouse' },
  { value: 'Townhouse', label: 'Townhouse' },
];

const propertyStatusOptions = [
  { value: 'For Sale', label: 'For Sale' },
  { value: 'For Rent', label: 'For Rent' },
  { value: 'For Lease', label: 'For Lease' },
];

const unitTypeOptions = [
  { value: 'Studio', label: 'Studio' },
  { value: '1 Bedroom', label: '1 Bedroom' },
  { value: '2 Bedrooms', label: '2 Bedrooms' },
  { value: '3 Bedrooms', label: '3 Bedrooms' },
  { value: '4 Bedrooms', label: '4 Bedrooms' },
  { value: '5+ Bedrooms', label: '5+ Bedrooms' },
  { value: 'Penthouse', label: 'Penthouse' },
];

const stateOptions = [
  { value: 'Lagos', label: 'Lagos' },
  { value: 'Abuja', label: 'Abuja' },
  { value: 'Port Harcourt', label: 'Port Harcourt' },
  { value: 'Ibadan', label: 'Ibadan' },
  { value: 'Kano', label: 'Kano' },
  { value: 'Enugu', label: 'Enugu' },
];

interface FormData {
  propertyTitle: string;
  propertyType: string;
  propertyStatus: string;
  price: string;
  unitType: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  bedrooms: string;
  bathrooms: string;
  squareFeet: string;
  description: string;
  amenities: {
    airConditioning: boolean;
    garden: boolean;
    swimmingPool: boolean;
    securitySystem: boolean;
    garage: boolean;
    furnished: boolean;
  };
}

export default function ListPropertyPage() {
  const router = useRouter();
  
  // TODO: Replace with actual authentication check
  // For now, we'll simulate with a state. In production, use Auth.js or similar
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check - replace with real auth logic
    const checkAuth = () => {
      // Check if user is logged in (mock)
      const userSession = localStorage.getItem('userSession');
      setIsAuthenticated(!!userSession);
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const [formData, setFormData] = useState<FormData>({
    propertyTitle: '',
    propertyType: '',
    propertyStatus: '',
    price: '',
    unitType: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    description: '',
    amenities: {
      airConditioning: false,
      garden: false,
      swimmingPool: false,
      securitySystem: false,
      garage: false,
      furnished: false,
    },
  });

  const [images, setImages] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      amenities: {
        ...prev.amenities,
        [name]: checked,
      },
    }));
  };

  const handleRedirectToLogin = () => {
    // Save form data to sessionStorage before redirecting
    sessionStorage.setItem('pendingPropertyListing', JSON.stringify({
      ...formData,
      images: images.map(f => f.name),
      videos: videos.map(f => f.name),
    }));

    // Redirect to login with return URL
    router.push('/login?returnTo=/list-property&action=list-property');
  };

  const handleSaveDraft = async () => {
    if (!isAuthenticated) {
      handleRedirectToLogin();
      return;
    }

    setIsSubmitting(true);
    try {
      // Save to localStorage for draft functionality
      localStorage.setItem('propertyDraft', JSON.stringify({
        ...formData,
        images: images.map(f => f.name),
        videos: videos.map(f => f.name),
        savedAt: new Date().toISOString(),
      }));

      alert('Draft saved successfully!');
    } catch (error) {
      console.error('Error saving draft:', error);
      alert('Failed to save draft');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      handleRedirectToLogin();
      return;
    }

    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const submitData = new FormData();
      
      // Append all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (key === 'amenities') {
          submitData.append(key, JSON.stringify(value));
        } else {
          submitData.append(key, value as string);
        }
      });

      // Append files
      images.forEach((file) => {
        submitData.append('images', file);
      });
      videos.forEach((file) => {
        submitData.append('videos', file);
      });

      const response = await fetch('/api/properties', {
        method: 'POST',
        body: submitData,
      });

      if (response.ok) {
        // Clear draft from localStorage
        localStorage.removeItem('propertyDraft');
        
        // Show success modal
        setShowSuccessModal(true);
        
        // Reset form
        setFormData({
          propertyTitle: '',
          propertyType: '',
          propertyStatus: '',
          price: '',
          unitType: '',
          address: '',
          city: '',
          state: '',
          zipCode: '',
          bedrooms: '',
          bathrooms: '',
          squareFeet: '',
          description: '',
          amenities: {
            airConditioning: false,
            garden: false,
            swimmingPool: false,
            securitySystem: false,
            garage: false,
            furnished: false,
          },
        });
        setImages([]);
        setVideos([]);
      } else {
        alert('Failed to submit property. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting property:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Load draft on component mount
  useState(() => {
    const draft = localStorage.getItem('propertyDraft');
    if (draft) {
      try {
        const parsedDraft = JSON.parse(draft);
        const { images: _, videos: __, savedAt: ___, ...draftData } = parsedDraft;
        setFormData(draftData);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  });

  const mockUser = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '/Ade.png',
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {isAuthenticated ? (
        <RegisteredNavbar user={mockUser} messageCount={2} />
      ) : (
        <Navbar />
      )}

      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Upload New Property
            </h1>
            <p className="text-gray-600">
              Fill in the details below to list a new property on the platform
            </p>
          </div>

          {/* Login Notice for Non-authenticated Users */}
          {!isAuthenticated && (
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-primary-700">
                <strong>Note:</strong> You need to login or create an account to submit a property listing. Your form data will be saved.
              </p>
            </div>
          )}

          <form onSubmit={handlePublish} className="space-y-8">
            {/* Basic Information */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Basic Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Property Title"
                  name="propertyTitle"
                  placeholder="e.g Modern villa with ocean view"
                  value={formData.propertyTitle}
                  onChange={handleInputChange}
                  required
                />

                <FormSelect
                  label="Property Type"
                  name="propertyType"
                  placeholder="Select type"
                  value={formData.propertyType}
                  onChange={handleInputChange}
                  options={propertyTypeOptions}
                  required
                />

                <FormSelect
                  label="Property Status"
                  name="propertyStatus"
                  placeholder="For Sale"
                  value={formData.propertyStatus}
                  onChange={handleInputChange}
                  options={propertyStatusOptions}
                  required
                />

                <FormInput
                  label="Price"
                  name="price"
                  type="number"
                  placeholder="Enter Price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />

                <div className="md:col-span-2">
                  <FormSelect
                    label="Unit Type"
                    name="unitType"
                    placeholder="Select Option"
                    value={formData.unitType}
                    onChange={handleInputChange}
                    options={unitTypeOptions}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Location</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Address"
                  name="address"
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />

                <FormInput
                  label="City"
                  name="city"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />

                <FormSelect
                  label="State"
                  name="state"
                  placeholder="Lagos"
                  value={formData.state}
                  onChange={handleInputChange}
                  options={stateOptions}
                  required
                />

                <FormInput
                  label="ZIP Code"
                  name="zipCode"
                  placeholder="Enter ZIP code"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Property Details */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Property Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <FormInput
                  label="Number of Bedrooms"
                  name="bedrooms"
                  type="number"
                  placeholder="e.g 3"
                  value={formData.bedrooms}
                  onChange={handleInputChange}
                  required
                />

                <FormInput
                  label="Number of Bathrooms"
                  name="bathrooms"
                  type="number"
                  placeholder="e.g 3"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  required
                />

                <FormInput
                  label="Total Square Feet"
                  name="squareFeet"
                  type="number"
                  placeholder="e.g 2500 square feet"
                  value={formData.squareFeet}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <FormTextarea
                label="Description"
                name="description"
                placeholder="Describe the property..."
                value={formData.description}
                onChange={handleInputChange}
                rows={6}
                required
              />
            </div>

            {/* Images */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <FileUpload
                label="Images"
                accept="image/jpeg,image/png,image/jpg"
                multiple
                maxSizeMB={10}
                onFilesChange={setImages}
                files={images}
                type="image"
              />
            </div>

            {/* Video */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <FileUpload
                label="Video"
                accept="video/mp4,video/mpeg,video/quicktime"
                multiple={false}
                maxSizeMB={10}
                onFilesChange={setVideos}
                files={videos}
                type="video"
              />
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Amenities</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormCheckbox
                  label="Air Conditioning"
                  name="airConditioning"
                  checked={formData.amenities.airConditioning}
                  onChange={handleCheckboxChange}
                />
                <FormCheckbox
                  label="Swimming Pool"
                  name="swimmingPool"
                  checked={formData.amenities.swimmingPool}
                  onChange={handleCheckboxChange}
                />
                <FormCheckbox
                  label="Garage"
                  name="garage"
                  checked={formData.amenities.garage}
                  onChange={handleCheckboxChange}
                />
                <FormCheckbox
                  label="Garden"
                  name="garden"
                  checked={formData.amenities.garden}
                  onChange={handleCheckboxChange}
                />
                <FormCheckbox
                  label="Security System"
                  name="securitySystem"
                  checked={formData.amenities.securitySystem}
                  onChange={handleCheckboxChange}
                />
                <FormCheckbox
                  label="Furnished"
                  name="furnished"
                  checked={formData.amenities.furnished}
                  onChange={handleCheckboxChange}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  disabled={isSubmitting}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Save as Draft
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Publishing...' : 'Publish Property'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Submission Successful!"
        message="The listed property will be reviewed and submitted shortly."
      />
    </>
  );
}
