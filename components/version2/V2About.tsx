import Image from "next/image";
import { v2About, v2Config } from "@/content/version2";
import fs from "fs";
import path from "path";

function aboutImageExists(): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public/images/payal-about.jpg"));
  } catch {
    return false;
  }
}

export default function V2About() {
  const hasImage = aboutImageExists();

  return (
    <section
      id="v2-about"
      aria-labelledby="v2-about-heading"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            {hasImage ? (
              <div className="relative max-w-sm mx-auto lg:mx-0">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative">
                  <Image
                    src="/images/payal-about.jpg"
                    alt="Payal Patel, Physical Therapist"
                    width={400}
                    height={533}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 400px"
                  />
                </div>
              </div>
            ) : (
              <div className="relative max-w-sm mx-auto lg:mx-0">
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-[var(--v2-ivory)] via-[var(--v2-sage)]/40 to-[var(--v2-ivory)] shadow-lg relative overflow-hidden">
                  <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 300 400" fill="none" aria-hidden="true">
                    <path d="M50 200 Q 100 50, 150 150 T 250 200" stroke="var(--v2-teal)" strokeWidth="2" fill="none" />
                    <path d="M30 280 Q 80 130, 150 230 T 270 280" stroke="var(--v2-navy)" strokeWidth="1.5" fill="none" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-6">
                      <div className="w-20 h-20 rounded-full bg-[var(--v2-sage)] flex items-center justify-center mx-auto mb-4">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--v2-teal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </div>
                      <p className="font-heading font-bold text-[var(--v2-navy)]">{v2Config.clinicianName}</p>
                      <p className="text-sm text-[var(--v2-slate)] mt-1">{v2Config.clinicianTitle}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase text-[var(--v2-teal)] mb-3">
              {v2About.meetLine}
            </p>
            <h2
              id="v2-about-heading"
              className="font-heading font-bold text-[var(--v2-navy)] text-[1.75rem] sm:text-[2rem] lg:text-[2.25rem] leading-tight mb-6"
            >
              {v2About.heading}
            </h2>
            <p className="text-base sm:text-lg text-[var(--v2-charcoal)] leading-relaxed mb-4">
              {v2About.bioParagraph}
            </p>
            <p className="text-base text-[var(--v2-slate)] leading-relaxed mb-8">
              {v2About.professionalParagraph}
            </p>

            {/* Credential chips */}
            <div className="flex flex-wrap gap-2.5">
              {v2About.credentials.map((cred) => (
                <span
                  key={cred}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--v2-sage)] text-[var(--v2-navy)] border border-[var(--v2-sage)]"
                >
                  {cred}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
