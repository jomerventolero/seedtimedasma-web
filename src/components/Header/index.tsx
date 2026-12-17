"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/motion/Magnetic";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const NAV_ITEMS = [
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Connect", href: "/connect" },
  { name: "Giving", href: "/giving" },
  { name: "Live", href: "/livestream" },
  { name: "Workshops", href: "/workshops" },
];

const DARK_HERO_ROUTES = ["/", "/livestream"];

const Header = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const hasDarkHero = DARK_HERO_ROUTES.includes(pathname);
  const useLightText = hasDarkHero && !isScrolled && !isMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          isMenuOpen
            ? "border-b border-white/10 bg-[#12100E] text-[#F7F3EC]"
            : useLightText
            ? "bg-gradient-to-b from-[#12100E]/75 via-[#12100E]/35 to-transparent text-[#F7F3EC]"
            : "border-b border-[#171411]/8 bg-[#FAF7F2]/90 text-[#171411] shadow-[0_8px_30px_rgba(23,20,17,0.04)] backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            className="group relative z-50 flex items-center gap-3 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86A2B]"
          >
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-current/15 bg-white/95 p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo/shci-logo.png"
                alt="Seedtime & Harvest Church International Logo"
                width={40}
                height={40}
                className="h-9 w-9 object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={cn(
                  "font-serif text-lg font-semibold tracking-tight sm:text-xl transition-colors",
                  isMenuOpen ? "text-[#F7F3EC]" : ""
                )}
              >
                Seedtime &amp; Harvest
              </span>
              <span
                className={cn(
                  "mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors",
                  isMenuOpen
                    ? "text-[#B5ACA0]"
                    : useLightText
                    ? "text-[#F7F3EC]/75"
                    : "text-[#5C534A]"
                )}
              >
                Dasmariñas
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                    useLightText
                      ? isActive
                        ? "text-[#E2A25E]"
                        : "text-[#F7F3EC]/85 hover:text-white"
                      : isActive
                      ? "text-[#C86A2B]"
                      : "text-[#5C534A] hover:text-[#171411]"
                  )}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 bottom-1 h-[1.5px] rounded-full",
                        useLightText ? "bg-[#E2A25E]" : "bg-[#C86A2B]"
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Utility Cluster */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href={CHURCH_INFO.portalUrl}
              className={cn(
                "inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                useLightText
                  ? "text-[#F7F3EC]/75 hover:text-white"
                  : "text-[#5C534A] hover:text-[#171411]"
              )}
            >
              <span>Portal</span>
            </Link>

            <Magnetic strength={0.16}>
              <Link
                href="/connect?topic=visit"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  useLightText
                    ? "bg-[#C86A2B] text-[#FAF7F2] shadow-md hover:bg-[#B2581E]"
                    : "bg-[#171411] text-[#FAF7F2] hover:bg-[#C86A2B]"
                )}
              >
                <span>Plan a Visit</span>
              </Link>
            </Magnetic>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-sanctuary-drawer"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden",
              isMenuOpen
                ? "border-[#F7F3EC]/20 bg-[#1A1714] text-[#F7F3EC]"
                : useLightText
                ? "border-[#F7F3EC]/25 bg-black/20 text-[#F7F3EC] backdrop-blur-sm"
                : "border-[#171411]/12 bg-white/80 text-[#171411]"
            )}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <ScrollProgressBar />
      </header>

      {/* Full-Screen Dark Sanctuary Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-sanctuary-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#12100E] px-6 pb-10 pt-28 text-[#F7F3EC] lg:hidden"
          >
            <div className="sanctuary-grain pointer-events-none absolute inset-0 opacity-[0.04]" />

            <nav aria-label="Mobile Primary" className="relative z-10 flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.04 * idx }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span
                        className={cn(
                          "font-serif text-4xl font-medium tracking-tight transition-colors",
                          isActive ? "italic text-[#E2A25E]" : "text-[#F7F3EC]"
                        )}
                      >
                        {item.name}
                      </span>
                      <span className="font-mono text-xs text-[#B5ACA0]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="relative z-10 mt-8 space-y-6 border-t border-white/10 pt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/connect?topic=visit"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#C86A2B] px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#B2581E]"
                >
                  Plan Your Sunday Visit
                </Link>
                <Link
                  href={CHURCH_INFO.portalUrl}
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-[#F7F3EC]"
                >
                  <span>Member Portal</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B5ACA0]">
                <span>SUN · 10:30 AM</span>
                <span>WED · 7:00 PM</span>
                <span>FRI · 6:00 PM</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
