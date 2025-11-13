import Navbar from "@/components/landing/Navbar";
import PageHeading from "@/components/common/PageHeading";
import Footer from "@/components/landing/Footer";
import TermsContent from "@/components/unregistered-user/TermsContent";

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <PageHeading
        title="Terms & Conditions"
        subtitle="Understand the rules and guidelines that ensure a safe and transparent experience on Brooch."
      />
      <TermsContent />
      <Footer />
    </div>
  );
}
