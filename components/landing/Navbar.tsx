'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image 
                src="/Brooch logo.png" 
                alt="Brooch Logo" 
                width={120} 
                height={40}
                className="h-10 md:h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation Links - Center */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/buy" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Buy
            </Link>
            <Link 
              href="/rent" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Rent
            </Link>
            <Link 
              href="/list" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              List
            </Link>
            <Link 
              href="/services" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Services
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              href="/login" 
              className="text-gray-700 hover:text-primary-500 font-medium transition-colors"
            >
              Login
            </Link>
            <Link 
              href="/user-type" 
              className="bg-primary-500 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary-500 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link 
              href="/buy" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Buy
            </Link>
            <Link 
              href="/rent" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Rent
            </Link>
            <Link 
              href="/list" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              List
            </Link>
            <Link 
              href="/services" 
              className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link>
            <div className="pt-4 space-y-2 border-t border-gray-200">
              <Link 
                href="/login" 
                className="block px-3 py-2 text-gray-700 hover:text-primary-500 hover:bg-gray-50 rounded-md font-medium transition-colors text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Login
              </Link>
              <Link 
                href="/user-type" 
                className="block bg-primary-500 text-white px-3 py-2.5 rounded-lg font-medium hover:bg-primary-700 transition-colors text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
