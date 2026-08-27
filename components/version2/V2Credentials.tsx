"use client";

import { useState } from "react";
import { v2Experience } from "@/content/version2";

export default function V2Credentials() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      aria-labelledby="v2-credentials-heading"
      className="bg-[var(--v2-ivory)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2
            id="v2-credentials-heading"
            className="font-heading font-bold text-[var(--v2-navy)] text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight mb-4"
          >
            {v2Experience.heading}
          </h2>
          <p className="text-base text-[var(--v2-slate)] leading-relaxed">
            {v2Experience.intro}
          </p>
        </div>

        {/* Location columns */}
        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {v2Experience.locations.map((loc) => (
            <div
              key={loc.region}
              className="bg-white rounded-xl p-6 text-center border border-gray-100"
            >
              <h3 className="font-heading font-bold text-[var(--v2-navy)] text-lg mb-2">
                {loc.region}
              </h3>
              <p className="text-sm text-[var(--v2-slate)] leading-relaxed">
                {loc.description}
              </p>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="text-center mb-8">
          <h3 className="font-heading font-semibold text-[var(--v2-navy)] text-base mb-3">
            Education
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {v2Experience.education.map((edu) => (
              <span
                key={edu}
                className="inline-flex items-center px-4 py-2 rounded-lg bg-white text-sm text-[var(--v2-charcoal)] border border-gray-100"
              >
                {edu}
              </span>
            ))}
          </div>
        </div>

        {/* Disclosure accordion */}
        <div className="max-w-xl mx-auto">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="flex items-center justify-center gap-2 mx-auto text-sm font-medium text-[var(--v2-teal)] hover:text-[var(--v2-teal-hover)] transition-colors"
          >
            <span>View Professional Background</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <div
            className="v2-accordion-content"
            data-open={expanded}
            role="region"
            aria-label="Professional background details"
          >
            <div className="v2-accordion-inner">
              <div className="pt-4 pb-2 text-center text-sm text-[var(--v2-slate)] leading-relaxed space-y-1">
                <p>Outpatient Physical Therapy &mdash; Texas</p>
                <p>Physical Therapy & Rehabilitation &mdash; New York</p>
                <p>Physiotherapy & Rehabilitation &mdash; Ontario, Canada</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
