import Navbar from '@/components/landing/Navbar';
import BuyPageHeading from '@/components/unregistered-user/BuyPageHeading';
import BuyPropertyListing from '@/components/unregistered-user/BuyPropertyListing';
import Footer from '@/components/landing/Footer';

export default function UnregisteredUserBuyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <BuyPageHeading />
      <BuyPropertyListing />
      <Footer />
    </div>
  );
}
