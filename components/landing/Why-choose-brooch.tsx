import Image from "next/image"


export default function WhyChooseBrooch() {
    const features = [
        {
            icon: "/villa-icon.svg",
            title: "Verified Listing",
            alt: "Verified Listing Icon"
        },
        {
            icon: "/search-list-02.svg",
            title: "Easy Search and Filters",
            alt: "Easy Search and Filters Icon"
        },
        {
            icon: "/bubble-chat.svg",
            title: "Direct Communication",
            alt: "Direct Communication Icon"
        },
        {
            icon: "/villa-icon.svg",
            title: "Tools For Owners and Developers",
            alt: "Tools For Owners and Developers Icon"
        }
    ];

    return (
        <section className="bg-[#FAFAFA] py-16 md:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
                        Why Choose Brooch?
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
                        Explore top listings handpicked for you — verified and ready to move in.
                    </p>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {features.map((feature, index) => (
                        <div 
                            key={index}
                            className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Icon with circular background */}
                            <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mb-6">
                                <Image 
                                    src={feature.icon} 
                                    alt={feature.alt} 
                                    width={40} 
                                    height={40}
                                    className="w-10 h-10"
                                />
                            </div>
                            
                            {/* Title */}
                            <h3 className="text-lg font-semibold text-gray-900">
                                {feature.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}