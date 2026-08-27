"use client";

import { useState, useEffect, useRef } from "react";
import { v2Config } from "@/content/version2";
import { getAppointmentMailto } from "@/lib/appointment";

export default function V2MobileAppointmentBar() {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const ctaRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    heroRef.current = document.getElementById("v2-top");
    ctaRef.current = document.querySelector('[aria-labelledby="v2-cta-heading"]');

    if (!heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(heroRef.current);

    return () => observer.disconnect();
  }, []);

  // Hide when final CTA is visible
  useEffect(() => {
    if (!ctaRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(false);
      },
      { threshold: 0.1 }
    );

    observer.observe(ctaRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-3 transition-transform duration-300 safe-area-inset-bottom ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={getAppointmentMailto()}
        className="flex items-center justify-center w-full h-13 rounded-lg bg-[var(--v2-teal)] text-white text-base font-semibold hover:bg-[var(--v2-teal-hover)] transition-colors"
      >
        {v2Config.primaryCTA}
      </a>
    </div>
  );
}
