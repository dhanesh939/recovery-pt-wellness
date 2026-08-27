import { v2GoalCards } from "@/content/version2";

const iconMap: Record<string, React.ReactNode> = {
  movement: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      <path d="M12 2v1" />
    </svg>
  ),
  recover: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M8 12l3 3 5-5" />
    </svg>
  ),
  return: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.59 5.58L20 12l-8-8-8 8z" />
    </svg>
  ),
};

export default function V2CareOverview() {
  return (
    <section aria-labelledby="v2-care-heading" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2
            id="v2-care-heading"
            className="font-heading font-bold text-[var(--v2-navy)] text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight mb-5"
          >
            Care Built Around Where You Want to Go
          </h2>
          <p className="text-base sm:text-lg text-[var(--v2-charcoal)] leading-relaxed">
            Whether you&apos;re working through pain, recovering from surgery or injury, dealing with dizziness or jaw symptoms, returning to sport, or simply trying to move and feel better, your care should start with your goals&mdash;not a one-size-fits-all protocol.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
          {v2GoalCards.map((card) => (
            <div
              key={card.title}
              className="group relative bg-[var(--v2-ivory)] rounded-2xl p-8 sm:p-10 text-center hover:shadow-lg transition-shadow duration-300"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[var(--v2-sage)] text-[var(--v2-teal)] mb-5 group-hover:bg-[var(--v2-teal)] group-hover:text-white transition-colors duration-300">
                {iconMap[card.icon]}
              </div>
              <h3 className="font-heading font-bold text-[var(--v2-navy)] text-xl mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-[var(--v2-slate)] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
