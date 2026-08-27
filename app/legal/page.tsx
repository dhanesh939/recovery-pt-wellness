import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Legal Information",
  description:
    "Educational disclaimer, privacy information, copyright notice and terms for Recovery PT & Wellness.",
};

export default function LegalPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-10">
            Legal Information
          </h1>

          {/* Educational / Medical Disclaimer */}
          <section className="mb-10" aria-labelledby="disclaimer-heading">
            <h2
              id="disclaimer-heading"
              className="font-heading text-xl font-semibold text-navy mb-3"
            >
              Educational &amp; Medical Disclaimer
            </h2>
            <div className="prose-custom space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>
                The information provided on this website is for general
                educational and informational purposes only. It is not
                intended as, and should not be considered a substitute for,
                individualized medical advice, diagnosis or treatment from
                a qualified healthcare professional.
              </p>
              <p>
                Visiting this website, reading its content, or sending an
                email to Recovery PT &amp; Wellness does not create a
                provider-patient relationship.
              </p>
              <p>
                If you are experiencing urgent or potentially serious
                symptoms, please contact an appropriate healthcare provider
                or emergency service immediately.
              </p>
            </div>
          </section>

          {/* Privacy */}
          <section className="mb-10" aria-labelledby="privacy-heading">
            <h2
              id="privacy-heading"
              className="font-heading text-xl font-semibold text-navy mb-3"
            >
              Privacy
            </h2>
            <div className="prose-custom space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>
                This website intentionally collects minimal information. No
                personal health information is collected through the
                website.
              </p>
              <p>
                Appointment requests currently occur through email. Standard
                email is not a secure method for transmitting sensitive
                medical or health information. Please do not include
                diagnoses, symptoms, medications, medical history, insurance
                details or other protected health information in email
                communications.
              </p>
              <p>
                This website and its email communications are not claimed to
                be HIPAA compliant.
              </p>
            </div>
          </section>

          {/* Copyright */}
          <section className="mb-10" aria-labelledby="copyright-heading">
            <h2
              id="copyright-heading"
              className="font-heading text-xl font-semibold text-navy mb-3"
            >
              Copyright
            </h2>
            <div className="prose-custom space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>&copy; 2026 Recovery PT &amp; Wellness. All rights reserved.</p>
              <p>
                Original website text, graphics and branding may not be
                copied, republished or commercially redistributed without
                permission except as permitted by law.
              </p>
            </div>
          </section>

          {/* External Links */}
          <section className="mb-10" aria-labelledby="external-heading">
            <h2
              id="external-heading"
              className="font-heading text-xl font-semibold text-navy mb-3"
            >
              External Links
            </h2>
            <div className="prose-custom space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>
                This website may contain links to third-party websites for
                convenience. These links do not necessarily represent
                endorsement by Recovery PT &amp; Wellness. Recovery PT
                &amp; Wellness is not responsible for the content, accuracy
                or practices of third-party websites.
              </p>
            </div>
          </section>

          {/* Affiliate Disclosure */}
          <section className="mb-10" aria-labelledby="affiliate-heading">
            <h2
              id="affiliate-heading"
              className="font-heading text-xl font-semibold text-navy mb-3"
            >
              Affiliate Disclosure
            </h2>
            <div className="prose-custom space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>
                Recovery PT &amp; Wellness may eventually use affiliate
                links or sponsored partnerships. Any material financial
                relationship will be clearly disclosed where applicable.
              </p>
            </div>
          </section>

          {/* Terms */}
          <section className="mb-10" aria-labelledby="terms-heading">
            <h2
              id="terms-heading"
              className="font-heading text-xl font-semibold text-navy mb-3"
            >
              Terms of Use
            </h2>
            <div className="prose-custom space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>
                By using this website you agree that the content is provided
                for general informational purposes only and that Recovery PT
                &amp; Wellness is not liable for any actions taken based on
                the information presented here.
              </p>
              <p>
                This website is provided &ldquo;as is&rdquo; without
                warranties of any kind. Recovery PT &amp; Wellness does not
                warrant that the website will be available at all times or
                free of errors.
              </p>
              <p>
                These terms may be updated from time to time. Continued use
                of the website after changes constitutes acceptance of the
                updated terms.
              </p>
            </div>
          </section>

          {/* Developer note */}
          {/* This legal copy should be reviewed by qualified legal counsel before the business begins accepting patients or collecting sensitive information through the website. */}
        </div>
      </main>
      <Footer />
    </>
  );
}
