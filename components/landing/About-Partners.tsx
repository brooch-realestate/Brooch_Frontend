'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function AboutPartners() {
    const userTypes = [
        {
            image: "/property-seekers.png",
            title: "Property Seekers",
            description: "Find verified properties that match your needs and budget. Browse trusted listings, chat directly with owners or agents, and make confident decisions.",
            
            alt: "Property Seekers",
            buttonText: "See Properties"
        },
        {
            image: "/realtors&agents.png",
            title: "Realtors & Agents",
            description: "Showcase your properties or projects, manage listings, and reach genuine buyers faster. From single units to large developments, Brooch gives you the tools to sell smarter.",
            alt: "Realtors & Agents",
            buttonText: "List Property"
        },
        {
            image: "/owners&developers.png",
            title: "Owners & Developers",
            description: "Manage client portfolios, market your listings with ease, and build credibility through verified partnerships on Brooch.",
            alt: "Owners & Developers",
            buttonText: "Become an Agent"
        }
    ];

    const partners = [
        {
            logo: "/partner-01.svg",
            alt: "Partner 1"
        },
        {
            logo: "/partner-02.svg",
            alt: "Partner 2"
        },
        {
            logo: "/partner-03.svg",
            alt: "Partner 3"
        }
    ];

    return (
        <section className="bg-white py-16 md:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className=" mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
                        Who is Brooch For?
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 max-w-3xl">
                        We’ve made real estate simple — from search to closing, all on one trusted platform.                    </p>
                </div>

                {/* User Type Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
                    {userTypes.map((userType, index) => (
                        <div 
                            key={index}
                            className="bg-[#FAFAFA] rounded-2xl p-8 flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 min-h-[600px] md:min-h-[650px] lg:min-h-[680px]"
                        >
                            {/* Image */}
                            <div className="relative w-full h-56 md:h-64 mb-8">
                                <Image 
                                    src={userType.image} 
                                    alt={userType.alt} 
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            
                            {/* Title */}
                            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 text-left">
                                {userType.title}
                            </h3>

                            {/* Description */}
                            <p className="text-base md:text-lg text-gray-600 mb-8 flex-grow text-left leading-relaxed">
                                {userType.description}
                            </p>

                            {/* Button */}
                            <Button 
                                variant="outline" 
                                className="font-semibold bg-white self-end py-6"
                            >
                                {userType.buttonText}
                                <Image 
                                    src="/left-arrow.svg"
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="ml-2 rotate-180"
                                />
                            </Button>
                        </div>
                    ))}
                </div>

                {/* Partners Section */}
                <div className="text-center">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
                        Trusted Developer Partners
                    </h3>
                    <p className="text-base md:text-lg text-gray-600 mb-8 md:mb-12">
                        Building with the best mind in real estate
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 lg:gap-20">
                        {partners.map((partner, index) => (
                            <div 
                                key={index}
                                className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                            >
                                <Image 
                                    src={partner.logo} 
                                    alt={partner.alt} 
                                    width={180}
                                    height={80}
                                    className="h-16 w-auto"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
