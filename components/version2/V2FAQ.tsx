"use client";

import { useState } from "react";
import { v2FAQ } from "@/content/version2";

export default function V2FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="v2-faq"
      aria-labelledby="v2-faq-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <h2
            id="v2-faq-heading"
            className="font-heading font-bold text-[var(--v2-navy)] text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
          {v2FAQ.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    aria-controls={`v2-faq-panel-${index}`}
                    id={`v2-faq-button-${index}`}
                    className="flex items-start justify-between w-full py-5 sm:py-6 text-left gap-4 group"
                  >
                    <span className="text-base sm:text-lg font-medium text-[var(--v2-charcoal)] group-hover:text-[var(--v2-teal)] transition-colors leading-snug">
                      {item.question}
                    </span>
                    <span className="flex-shrink-0 mt-1">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`text-[var(--v2-slate)] transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <>
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                          </>
                        ) : (
                          <>
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                          </>
                        )}
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`v2-faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`v2-faq-button-${index}`}
                  className="v2-accordion-content"
                  data-open={isOpen}
                >
                  <div className="v2-accordion-inner">
                    <p className="pb-5 sm:pb-6 pr-10 text-sm sm:text-base text-[var(--v2-slate)] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
