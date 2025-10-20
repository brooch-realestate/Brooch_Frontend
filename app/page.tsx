import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import FeaturedProperties from '@/components/landing/Featured-Properties';


export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProperties />
    </div>
  );
}
