"use client";

import { useState, useEffect, useCallback } from "react";
import { v2Config } from "@/content/version2";
import { getAppointmentMailto } from "@/lib/appointment";

const navLinks = [
  { label: "Services", href: "#v2-services" },
  { label: "About", href: "#v2-about" },
  { label: "Approach", href: "#v2-approach" },
  { label: "FAQ", href: "#v2-faq" },
];

export default function V2Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "h-16 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200/60"
          : "h-20 bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl h-full flex items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a href="#v2-top" className="flex items-center gap-1.5 text-[var(--v2-navy)] font-heading font-bold text-lg tracking-tight">
          <span>Recovery</span>
          <span className="text-[var(--v2-teal)]">PT</span>
          <span>&amp; Wellness</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--v2-charcoal)] hover:text-[var(--v2-teal)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={getAppointmentMailto()}
            className="inline-flex items-center justify-center h-11 px-6 rounded-lg bg-[var(--v2-teal)] text-white text-sm font-semibold hover:bg-[var(--v2-teal-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v2-teal)]"
          >
            {v2Config.primaryCTA}
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="v2-mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[var(--v2-charcoal)] hover:bg-gray-100 transition-colors"
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="v2-mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`lg:hidden fixed inset-0 top-20 bg-white z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-6 pt-12 pb-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-lg font-medium text-[var(--v2-charcoal)] hover:text-[var(--v2-teal)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={getAppointmentMailto()}
            onClick={closeMenu}
            className="mt-4 inline-flex items-center justify-center h-12 px-8 rounded-lg bg-[var(--v2-teal)] text-white text-base font-semibold hover:bg-[var(--v2-teal-hover)] transition-colors"
          >
            {v2Config.primaryCTA}
          </a>
        </nav>
      </div>
    </header>
  );
}
