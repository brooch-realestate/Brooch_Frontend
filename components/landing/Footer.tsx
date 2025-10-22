'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-200">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <div className="flex flex-col lg:flex-row justify-between gap-12">
                    {/* Newsletter Section */}
                    <div className="lg:max-w-md">
                        <Link href="/" className="inline-block mb-6">
                            <Image 
                                src="/Brooch logo.png"
                                alt="Brooch"
                                width={120}
                                height={40}
                                className="h-15 w-auto"
                            />
                        </Link>
                        <h3 className="text-2xl font-semibold text-primary mb-3">
                            Join our newsletter
                        </h3>
                        <p className="text-sm text-gray-600 mb-6">
                            No spam mails, Just the best offers and updates from us sent directly to your mail inbox
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Enter Your Email"
                                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                            />
                            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold py-6 px-6">
                                Subscribe
                                <Image 
                                    src="/left-arrow.svg"
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="ml-2 rotate-180 brightness-0 invert"
                                />
                            </Button>
                        </div>
                    </div>

                    {/* Links Section */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
                        {/* Home Links */}
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-6">
                                Home
                            </h4>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="#" className="text-gray-600 hover:text-primary transition-colors">
                                        Hero Section
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 hover:text-primary transition-colors">
                                        Features
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 hover:text-primary transition-colors">
                                        Properties
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 hover:text-primary transition-colors">
                                        Testimonials
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="text-gray-600 hover:text-primary transition-colors">
                                        FAQ's
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Services Links */}
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-6">
                                Services
                            </h4>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="/buy" className="text-gray-600 hover:text-primary transition-colors">
                                        Buy
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/sell" className="text-gray-600 hover:text-primary transition-colors">
                                        Sell
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/rent" className="text-gray-600 hover:text-primary transition-colors">
                                        Rent
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Us Links */}
                        <div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-6">
                                Contact Us
                            </h4>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="/contact" className="text-gray-600 hover:text-primary transition-colors">
                                        Contact Form
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/offices" className="text-gray-600 hover:text-primary transition-colors">
                                        Our Offices
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Copyright */}
                        <p className="text-gray-600 text-sm">
                            @{currentYear} Brooch. All Rights Reserved.
                        </p>

                        {/* Terms Link */}
                        <Link href="/terms" className="text-gray-600 hover:text-primary transition-colors text-sm">
                            Terms & Conditions
                        </Link>

                        {/* Social Media Icons */}
                        <div className="flex items-center gap-4">
                            <Link href="#" className="hover:opacity-70 transition-opacity">
                                <Image 
                                    src="/facebook-icon.svg"
                                    alt="Facebook"
                                    width={24}
                                    height={24}
                                />
                            </Link>
                            <Link href="#" className="hover:opacity-70 transition-opacity">
                                <Image 
                                    src="/Linkedin-icon.svg"
                                    alt="LinkedIn"
                                    width={24}
                                    height={24}
                                />
                            </Link>
                            <Link href="#" className="hover:opacity-70 transition-opacity">
                                <Image 
                                    src="/X-icon.svg"
                                    alt="X (Twitter)"
                                    width={24}
                                    height={24}
                                />
                            </Link>
                            <Link href="#" className="hover:opacity-70 transition-opacity">
                                <Image 
                                    src="/youtube-icon.svg"
                                    alt="YouTube"
                                    width={24}
                                    height={24}
                                />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
