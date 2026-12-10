"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/retreats", label: "Retreats" },
  { href: "/admin/past-retreats", label: "Past Retreats" },
  { href: "/admin/registrations", label: "Registrations" },
  { href: "/admin/expenses", label: "Expenses" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/rooms", label: "Rooms" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/facilitators", label: "Facilitators" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/theme", label: "Theme" },
  { href: "/admin/users", label: "Users" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function isActive(href: string) {
    return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 border-b"
        style={{
          background: "rgba(253,250,246,0.97)",
          backdropFilter: "blur(8px)",
          borderColor: "rgba(228,216,201,0.7)",
        }}
      >
        <div className="flex items-center justify-between h-16 px-6 max-w-[1400px] mx-auto">
          {/* Brand */}
          <div className="flex items-center gap-8">
            <Link href="/admin" className="flex flex-col leading-none">
              <span
                className="tracking-[0.18em] text-[#3D2E22] text-xs"
                style={{ fontFamily: "Jost", fontWeight: 400 }}
              >
                EXHALE
              </span>
              <span
                className="tracking-[0.12em] text-[0.5rem] text-[#9B8F84]"
                style={{ fontFamily: "Jost", fontWeight: 300 }}
              >
                ADMIN
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors duration-200"
                  style={{
                    fontFamily: "Jost",
                    fontWeight: isActive(item.href) ? 400 : 300,
                    fontSize: "0.8125rem",
                    color: isActive(item.href) ? "var(--color-espresso)" : "var(--color-taupe-light)",
                    borderBottom: isActive(item.href) ? "1px solid var(--color-clay)" : "none",
                    paddingBottom: isActive(item.href) ? "1px" : "2px",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="hidden md:inline label-sm text-[#9B8F84] hover:text-[#7A6A5A] transition-colors"
            >
              View Site
            </Link>
            <button
              onClick={handleLogout}
              className="hidden md:inline label-sm text-[#9B8F84] hover:text-[#3D2E22] transition-colors"
            >
              Sign Out
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col items-end gap-1.5 p-2 -mr-2 text-[#3D2E22]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="admin-mobile-menu"
            >
              <svg width="26" height="18" viewBox="0 0 26 18" fill="none" aria-hidden>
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
        id="admin-mobile-menu"
        inert={!menuOpen}
        className={cn(
          "fixed inset-0 top-16 z-30 flex flex-col md:hidden transition-opacity duration-300",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        style={{ background: "rgba(253,250,246,0.99)" }}
      >
        <nav className="flex-1 overflow-y-auto px-6 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 border-b transition-colors duration-200"
              style={{
                fontFamily: "Jost",
                fontWeight: isActive(item.href) ? 400 : 300,
                fontSize: "0.9375rem",
                color: isActive(item.href) ? "var(--color-espresso)" : "var(--color-taupe-light)",
                borderColor: "rgba(228,216,201,0.5)",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div
          className="flex items-center justify-between px-6 py-5 border-t"
          style={{ borderColor: "rgba(228,216,201,0.7)" }}
        >
          <Link
            href="/"
            target="_blank"
            onClick={() => setMenuOpen(false)}
            className="label-sm text-[#9B8F84]"
          >
            View Site
          </Link>
          <button onClick={handleLogout} className="label-sm text-[#9B8F84]">
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
}
