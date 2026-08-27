"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/content/site";
import { getAppointmentMailto } from "@/lib/appointment";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Experience", href: "#experience" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm transition-all duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav
          className={`flex items-center justify-between transition-all duration-200 ${
            scrolled ? "h-14" : "h-16 sm:h-18"
          }`}
          aria-label="Primary navigation"
        >
          {/* Wordmark */}
          <a
            href="#"
            className="font-heading text-lg sm:text-xl font-bold tracking-tight text-navy"
            aria-label={`${siteConfig.brandName} — home`}
          >
            Recovery{" "}
            <span className="text-teal">PT</span>
            {" "}& Wellness
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal/70 hover:text-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getAppointmentMailto()}
              className="inline-flex items-center rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
            >
              {siteConfig.primaryCTA}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-charcoal hover:bg-gray-100 transition-colors"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="border-t border-gray-200 bg-white px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block rounded-md px-3 py-2.5 text-base font-medium text-charcoal/80 hover:bg-sand hover:text-navy transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={getAppointmentMailto()}
              className="block w-full rounded-md bg-navy px-5 py-3 text-center text-sm font-semibold text-white hover:bg-navy-light transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {siteConfig.primaryCTA}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
