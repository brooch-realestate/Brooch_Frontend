'use client';

import RegisteredNavbar from '@/components/registered-user/RegisteredNavbar';
import Footer from '@/components/landing/Footer';

export default function PropertyDetailsPage() {
  // TODO: Replace with actual user data from Auth.js session
  const mockUser = {
    name: "Aramide Lawal",
    email: "aramide@example.com",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <RegisteredNavbar 
        user={mockUser}
        notificationCount={3}
        messageCount={5}
      />
      
      {/* Main Content - We'll build this together */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900">Property Details</h1>
        <p className="text-gray-600 mt-2">Content coming soon...</p>
      </div>

      <Footer />
    </div>
  );
}
