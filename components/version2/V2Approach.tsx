import { v2Approach } from "@/content/version2";

export default function V2Approach() {
  return (
    <section
      id="v2-approach"
      aria-labelledby="v2-approach-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2
            id="v2-approach-heading"
            className="font-heading font-bold text-[var(--v2-navy)] text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight"
          >
            {v2Approach.heading}
          </h2>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-[16.67%] right-[16.67%] h-px bg-[var(--v2-sage)]" aria-hidden="true" />

          <div className="grid grid-cols-3 gap-8">
            {v2Approach.steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="relative z-10 inline-flex items-center justify-center w-24 h-24 rounded-full bg-[var(--v2-ivory)] border-2 border-[var(--v2-sage)] mb-6">
                  <span className="font-heading font-bold text-[var(--v2-teal)] text-2xl">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-[var(--v2-navy)] text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--v2-slate)] leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden relative">
          {/* Vertical line */}
          <div className="absolute top-0 bottom-0 left-6 w-px bg-[var(--v2-sage)]" aria-hidden="true" />

          <div className="space-y-10">
            {v2Approach.steps.map((step) => (
              <div key={step.number} className="relative pl-16">
                <div className="absolute left-0 top-0 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[var(--v2-ivory)] border-2 border-[var(--v2-sage)]">
                  <span className="font-heading font-bold text-[var(--v2-teal)] text-sm">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-[var(--v2-navy)] text-lg mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--v2-slate)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
