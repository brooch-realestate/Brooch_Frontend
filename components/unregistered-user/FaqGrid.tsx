"use client";

import { useState } from 'react';
import FaqFilters from './FaqFilters';
import FaqCard from './FaqCard';
import faqsData from '@/data/faqs.json';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export default function FaqGrid() {
  const [selected, setSelected] = useState<string>('All');
  const [showAll, setShowAll] = useState<boolean>(false);

  const allFaqs = (faqsData as FAQItem[]);
  const filtered = selected === 'All' ? allFaqs : allFaqs.filter((f) => f.category === selected);

  const itemsToShow = showAll ? filtered : filtered.slice(0, 9);

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <FaqFilters selected={selected} onChange={(t) => { setSelected(t); setShowAll(false); }} />

        {/* Grid (wrap in relative container so we can overlay blur/button) */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itemsToShow.map((faq) => (
              <FaqCard key={faq.id} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          {/* Bottom blur overlay with button (only when not showing all and there are more items) */}
          {!showAll && filtered.length > 9 && (
            <div className="pointer-events-none absolute left-0 right-0 bottom-0 h-36 md:h-40 lg:h-44 flex items-end justify-center">
              <div className="w-full h-full bg-gradient-to-b from-transparent to-white/80 backdrop-blur-sm"></div>
              <div className="absolute bottom-6">
                <button
                  onClick={() => setShowAll(true)}
                  className="pointer-events-auto bg-primary-500 text-white px-5 py-2.5 rounded-lg font-medium shadow"
                >
                  See All Questions
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
