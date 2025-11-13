import Link from "next/link";
import Image from "next/image";

const steps = [
  {
    id: 1,
    title: "Create an Account",
    description:
      "Sign up as a property owner or developer and verify your email. It only takes a few minutes to get started.",
    image: "/create_account.png",
    link: "/account-creation",
  },
  {
    id: 2,
    title: "Add & Verify Your Property",
    description:
      "Enter property details — type, location, price, and description. Upload high-quality photos or videos, then submit ownership documents for quick verification.",
    image: "/verify_property.png",
    link: "/list-property",
  },
  {
    id: 3,
    title: "Go Live & Connect with Buyers",
    description:
      "Once verified, your property becomes visible to thousands of seekers. Receive inquiries, chat in real time, and close deals directly from your dashboard.",
    image: "/go_live.png",
    link: "/login",
  },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 lg:py-16 bg-white">
      {/* Header */}
      <div className="flex items-start justify-between mb-12">
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg">
            List your property in these 3 easy steps
          </p>
        </div>
        <Link
          href="/faqs"
          className="hidden md:flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors"
        >
          View All FAQs
          <Image
            src="/right-arrow-black.svg"
            alt=""
            width={16}
            height={10}
            className="brightness-0 invert"
          />
        </Link>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 bg">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-[#FAFAFA] rounded-2xl shadow-sm p-6 flex flex-col"
          >
            {/* Image */}
            <div className="mb-6 rounded-xl overflow-hidden bg-purple-50 flex items-center justify-center h-64">
              <Image
                src={step.image}
                alt={step.title}
                width={300}
                height={256}
                className="object-contain"
              />
            </div>

            {/* Content */}
            <div className="flex-grow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {step.description}
              </p>
            </div>

            {/* Button */}
            <Link
              href={step.link}
              className=" bg-white self-end inline-flex border rounded-2xl px-4 py-3 items-center gap-2 text-gray-900 font-medium hover:text-primary-500 transition-colors group"
            >
              Get Started
              <Image
                src="/right-arrow-black.svg"
                alt=""
                width={16}
                height={10}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        ))}
      </div>

      {/* Mobile View All FAQs Button */}
      <div className="mt-8 md:hidden">
        <Link
          href="/faqs"
          className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors"
        >
          View All FAQs
          <Image
            src="/right-arrow-black.svg"
            alt=""
            width={16}
            height={10}
            className="brightness-0 invert"
          />
        </Link>
      </div>
    </section>
  );
}
