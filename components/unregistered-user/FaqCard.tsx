'use client';

interface FaqCardProps {
  question: string;
  answer: string;
}

export default function FaqCard({ question, answer }: FaqCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 h-full">
      <h3 className="text-xl font-semibold text-primary-500 mb-4">{question}</h3>
      <p className="text-sm text-gray-700 leading-relaxed">{answer}</p>
    </div>
  );
}
