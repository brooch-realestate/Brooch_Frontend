import RegisteredNavbar from '@/components/registered-user/RegisteredNavbar';
import Footer from '@/components/landing/Footer';

export default function RegisteredUserRentPage() {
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
      {/* Page content will go here */}
      <Footer />
    </div>
  );
}
