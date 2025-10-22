'use client';

import Image from 'next/image';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef, useState, useEffect } from 'react';
import testimonials from '@/data/testimonials.json';

export default function CommunityStories() {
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

    return (
        <section className="bg-primary relative overflow-hidden py-16 md:py-20 lg:py-24">
            {/* Decorative Brooch Text */}
            <div className="absolute bottom-4 md:-bottom-12 lg:-bottom-16 left-0 right-0 w-full flex justify-center opacity-20 pointer-events-none">
                <h2 className="text-[180px] sm:text-[240px] md:text-[320px] lg:text-[400px] xl:text-[480px] font-bold text-primary-300 whitespace-nowrap tracking-wider">
                    Brooch
                </h2>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4">
                        Stories from Our Community
                    </h2>
                    <p className="text-base md:text-lg text-white/90 max-w-3xl mx-auto">
                        From first-time renters to experienced developers, here's how people use Brooch to make real estate simple and secure.
                    </p>
                </div>

                {/* Testimonial Carousel */}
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
                        <CarouselContent>
                            {testimonials.map((testimonial) => (
                                <CarouselItem key={testimonial.id}>
                                    <div className="bg-primary-900/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16">
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                            {/* Image */}
                                            <div className="relative w-full aspect-square max-w-md mx-auto lg:mx-0">
                                                <Image 
                                                    src={testimonial.image} 
                                                    alt={testimonial.name} 
                                                    fill
                                                    className="object-cover rounded-2xl"
                                                />
                                            </div>

                                            {/* Testimonial Content */}
                                            <div className="flex flex-col justify-center">
                                                <p className="text-lg md:text-xl lg:text-2xl text-white leading-relaxed mb-8">
                                                    {testimonial.testimonial}
                                                </p>
                                                <p className="text-lg md:text-xl font-semibold text-tertiary-500">
                                                    {testimonial.name}, {testimonial.role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>

                    {/* Navigation Controls */}
                    <div className="flex items-center justify-between mt-8 md:mt-12">
                        {/* Pagination */}
                        <div className="text-lg font-medium text-white">
                            {String(current).padStart(2, '0')} <span className="text-white/60">of {String(count).padStart(2, '0')}</span>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={() => api?.scrollPrev()}
                                className="w-12 h-12 rounded-full border-2 border-white/50 bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all backdrop-blur-sm"
                            >
                                <Image 
                                    src="/left-arrow.svg"
                                    alt="Previous"
                                    width={20}
                                    height={20}
                                    className="brightness-0 invert"
                                />
                            </button>
                            <button
                                onClick={() => api?.scrollNext()}
                                className="w-12 h-12 rounded-full bg-tertiary-500 flex items-center justify-center hover:bg-tertiary/90 transition-all"
                            >
                                <Image 
                                    src="/left-arrow.svg"
                                    alt="Next"
                                    width={20}
                                    height={20}
                                    className="rotate-180"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
