import { v2Config } from "@/content/version2";

const navLinks = [
  { label: "Services", href: "#v2-services" },
  { label: "About", href: "#v2-about" },
  { label: "Approach", href: "#v2-approach" },
  { label: "FAQ", href: "#v2-faq" },
];

const serviceAreas = ["McKinney", "Princeton", "Allen", "North Texas"];

export default function V2Footer() {
  return (
    <footer className="bg-[#0d2a35] text-white/80" role="contentinfo">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <p className="font-heading font-bold text-white text-lg mb-2">
              Recovery <span className="text-[var(--v2-teal)]">PT</span> &amp; Wellness
            </p>
            <p className="text-sm text-white/60 mb-1">{v2Config.clinicianName}</p>
            <p className="text-sm text-white/60">{v2Config.clinicianTitle}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading font-semibold text-white text-sm mb-4">Navigation</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Area */}
          <div>
            <h3 className="font-heading font-semibold text-white text-sm mb-4">Service Area</h3>
            <ul className="space-y-2.5">
              {serviceAreas.map((area) => (
                <li key={area} className="text-sm text-white/60">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-white text-sm mb-4">Contact</h3>
            <a
              href={`mailto:${v2Config.email}`}
              className="text-sm text-[var(--v2-sage)] hover:text-white transition-colors underline underline-offset-2"
            >
              {v2Config.email}
            </a>
            <div className="mt-4">
              <a
                href="/legal"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Legal &amp; Privacy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            Information on this website is for educational purposes only and does not constitute medical advice.
          </p>
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {v2Config.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
