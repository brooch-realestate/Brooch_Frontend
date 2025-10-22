import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import FeaturedProperties from '@/components/landing/Featured-Properties';
import WhyChooseBrooch from '@/components/landing/Why-choose-brooch';
import AboutPartners from '@/components/landing/About-Partners';
import Questions from '@/components/landing/Questions';
import CommunityStories from '@/components/landing/Community-Stories';


export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <WhyChooseBrooch />
      <AboutPartners />
      <Questions />
      <CommunityStories />
    </div>
  );
}
