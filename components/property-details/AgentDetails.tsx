'use client';

import Image from 'next/image';

interface AgentDetailsProps {
  name: string;
  image: string;
  closedDeals: number;
  phone: string;
  email: string;
  onSendMessage?: () => void;
}

export default function AgentDetails({
  name,
  image,
  closedDeals,
  phone,
  email,
  onSendMessage,
}: AgentDetailsProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Agent Details</h2>

      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="font-semibold text-lg text-gray-900">{name}</h3>
          <p className="text-sm text-gray-600">{closedDeals} Closed Deals</p>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center gap-3">
          <Image
            src="/call.svg"
            alt="Phone"
            width={20}
            height={20}
            className="flex-shrink-0"
          />
          <span className="text-gray-700">{phone}</span>
        </div>

        <div className="flex items-center gap-3">
          <Image
            src="/mail-02.svg"
            alt="Email"
            width={20}
            height={20}
            className="flex-shrink-0"
          />
          <span className="text-gray-700">{email}</span>
        </div>
      </div>

      <div className="bg-pink-50 rounded-lg p-4 mb-4">
        <p className="text-sm text-gray-700">
          Hello Ade, I would like to know more about this listing
        </p>
      </div>

      <button 
        onClick={onSendMessage}
        className="w-full py-3 px-4 bg-white border-2 border-primary-500 text-primary-500 rounded-lg font-semibold hover:bg-primary-500 hover:text-white hover:shadow-lg transition-colors duration-200"
      >
        Send a Message
      </button>
    </div>
  );
}
