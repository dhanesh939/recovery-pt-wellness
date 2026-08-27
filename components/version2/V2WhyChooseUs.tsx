import { v2WhyChoose } from "@/content/version2";

const iconMap: Record<string, React.ReactNode> = {
  target: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  ),
  evidence: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  practical: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  empowering: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
  ),
};

export default function V2WhyChooseUs() {
  return (
    <section
      aria-labelledby="v2-why-heading"
      className="bg-[var(--v2-navy)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2
            id="v2-why-heading"
            className="font-heading font-bold text-white text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight mb-5"
          >
            {v2WhyChoose.heading}
          </h2>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed">
            {v2WhyChoose.intro}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {v2WhyChoose.values.map((value) => (
            <div
              key={value.title}
              className="text-center sm:text-left"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 text-[var(--v2-sage)] mb-5">
                {iconMap[value.icon]}
              </div>
              <h3 className="font-heading font-bold text-white text-lg mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
