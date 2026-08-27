import { v2Mission } from "@/content/version2";

export default function V2Mission() {
  return (
    <section
      aria-labelledby="v2-mission-heading"
      className="bg-[var(--v2-navy)] py-20 sm:py-24 lg:py-28 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-0 w-64 h-64 rounded-full bg-[var(--v2-teal)] opacity-[0.06] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-[var(--v2-sage)] opacity-[0.05] blur-3xl" />
        {/* Subtle clay accent */}
        <div className="absolute top-12 right-12 w-3 h-3 rounded-full bg-[var(--v2-clay)] opacity-40" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--v2-sage)] mb-6">
          {v2Mission.label}
        </p>

        <blockquote className="mb-8">
          <p className="font-heading font-bold text-white text-[1.5rem] sm:text-[1.75rem] lg:text-[2rem] leading-snug">
            &ldquo;{v2Mission.quote}&rdquo;
          </p>
        </blockquote>

        <p className="text-base text-white/70 leading-relaxed max-w-2xl mx-auto">
          {v2Mission.supporting}
        </p>
      </div>
    </section>
  );
}
