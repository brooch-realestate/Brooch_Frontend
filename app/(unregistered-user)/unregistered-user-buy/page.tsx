import Navbar from '@/components/landing/Navbar';
import BuyPageHeading from '@/components/unregistered-user/BuyPageHeading';
import BuyPropertyListing from '@/components/unregistered-user/BuyPropertyListing';

export default function UnregisteredUserBuyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <BuyPageHeading />
      <BuyPropertyListing />
    </div>
  );
}
