import Navbar from '@/components/landing/Navbar';
import RentPageHeading from '@/components/unregistered-user/RentPageHeading';
import RentPropertyListing from '@/components/unregistered-user/RentPropertyListing';
import Footer from '@/components/landing/Footer';

export default function UnregisteredUserRentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <RentPageHeading />
      <RentPropertyListing />
      <Footer />
    </div>
  );
}
