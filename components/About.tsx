import { siteConfig } from "@/content/site";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-sand" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16 items-start">
          {/* Image placeholder */}
          <div className="lg:col-span-2">
            <div className="aspect-[3/4] rounded-xl bg-gray-200 overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center px-6">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400 mb-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1}
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                    />
                  </svg>
                  <p className="text-sm text-gray-500 font-medium">
                    Professional portrait
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <h2
              id="about-heading"
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-2"
            >
              Meet {siteConfig.clinicianName}
            </h2>
            <p className="text-sm font-semibold text-teal tracking-wide uppercase mb-6">
              Physical Therapist &bull; Rehabilitation Professional &bull; Movement Educator
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              {siteConfig.clinicianName} is a physical therapist with
              rehabilitation experience across the United States and Canada.
              Her clinical background includes orthopedic rehabilitation,
              therapeutic exercise, patient assessment, manual therapy,
              mobility training, balance rehabilitation, functional activity
              and patient education.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Her approach combines clinical reasoning, evidence-informed
              practice, individualized movement and practical education to
              help people better understand their bodies and participate
              confidently in their recovery.
            </p>

            {/* Education */}
            <div className="space-y-4">
              <h3 className="font-heading text-lg font-semibold text-navy">
                Education
              </h3>
              <div className="space-y-3">
                <div className="border-l-2 border-teal/30 pl-4">
                  <p className="font-medium text-charcoal">
                    Bachelor of Physiotherapy
                  </p>
                  <p className="text-sm text-gray-500">
                    SumanDeep Vidyapeeth, India
                  </p>
                </div>
                <div className="border-l-2 border-teal/30 pl-4">
                  <p className="font-medium text-charcoal">
                    Fitness & Health Promotion
                  </p>
                  <p className="text-sm text-gray-500">
                    Humber College, Toronto, Canada
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
