import Link from 'next/link';

export default function EmailVerificationPage() {
  return (
    <>
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-tertiary-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-white text-2xl">📧</span>
        </div>
        <h1 className="text-3xl font-bold text-primary-500 mb-4">
          Verify Your Email
        </h1>
        <p className="text-gray-600 mb-2">
          We've sent a verification code to
        </p>
        <p className="text-primary-500 font-medium">
          john.doe@example.com
        </p>
      </div>

      {/* Verification Form */}
      <form className="space-y-6">
        {/* Verification Code Input */}
        <div>
          <label htmlFor="verificationCode" className="block text-sm font-medium text-gray-700 mb-2">
            Verification Code
          </label>
          <input
            type="text"
            id="verificationCode"
            placeholder="Enter 6-digit code"
            maxLength={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors text-center text-2xl tracking-widest"
          />
        </div>

        {/* Verify Button */}
        <Link
          href="/verification-success"
          className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors block text-center"
        >
          Verify Email
        </Link>
      </form>

      {/* Resend Section */}
      <div className="text-center mt-8">
        <p className="text-gray-600 mb-4">
          Didn't receive the code?
        </p>
        <button className="text-primary-500 font-medium hover:text-primary-700 transition-colors">
          Resend verification code
        </button>
        <p className="text-sm text-gray-500 mt-2">
          You can request a new code in 59 seconds
        </p>
      </div>

      {/* Footer */}
      <div className="text-center mt-8">
        <Link href="/account-creation" className="text-gray-500 hover:text-gray-700 font-medium">
          ← Back to account creation
        </Link>
      </div>
    </>
  );
}
