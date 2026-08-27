"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/content/site";
import { getAppointmentMailto } from "@/lib/appointment";

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector("section");
      if (!hero) return;
      const heroBottom = hero.getBoundingClientRect().bottom;
      setVisible(heroBottom < 0);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <a
        href={getAppointmentMailto()}
        className="flex items-center justify-center w-full rounded-md bg-navy py-3 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
      >
        {siteConfig.primaryCTA}
      </a>
    </div>
  );
}
