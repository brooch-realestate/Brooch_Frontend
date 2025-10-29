
import Navbar from '@/components/landing/Navbar';
import ContactHeading from '@/components/unregistered-user/ContactHeading';
import ContactForm from '@/components/unregistered-user/ContactForm';
import Footer from '@/components/landing/Footer';

export default function ContactPage() {
	return (
		<div className="min-h-screen bg-gray-50">
			<Navbar />
			<ContactHeading />
			<ContactForm />
			<Footer />
		</div>
	);
}

