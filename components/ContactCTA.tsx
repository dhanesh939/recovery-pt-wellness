import { siteConfig } from "@/content/site";
import { getAppointmentMailto } from "@/lib/appointment";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-navy"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            id="cta-heading"
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4"
          >
            Ready to Take the Next Step?
          </h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Contact Recovery PT & Wellness to request an appointment and
            learn whether our services may be appropriate for your needs.
          </p>
          <a
            href={getAppointmentMailto()}
            className="inline-flex items-center justify-center rounded-md bg-teal px-8 py-4 text-sm font-semibold text-white hover:bg-teal-light transition-colors"
          >
            {siteConfig.primaryCTA}
          </a>
          <p className="mt-4 text-xs text-white/50">
            Please do not include sensitive medical information in your
            email.
          </p>
          <p className="mt-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-white/60 hover:text-white/80 underline underline-offset-2 transition-colors"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
