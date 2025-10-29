import Navbar from "@/components/landing/Navbar";
import FaqHeading from '@/components/unregistered-user/FaqHeading';
import FaqGrid from '@/components/unregistered-user/FaqGrid';
import Footer from '@/components/landing/Footer';

export default function FaqsPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <FaqHeading />
            <FaqGrid />
            <Footer />
        </div>
    );
}