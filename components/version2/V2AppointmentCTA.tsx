import { v2FinalCTA, v2Config } from "@/content/version2";
import { getAppointmentMailto } from "@/lib/appointment";

export default function V2AppointmentCTA() {
  return (
    <section
      aria-labelledby="v2-cta-heading"
      className="bg-[var(--v2-navy)] py-20 sm:py-24 lg:py-28 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute bottom-0 right-0 w-80 h-80 opacity-[0.04]" viewBox="0 0 300 300" fill="none">
          <path d="M50 150 Q 100 50, 150 120 T 250 150" stroke="white" strokeWidth="2" fill="none" />
          <path d="M30 200 Q 80 100, 150 170 T 270 200" stroke="white" strokeWidth="1.5" fill="none" />
          <path d="M60 250 Q 110 150, 150 220 T 240 250" stroke="white" strokeWidth="1" fill="none" />
        </svg>
        <div className="absolute top-8 left-8 w-2 h-2 rounded-full bg-[var(--v2-clay)] opacity-30" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <h2
          id="v2-cta-heading"
          className="font-heading font-bold text-white text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight mb-5"
        >
          {v2FinalCTA.heading}
        </h2>

        <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-10">
          {v2FinalCTA.supporting}
        </p>

        <a
          href={getAppointmentMailto()}
          className="inline-flex items-center justify-center h-14 px-10 rounded-lg bg-[var(--v2-teal)] text-white text-base font-semibold hover:bg-[var(--v2-teal-hover)] transition-colors shadow-lg mb-8"
        >
          {v2Config.primaryCTA}
        </a>

        <div className="space-y-2">
          <p className="text-sm text-white/70">
            {v2FinalCTA.questionsText}{" "}
            <a
              href={`mailto:${v2Config.email}`}
              className="text-[var(--v2-sage)] hover:text-white transition-colors underline underline-offset-2"
            >
              {v2Config.email}
            </a>
          </p>
          <p className="text-xs text-white/50">
            {v2FinalCTA.emailDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
