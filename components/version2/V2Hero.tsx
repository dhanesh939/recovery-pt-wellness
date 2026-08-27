import Image from "next/image";
import { v2Hero, v2Config } from "@/content/version2";
import { getAppointmentMailto } from "@/lib/appointment";
import fs from "fs";
import path from "path";

function heroImageExists(): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public/images/payal-hero.jpg"));
  } catch {
    return false;
  }
}

export default function V2Hero() {
  const hasImage = heroImageExists();

  return (
    <section
      id="v2-top"
      aria-labelledby="v2-hero-heading"
      className="relative bg-[var(--v2-ivory)] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Decorative background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[var(--v2-sage)] opacity-30 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[var(--v2-sage)] opacity-20 blur-3xl" />
        <svg className="absolute top-1/4 right-1/4 w-64 h-64 opacity-[0.06]" viewBox="0 0 200 200" fill="none" aria-hidden="true">
          <path d="M20 100 Q 60 20, 100 80 T 180 100" stroke="var(--v2-teal)" strokeWidth="2" fill="none" />
          <path d="M10 130 Q 50 50, 100 110 T 190 130" stroke="var(--v2-teal)" strokeWidth="1.5" fill="none" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content — 7 cols */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--v2-teal)] mb-4 sm:mb-6">
              {v2Hero.eyebrow}
            </p>

            <h1
              id="v2-hero-heading"
              className="font-heading font-bold text-[var(--v2-navy)] text-[2.625rem] sm:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] leading-[1.1] tracking-tight mb-6"
            >
              {v2Hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[var(--v2-charcoal)] leading-relaxed max-w-xl mb-3">
              {v2Hero.supportingCopy}
            </p>

            <p className="text-sm text-[var(--v2-slate)] mb-8">
              {v2Hero.serviceAreaLine}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
              <a
                href={getAppointmentMailto()}
                className="inline-flex items-center justify-center h-13 px-8 rounded-lg bg-[var(--v2-teal)] text-white text-base font-semibold hover:bg-[var(--v2-teal-hover)] transition-colors shadow-sm"
              >
                {v2Config.primaryCTA}
              </a>
              <a
                href="#v2-services"
                className="inline-flex items-center justify-center h-13 px-8 rounded-lg border-2 border-[var(--v2-navy)] text-[var(--v2-navy)] text-base font-semibold hover:bg-[var(--v2-navy)] hover:text-white transition-colors"
              >
                {v2Config.secondaryCTA}
              </a>
            </div>

            <p className="text-sm text-[var(--v2-slate)] italic">
              {v2Hero.notSureText}
            </p>
          </div>

          {/* Visual — 5 cols */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            {hasImage ? (
              <div className="relative w-full max-w-sm">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl relative">
                  <Image
                    src="/images/payal-hero.jpg"
                    alt="Payal Patel, Physical Therapist"
                    width={480}
                    height={600}
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                </div>
                {/* Floating credential card */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg px-5 py-3 border border-gray-100">
                  <p className="font-heading font-bold text-[var(--v2-navy)] text-sm">{v2Config.clinicianName}</p>
                  <p className="text-xs text-[var(--v2-slate)]">{v2Config.clinicianTitle}</p>
                </div>
              </div>
            ) : (
              <div className="relative w-full max-w-sm">
                {/* Designed placeholder — no photo available */}
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[var(--v2-sage)] via-[#e8f0ec] to-[var(--v2-ivory)] shadow-xl relative overflow-hidden">
                  {/* Abstract movement lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 500" fill="none" aria-hidden="true">
                    <path d="M50 250 Q 150 100, 250 200 T 400 250" stroke="var(--v2-teal)" strokeWidth="3" fill="none" />
                    <path d="M0 300 Q 100 150, 200 250 T 400 300" stroke="var(--v2-navy)" strokeWidth="2" fill="none" />
                    <path d="M30 350 Q 130 200, 230 300 T 380 350" stroke="var(--v2-teal)" strokeWidth="1.5" fill="none" />
                    <circle cx="320" cy="120" r="40" stroke="var(--v2-teal)" strokeWidth="1" fill="none" opacity="0.3" />
                    <circle cx="80" cy="400" r="25" stroke="var(--v2-navy)" strokeWidth="1" fill="none" opacity="0.2" />
                  </svg>
                  {/* Layered surfaces */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/60 backdrop-blur-sm rounded-xl p-5">
                    <p className="font-heading font-bold text-[var(--v2-navy)] text-sm">{v2Config.clinicianName}</p>
                    <p className="text-xs text-[var(--v2-slate)] mt-0.5">{v2Config.clinicianTitle}</p>
                    <p className="text-xs text-[var(--v2-teal)] mt-1">Evidence-informed &bull; Individualized care</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
