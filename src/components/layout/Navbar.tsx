"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { MairaaLogo } from "./MairaaLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/#our-work" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    if (href === "/#our-work" && pathname === "/") {
      const target = document.getElementById("our-work");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#FAF9F6]/92 backdrop-blur-xl border-b border-[#252525]/[0.08] py-3 shadow-[0_6px_28px_-18px_rgba(37,37,37,0.16)]"
          : "bg-[#FAF9F6]/75 backdrop-blur-md border-b border-transparent py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Company Logo */}
        <MairaaLogo variant="light" />

        {/* Center: Editorial Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/#our-work"
                ? pathname.startsWith("/portfolio")
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-3.5 py-2 text-[13.5px] font-medium tracking-wide transition-colors duration-200",
                  isActive
                    ? "bg-[#F1EEE8] text-[#252525]"
                    : "text-[#5D5A55] hover:text-[#252525] hover:bg-[#F1EEE8]/65"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#B69A70]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary Project CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contact?intent=start-project"
            className="group inline-flex items-center gap-2 rounded-full bg-[#252525] px-5 py-2.5 text-[13px] font-semibold text-[#FAF9F6] shadow-[0_10px_24px_-12px_rgba(37,37,37,0.45)] transition-all duration-300 hover:bg-[#161616]"
          >
            Start Your Project
            <ArrowRight className="h-3.5 w-3.5 text-[#B69A70] transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#252525]/12 bg-white p-2.5 text-[#252525] shadow-xs transition-colors hover:border-[#B69A70]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-b border-[#252525]/10 bg-[#FAF9F6]/98 backdrop-blur-2xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/#our-work"
                    ? pathname.startsWith("/portfolio")
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      isActive
                        ? "bg-[#F1EEE8] text-[#252525] border border-[#B69A70]/40"
                        : "text-[#5D5A55] hover:bg-[#F1EEE8]/60 hover:text-[#252525]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B69A70]" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-4 border-t border-[#252525]/10 pt-4">
                <Link
                  href="/contact?intent=start-project"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#252525] px-4 py-3 text-sm font-semibold text-[#FAF9F6]"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
