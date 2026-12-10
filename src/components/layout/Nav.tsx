"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// "/retreat" always shows the featured trip (see /admin/theme).
const baseLinks = [
  { href: "/about", label: "About" },
  { href: "/retreat", label: "Upcoming Trip" },
  { href: "/past-retreats", label: "Past Retreats" },
  { href: "/facilitators", label: "Facilitators" },
  { href: "/kashrus", label: "Kashrus" },
  { href: "/guides", label: "Guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Nav({
  ctaLabel = "Reserve a Place",
  hasUpcoming = true,
}: { ctaLabel?: string; hasUpcoming?: boolean }) {
  const navLinks = hasUpcoming
    ? baseLinks
    : baseLinks.map((l) => (l.href === "/retreat" ? { href: "/retreats", label: "Retreats" } : l));
  const ctaHref = hasUpcoming ? "/retreat" : "/retreats";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "site-nav fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "site-nav--scrolled py-3" : "py-5"
        )}
      >
        <div className="max-w-[1180px] mx-auto px-gutter flex items-center justify-between" style={{ paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" }}>
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start leading-none">
            <span
              className="tracking-[0.22em] text-sm font-light"
              style={{ fontFamily: "Jost, system-ui, sans-serif", fontWeight: 400, color: "var(--nav-text)" }}
            >
              EXHALE
            </span>
            <span
              className="tracking-[0.12em] text-[0.6rem]"
              style={{ fontFamily: "Jost, system-ui, sans-serif", fontWeight: 300, color: "var(--nav-text-subtle)" }}
            >
              LUXURY ESCAPES FOR WOMEN
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="site-nav-link label-sm transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-5">
            <Link
              href={ctaHref}
              className="site-nav-cta hidden lg:inline-block label-sm transition-colors duration-300"
              style={{ paddingBottom: "2px" }}
            >
              {ctaLabel}
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col items-end gap-1.5 p-2 -mr-2"
              style={{ color: "var(--nav-text)" }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-site-menu"
            >
              <svg
                width="26"
                height="18"
                viewBox="0 0 26 18"
                fill="none"
                aria-hidden
              >
                <path
                  d={menuOpen ? "M3 2.5L23 15.5M23 2.5L3 15.5" : "M1 1.5H25M1 9H25M9 16.5H25"}
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        id="mobile-site-menu"
        inert={!menuOpen}
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-center items-center transition-all duration-500",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        style={{ background: "var(--nav-panel-bg)" }}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="site-nav-mobile-link transition-colors duration-300"
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontSize: "clamp(2rem, 6vw, 3rem)",
                fontWeight: 300,
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={ctaHref}
            onClick={() => setMenuOpen(false)}
            className="mt-4 label-md border-b pb-px transition-colors duration-300"
            style={{
              color: "var(--nav-accent)",
              borderColor: "color-mix(in srgb, var(--nav-accent) 55%, transparent)",
            }}
          >
            {ctaLabel}
          </Link>
        </nav>

        <p
          className="absolute bottom-10 label-sm"
          style={{ color: "var(--nav-text-subtle)" }}
        >
          exhale.co.il
        </p>
      </div>
    </>
  );
}
