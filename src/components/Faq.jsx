'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '@/data/portfolio';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section className="py-20 md:py-28 relative border-t border-[var(--color-rule)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <p className="text-xs font-medium text-[var(--color-accent)] mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[var(--color-ink)] mb-3">
            Engagement terms and project details.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-ink-2)] max-w-lg">
            Answers regarding rates, timezone overlap, delivery timelines, and project collaboration.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.question}
                className="sheet"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-medium text-[var(--color-ink)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--color-muted)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--color-accent)]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed border-t border-[var(--color-rule)] pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
