import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import About from "@/components/About";
import WhySection from "@/components/WhySection";
import Mission from "@/components/Mission";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import Values from "@/components/Values";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import { siteConfig, serviceAreas } from "@/content/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.clinicianName,
        jobTitle: "Physical Therapist",
        url: siteConfig.domain,
        email: siteConfig.email,
        worksFor: {
          "@type": "ProfessionalService",
          name: siteConfig.brandName,
          url: siteConfig.domain,
          description:
            "Evidence-informed physical therapy, rehabilitation and wellness services.",
          areaServed: serviceAreas.map((city) => ({
            "@type": "City",
            name: city,
            containedInPlace: {
              "@type": "State",
              name: "Texas",
            },
          })),
          serviceType: [
            "Physical Therapy",
            "Rehabilitation",
            "Wellness Services",
          ],
        },
      },
    ],
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <WhySection />
        <Mission />
        <Approach />
        <Experience />
        <Values />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
      <MobileCTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
