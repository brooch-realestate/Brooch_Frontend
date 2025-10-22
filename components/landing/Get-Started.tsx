'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function GetStarted() {
    return (
        <section className="bg-accent-100 py-16 md:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Text Content */}
                    <div className="flex flex-col justify-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 mb-6">
                            Find Your Next Property Today
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 mb-8 max-w-xl">
                            Join thousands of Nigerians who trust Brooch for a simpler, safer property experience.
                        </p>
                        
                        <Link href="/signin">
                            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 w-fit">
                                Get Started
                                <Image 
                                    src="/left-arrow.svg"
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="ml-2 rotate-180 brightness-0 invert"
                                />
                            </Button>
                        </Link>
                    </div>

                    {/* House Image */}
                    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] order-first lg:order-last">
                        <Image 
                            src="/house-image-4.png"
                            alt="Modern House"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
