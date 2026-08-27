import { siteConfig, getServiceAreaText } from "@/content/site";
import { getAppointmentMailto } from "@/lib/appointment";

export default function Hero() {
  return (
    <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-24 bg-sand overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide uppercase text-teal mb-4">
              Physical Therapy &bull; Rehabilitation &bull; Wellness
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight text-navy mb-6">
              Move with confidence.{" "}
              <span className="text-charcoal">Recover with a plan.</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Personalized, evidence-informed physical therapy and wellness
              guidance designed to help you better understand pain, restore
              function, build strength, and stay active.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a
                href={getAppointmentMailto()}
                className="inline-flex items-center justify-center rounded-md bg-navy px-7 py-3.5 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
              >
                {siteConfig.primaryCTA}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-md border border-navy/20 bg-white px-7 py-3.5 text-sm font-semibold text-navy hover:border-navy/40 hover:bg-navy/5 transition-colors"
              >
                Explore Services
              </a>
            </div>
            <p className="text-sm text-gray-500">
              {getServiceAreaText()}
            </p>
          </div>

          {/* Image placeholder */}
          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] rounded-2xl bg-gray-200 overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center px-8">
                  <svg
                    className="mx-auto h-16 w-16 text-gray-400 mb-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1}
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                  <p className="text-sm text-gray-500 font-medium">
                    Professional portrait
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    of Payal Patel, PT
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
