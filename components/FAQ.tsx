"use client";

import { useState } from "react";
import { getServiceAreaListText } from "@/content/site";

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "Do I need a referral for physical therapy?",
    answer:
      "Referral requirements can depend on your circumstances and the services being provided. Contact Recovery PT & Wellness and we can help determine what may be required before treatment begins.",
  },
  {
    question: "What should I expect during my first visit?",
    answer:
      "Your first visit is designed to understand your history, concerns, goals, movement and functional needs. From there, an individualized plan can be developed based on the examination and what matters most to you.",
  },
  {
    question: "Is dry needling appropriate for everyone?",
    answer:
      "No. Dry needling is not appropriate or necessary for every person. Treatment recommendations depend on assessment, individual circumstances, clinical appropriateness and patient preference.",
  },
  {
    question: "Do you offer wellness services?",
    answer:
      "Yes. Wellness-focused services may include education related to movement, strength, mobility, activity and long-term physical function.",
  },
  {
    question:
      "Can you diagnose or treat me through the website or social media?",
    answer:
      "No. Website and social media content is intended for general educational purposes and does not replace an individualized examination, diagnosis or treatment plan from an appropriate healthcare professional.",
  },
  {
    question: "What areas do you serve?",
    answer: `Recovery PT & Wellness currently serves people in ${getServiceAreaListText()}. Contact us to ask about availability in your area.`,
  },
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <h3>
        <button
          type="button"
          className="flex w-full items-center justify-between py-5 text-left gap-4"
          aria-expanded={isOpen}
          onClick={onToggle}
        >
          <span className="font-heading text-base font-semibold text-navy pr-4">
            {item.question}
          </span>
          <svg
            className={`h-5 w-5 flex-shrink-0 text-teal transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            />
          </svg>
        </button>
      </h3>
      <div
        role="region"
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-40 opacity-100 pb-5" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-gray-600 leading-relaxed pr-9">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <h2
            id="faq-heading"
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-10 text-center"
          >
            Frequently Asked Questions
          </h2>

          <div className="rounded-lg border border-gray-200 bg-white px-6">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
