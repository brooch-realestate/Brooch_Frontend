import Link from 'next/link';

export default function VerificationSuccessPage() {
  return (
    <>
      {/* Success Icon and Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-white text-3xl">✓</span>
        </div>
        <h1 className="text-3xl font-bold text-primary-500 mb-4">
          Email Verified!
        </h1>
        <p className="text-gray-600 text-lg">
          Your email has been successfully verified. Welcome to Brooch!
        </p>
      </div>

      {/* Success Message */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <div className="flex items-start gap-3">
          <span className="text-green-500 text-xl">🎉</span>
          <div>
            <h3 className="text-green-800 font-semibold mb-2">
              Account Created Successfully
            </h3>
            <p className="text-green-700 text-sm">
              You can now access all features of the Brooch platform. Start exploring properties or list your own!
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4">
        <Link
          href="/dashboard"
          className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors block text-center"
        >
          Go to Dashboard
        </Link>
        
        <Link
          href="/properties"
          className="w-full bg-white border-2 border-primary-500 text-primary-500 py-3 px-4 rounded-lg font-medium hover:bg-primary-50 transition-colors block text-center"
        >
          Browse Properties
        </Link>
      </div>

      {/* Additional Info */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2">What's Next?</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Complete your profile for better recommendations</li>
          <li>• Set up your property preferences</li>
          <li>• Start browsing available properties</li>
          <li>• Connect with real estate agents</li>
        </ul>
      </div>

      {/* Footer */}
      <div className="text-center mt-6">
        <p className="text-gray-500 text-sm">
          Need help? Contact our{' '}
          <Link href="/support" className="text-primary-500 hover:text-primary-700 font-medium">
            support team
          </Link>
        </p>
      </div>
    </>
  );
}
