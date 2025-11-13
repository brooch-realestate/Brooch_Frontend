import Navbar from "@/components/landing/Navbar";
import PageHeading from "@/components/common/PageHeading";
import HowItWorks from "@/components/unregistered-user/HowItWorks";
import FaqPreview from "@/components/unregistered-user/FaqPreview";
import Footer from "@/components/landing/Footer";

export default function ListPropertyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHeading
        title="List Your Property on brooch"
        subtitle="Join Nigeria's most trusted real estate marketplace. Create an account today and start listing your property in just a few steps."
      />
      <HowItWorks />
      <FaqPreview />
      <Footer />
    </div>
  );
}
