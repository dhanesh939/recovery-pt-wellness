import { siteConfig, getServiceAreaListText } from "@/content/site";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Experience", href: "#experience" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/70" role="contentinfo">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-lg font-bold text-white mb-1">
              Recovery PT & Wellness
            </p>
            <p className="text-sm text-white/50 mb-4">
              {siteConfig.clinicianName}
            </p>
            <p className="text-sm">
              {getServiceAreaListText()}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Navigation
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Contact
            </h3>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm hover:text-white transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">
              Legal
            </h3>
            <a
              href="/legal"
              className="text-sm hover:text-white transition-colors"
            >
              Disclaimer & Privacy
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-white/40 mb-3">
            Website information is for educational and informational
            purposes and is not a substitute for individualized medical
            advice, diagnosis or treatment.
          </p>
          <p className="text-xs text-white/40">
            &copy; 2026 Recovery PT & Wellness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
