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
              ? 'border-primary-500 bg-primary-50' 
              : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  selectedUserType === 'seller' 
                    ? 'bg-primary-200' 
                    : 'bg-tertiary-100'
                }`}>
                  <Image 
                    src="/user-type-icon2.svg" 
                    alt="Property Icon" 
                    width={24} 
                    height={24}
                    className="w-6 h-6"
                  />
                </div>
                <div className="text-left">
                  <h3 className={`text-lg font-semibold transition-colors ${
                    selectedUserType === 'seller' 
                      ? 'text-primary-700' 
                      : 'text-gray-800'
                  }`}>
                    I want to list my property
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Sell or rent your property to interested buyers or tenants.
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedUserType === 'seller' 
                    ? 'border-primary-500 bg-primary-500' 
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
          onClick={() => handleUserTypeSelection('developer')}
        >
          <div className={`w-full p-6 border-2 rounded-xl transition-all ${
            selectedUserType === 'developer' 
              ? 'border-primary-500 bg-primary-50' 
              : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  selectedUserType === 'developer' 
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
                    selectedUserType === 'developer' 
                      ? 'text-primary-700' 
                      : 'text-gray-800'
                  }`}>
                    I am a developer 
                  </h3>
                  <p className="text-gray-600 text-sm">
                   Manage multiple projects, agents, & track performance.
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedUserType === 'developer' 
                    ? 'border-primary-500 bg-primary-500' 
                    : 'border-gray-300'
                }`}>
                  {selectedUserType === 'developer' && (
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
              ? 'border-primary-500 bg-primary-50' 
              : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  selectedUserType === 'agent' 
                    ? 'bg-primary-200' 
                    : 'bg-tertiary-100'
                }`}>
                  <Image 
                    src="/user-type-icon3.svg" 
                    alt="Property Icon" 
                    width={24} 
                    height={24}
                    className="w-6 h-6"
                  />
                </div>
                <div className="text-left">
                  <h3 className={`text-lg font-semibold transition-colors ${
                    selectedUserType === 'agent' 
                      ? 'text-primary-700' 
                      : 'text-gray-800'
                  }`}>
                    I am a realtor / agent
                  </h3>
                  <p className="text-gray-600 text-sm">
                   List and manage properties for your clients
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedUserType === 'agent' 
                    ? 'border-primary-500 bg-primary-500' 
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
          By continuing you accept our{' '}
          <Link href="/terms&condition" className="text-primary-500 font-medium hover:text-primary-700 underline">
            Terms and Conditions
          </Link>
        </p>
      </div>
    </>
  );
}
