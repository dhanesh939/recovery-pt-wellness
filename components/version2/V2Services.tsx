import { v2ServiceCategories } from "@/content/version2";

const serviceIcons: Record<string, React.ReactNode> = {
  "Orthopedic Rehabilitation": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
    </svg>
  ),
  "Post-Operative Rehabilitation": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="M8 12l3 3 5-5" />
    </svg>
  ),
  "Chronic Pain Management": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  "Sports Injury Rehabilitation": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="3" /><path d="M6.5 8h11" /><path d="M12 8v13" /><path d="M9 21l3-3 3 3" />
    </svg>
  ),
  "Vestibular Rehabilitation": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  ),
  "TMJ Rehabilitation": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  ),
  "Manual Therapy": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" /><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" /><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" /><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  ),
  "Dry Needling": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v20" /><path d="M2 12h20" /><circle cx="12" cy="12" r="4" />
    </svg>
  ),
  "Wellness Management": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
};

export default function V2Services() {
  return (
    <section
      id="v2-services"
      aria-labelledby="v2-services-heading"
      className="bg-[var(--v2-sage)]/30 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2
            id="v2-services-heading"
            className="font-heading font-bold text-[var(--v2-navy)] text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight mb-4"
          >
            Services
          </h2>
          <p className="text-base text-[var(--v2-slate)] leading-relaxed">
            Individualized rehabilitation and wellness services designed around your needs and goals.
          </p>
        </div>

        <div className="space-y-12 lg:space-y-16">
          {v2ServiceCategories.map((cat) => (
            <div key={cat.category}>
              <h3 className="font-heading font-bold text-[var(--v2-navy)] text-xl sm:text-2xl mb-6 sm:mb-8">
                {cat.category}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {cat.services.map((service) => (
                  <div
                    key={service.title}
                    className="group bg-white rounded-xl p-6 hover:shadow-md transition-shadow duration-300 border border-gray-100"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--v2-sage)] flex items-center justify-center text-[var(--v2-teal)] group-hover:bg-[var(--v2-teal)] group-hover:text-white transition-colors duration-300">
                        {serviceIcons[service.title] || (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading font-semibold text-[var(--v2-navy)] text-base mb-1.5">
                          {service.title}
                        </h4>
                        <p className="text-sm text-[var(--v2-slate)] leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
