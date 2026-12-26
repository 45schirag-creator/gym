import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ data }) {
  const [openId, setOpenId] = useState(data.faqs[0]?.id || null);

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2">
            Straight Answers
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F5F3]">
            Quick FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {data.faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-[#141417] border border-[#242429] rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#19191E] transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#F5F5F3]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#E5A93B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#9CA3AF] leading-relaxed border-t border-[#242429]/60 pt-3">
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
