'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UserTypePage() {
  const [selectedUserType, setSelectedUserType] = useState<string>('');
  const router = useRouter();

  // Custom handler for click/unclick functionality
  const handleUserTypeSelection = (userType: string) => {
    // If the clicked option is already selected, unselect it
    if (selectedUserType === userType) {
      setSelectedUserType('');
    } else {
      // Otherwise, select the new option
      setSelectedUserType(userType);
    }
  };

  const handleNext = () => {
    if (selectedUserType) {
      router.push(`/account-creation?type=${selectedUserType}`);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="text-left mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Who are you?
        </h1>
        <p className="text-gray-600">
          Before we begin we need some small details.
        </p>
      </div>

      {/* User Type Options */}
      <div className="space-y-4 mb-8">
        <div 
          className="w-full block cursor-pointer"
          onClick={() => handleUserTypeSelection('buyer')}
        >
          <div className={`w-full p-6 border-2 rounded-xl transition-all ${
            selectedUserType === 'buyer' 
              ? 'border-primary-500 bg-primary-50' 
              : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  selectedUserType === 'buyer' 
                    ? 'bg-primary-200' 
                    : 'bg-tertiary-100'
                }`}>
                  <Image 
                    src="/user-type-icon1.svg" 
                    alt="Property Icon" 
                    width={24} 
                    height={24}
                    className="w-6 h-6"
                  />
                </div>
                <div className="text-left">
                  <h3 className={`text-lg font-semibold transition-colors ${
                    selectedUserType === 'buyer' 
                      ? 'text-primary-700' 
                      : 'text-gray-800'
                  }`}>
                    I'm looking for property
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Browse, search homes, apartments, and lands you love.
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedUserType === 'buyer' 
                    ? 'border-primary-500 bg-primary-500' 
                    : 'border-gray-300'
                }`}>
                  {selectedUserType === 'buyer' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div 
          className="w-full block cursor-pointer"
          onClick={() => handleUserTypeSelection('seller')}
        >
          <div className={`w-full p-6 border-2 rounded-xl transition-all ${
            selectedUserType === 'seller' 
              ? 'border-secondary-500 bg-secondary-50' 
              : 'border-gray-200 hover:border-secondary-300 hover:bg-secondary-25'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  selectedUserType === 'seller' 
                    ? 'bg-secondary-200' 
                    : 'bg-secondary-100'
                }`}>
                  <span className="text-2xl">🏘️</span>
                </div>
                <div className="text-left">
                  <h3 className={`text-lg font-semibold transition-colors ${
                    selectedUserType === 'seller' 
                      ? 'text-secondary-700' 
                      : 'text-gray-800'
                  }`}>
                    Property Seller
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Ready to sell your property
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedUserType === 'seller' 
                    ? 'border-secondary-500 bg-secondary-500' 
                    : 'border-gray-300'
                }`}>
                  {selectedUserType === 'seller' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div 
          className="w-full block cursor-pointer"
          onClick={() => handleUserTypeSelection('agent')}
        >
          <div className={`w-full p-6 border-2 rounded-xl transition-all ${
            selectedUserType === 'agent' 
              ? 'border-tertiary-500 bg-tertiary-50' 
              : 'border-gray-200 hover:border-tertiary-300 hover:bg-tertiary-25'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  selectedUserType === 'agent' 
                    ? 'bg-tertiary-200' 
                    : 'bg-tertiary-100'
                }`}>
                  <span className="text-2xl">👔</span>
                </div>
                <div className="text-left">
                  <h3 className={`text-lg font-semibold transition-colors ${
                    selectedUserType === 'agent' 
                      ? 'text-tertiary-700' 
                      : 'text-gray-800'
                  }`}>
                    Real Estate Agent
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Professional real estate services
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedUserType === 'agent' 
                    ? 'border-tertiary-500 bg-tertiary-500' 
                    : 'border-gray-300'
                }`}>
                  {selectedUserType === 'agent' && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="mb-8">
        <button
          onClick={handleNext}
          disabled={!selectedUserType}
          className={`w-full py-3 px-6 rounded-xl font-semibold transition-all ${
            selectedUserType
              ? 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-4 focus:ring-primary-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Next
        </button>
      </div>

      {/* Footer */}
      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-primary-500 font-medium hover:text-primary-700">
            Sign in
          </Link>
        </p>
      </div>
    </>
  );
}
