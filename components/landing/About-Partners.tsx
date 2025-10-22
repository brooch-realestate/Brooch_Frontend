'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useState, useEffect } from 'react';

export default function AboutPartners() {
    const plugin = useRef(
        Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: false })
    );
    
    const [api, setApi] = useState<any>();
    const [current, setCurrent] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!api) return;

        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap() + 1);
        });
    }, [api]);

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
            name: "iTechHomes",
            description: "A forward-thinking developer integrating cutting-edge technology and smart automation into every home. delivering master-planned communities that blend design, sustainability, and lifestyle.",
            alt: "iTechHomes"
        },
        {
            logo: "/partner-02.svg",
            name: "Landmark Africa",
            description: "A leading real estate and property development company with a real estate portfolio of over 130,000sqm of mixed-use office, leisure and residential space for multinational and domestic companies in Nigeria.",
            alt: "Landmark Africa"
        },
        {
            logo: "/partner-03.svg",
            name: "Ace Real Estate",
            description: "Ace Real Estate is an award-winning and value-driven real estate development company with a tripartite value system that cut across service delivery, and customer satisfaction",
            alt: "Ace Real Estate"
        },
        {
            logo: "/partner-01.svg",
            name: "iTechHomes",
            description: "A forward-thinking developer integrating cutting-edge technology and smart automation into every home. delivering master-planned communities that blend design, sustainability, and lifestyle.",
            alt: "iTechHomes"
        },
        {
            logo: "/partner-02.svg",
            name: "Landmark Africa",
            description: "A leading real estate and property development company with a real estate portfolio of over 130,000sqm of mixed-use office, leisure and residential space for multinational and domestic companies in Nigeria.",
            alt: "Landmark Africa"
        },
        {
            logo: "/partner-03.svg",
            name: "Ace Real Estate",
            description: "Ace Real Estate is an award-winning and value-driven real estate development company with a tripartite value system that cut across service delivery, and customer satisfaction",
            alt: "Ace Real Estate"
        },
        {
            logo: "/partner-01.svg",
            name: "iTechHomes",
            description: "A forward-thinking developer integrating cutting-edge technology and smart automation into every home. delivering master-planned communities that blend design, sustainability, and lifestyle.",
            alt: "iTechHomes"
        },
        {
            logo: "/partner-02.svg",
            name: "Landmark Africa",
            description: "A leading real estate and property development company with a real estate portfolio of over 130,000sqm of mixed-use office, leisure and residential space for multinational and domestic companies in Nigeria.",
            alt: "Landmark Africa"
        },
        {
            logo: "/partner-03.svg",
            name: "Ace Real Estate",
            description: "Ace Real Estate is an award-winning and value-driven real estate development company with a tripartite value system that cut across service delivery, and customer satisfaction",
            alt: "Ace Real Estate"
        },
        {
            logo: "/partner-01.svg",
            name: "iTechHomes",
            description: "A forward-thinking developer integrating cutting-edge technology and smart automation into every home. delivering master-planned communities that blend design, sustainability, and lifestyle.",
            alt: "iTechHomes"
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
                                className="font-semibold !bg-white self-end py-6"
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
                    <p className="text-base md:text-lg text-gray-600 mb-12 md:mb-16">
                        Building with the best minds in real estate.
                    </p>
                    
                    <div className="relative">
                        <Carousel
                            opts={{
                                align: "start",
                                loop: true,
                            }}
                            plugins={[plugin.current]}
                            setApi={setApi}
                            className="w-full"
                        >
                            <CarouselContent className="-ml-4 md:-ml-6">
                                {partners.map((partner, index) => (
                                    <CarouselItem key={index} className="pl-4 md:pl-6 basis-full md:basis-1/2 lg:basis-1/3">
                                        <div className="bg-[#FAFAFA] rounded-2xl p-8 h-full flex flex-col border border-gray-100">
                                            {/* Partner Logo */}
                                            <div className="relative h-16 mb-8 flex items-center">
                                                <Image 
                                                    src={partner.logo} 
                                                    alt={partner.alt} 
                                                    width={200}
                                                    height={64}
                                                    className="h-12 w-auto object-contain"
                                                />
                                            </div>
                                            
                                            {/* Partner Name */}
                                            <h4 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4 text-left">
                                                {partner.name}
                                            </h4>

                                            {/* Description */}
                                            <p className="text-base text-gray-600 mb-8 flex-grow text-left leading-relaxed">
                                                {partner.description}
                                            </p>

                                            {/* Button */}
                                            <Button 
                                                variant="outline" 
                                                className="font-semibold !bg-white self-end py-6"
                                            >
                                                See Projects
                                                <Image 
                                                    src="/left-arrow.svg"
                                                    alt=""
                                                    width={16}
                                                    height={16}
                                                    className="ml-2 rotate-180"
                                                />
                                            </Button>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>

                        {/* Navigation Controls */}
                        <div className="flex items-center justify-between mt-8 md:mt-12">
                            {/* Pagination */}
                            <div className="text-lg font-medium text-gray-900">
                                {String(current).padStart(2, '0')} <span className="text-gray-400">of {String(count).padStart(2, '0')}</span>
                            </div>

                            {/* Navigation Buttons */}
                            <div className="flex gap-3">
                                <button
                                    onClick={() => api?.scrollPrev()}
                                    className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-all"
                                >
                                    <Image 
                                        src="/left-arrow.svg"
                                        alt="Previous"
                                        width={20}
                                        height={20}
                                    />
                                </button>
                                <button
                                    onClick={() => api?.scrollNext()}
                                    className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-all"
                                >
                                    <Image 
                                        src="/left-arrow.svg"
                                        alt="Next"
                                        width={20}
                                        height={20}
                                        className="rotate-180 brightness-0 invert"
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
