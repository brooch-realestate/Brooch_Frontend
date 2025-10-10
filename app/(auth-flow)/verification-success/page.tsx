import Link from 'next/link';
import Image from 'next/image';

export default function VerificationSuccessPage() {
  return (
    <>
      {/* Header */}
      <div className="text-left mb-8">
        <div className="flex items-center mb-4">
          <Image
            src="/email-verification.svg"
            alt="Email Verified"
            width={70}
            height={74}
          />
        </div>
        <h1 className="text-3xl font-bold mb-4">
          Your email is verified!
        </h1>
        <p className="text-gray-600 mb-2">
          Email verified successfully — you're all set to explore Brooch.
        </p>
      </div>

      {/* Back to Home Button */}
      <Link
        href="/"
        className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors block text-center"
      >
        Back to Home
      </Link>
    </>
  );
}
