'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import faqs from '@/data/faqs.json';

export default function Questions() {
    return (
        <section className="bg-[#F9F9F9] py-16 md:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-12 md:mb-16 gap-6">
                    <div className="flex-1">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
                            Got Questions? We've Got Answers
                        </h2>
                        <p className="text-base md:text-lg text-gray-600 max-w-2xl">
                            Here are some of the most common things people ask before getting started on Brooch.
                        </p>
                    </div>
                    
                    {/* View All Button */}
                    <Link href="/faqs">
                        <Button className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 whitespace-nowrap">
                            View All FAQ's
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

                {/* FAQ Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {faqs.map((faq) => (
                        <div 
                            key={faq.id}
                            className="bg-white rounded-2xl px-8 py-10 shadow-sm hover:shadow-md transition-shadow"
                        >
                            {/* Question */}
                            <h3 className="text-xl md:text-2xl font-semibold text-primary mb-4">
                                {faq.question}
                            </h3>

                            {/* Answer */}
                            <p className="text-base text-gray-600 leading-relaxed">
                                {faq.answer}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
