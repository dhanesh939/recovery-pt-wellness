import V2Header from "@/components/version2/V2Header";
import V2Hero from "@/components/version2/V2Hero";
import V2TrustStrip from "@/components/version2/V2TrustStrip";
import V2CareOverview from "@/components/version2/V2CareOverview";
import V2Services from "@/components/version2/V2Services";
import V2About from "@/components/version2/V2About";
import V2WhyChooseUs from "@/components/version2/V2WhyChooseUs";
import V2Approach from "@/components/version2/V2Approach";
import V2Credentials from "@/components/version2/V2Credentials";
import V2Mission from "@/components/version2/V2Mission";
import V2FAQ from "@/components/version2/V2FAQ";
import V2AppointmentCTA from "@/components/version2/V2AppointmentCTA";
import V2MobileAppointmentBar from "@/components/version2/V2MobileAppointmentBar";
import V2Footer from "@/components/version2/V2Footer";

export default function Version2Page() {
  return (
    <>
      <a href="#v2-main-content" className="skip-link">
        Skip to content
      </a>
      <V2Header />
      <main id="v2-main-content" className="flex-1">
        <V2Hero />
        <V2TrustStrip />
        <V2CareOverview />
        <V2Services />
        <V2About />
        <V2WhyChooseUs />
        <V2Approach />
        <V2Credentials />
        <V2Mission />
        <V2FAQ />
        <V2AppointmentCTA />
      </main>
      <V2Footer />
      <V2MobileAppointmentBar />
    </>
  );
}
