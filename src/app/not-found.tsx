"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Home, Info, Mail } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { Magnetic } from "@/components/motion/Magnetic";

const QUICK_DESTINATIONS = [
  { label: "Weekly Services", href: "/events", icon: Calendar },
  { label: "About Us", href: "/about", icon: Info },
  { label: "Connect", href: "/connect", icon: Mail },
];

export default function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FAF7F2] px-4 pb-20 pt-28 text-center text-[#171411]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,106,43,0.1),transparent_55%)]"
      />

      {/* Deterministic Harvest Accent */}
      <div aria-hidden="true" className="relative z-10 mb-6 text-[#C86A2B]/80">
        <svg
          width="40"
          height="56"
          viewBox="0 0 24 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto"
        >
          <path d="M12 38V12M12 12C12 12 12 4 3 1M12 12C12 12 12 4 21 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 24C12 24 8 20 5 19M12 24C12 24 16 20 19 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative z-10 max-w-xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
          Page Not Found
        </p>

        <p className="mt-2 font-serif text-[7.5rem] font-semibold leading-none tracking-tight text-[#171411] sm:text-[10rem]">
          404
        </p>

        <RevealText
          as="h1"
          text="This Path Seems to Have Shifted"
          immediate
          highlightWords={["Shifted"]}
          className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#171411] sm:text-4xl"
        />

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#5C534A]">
          We couldn&rsquo;t find the page you&rsquo;re looking for. Let&rsquo;s guide you back to our sanctuary home.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Magnetic strength={0.16}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#C86A2B] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] shadow-md transition-colors hover:bg-[#B2581E]"
            >
              <Home className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
          </Magnetic>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border border-[#171411]/15 bg-white px-7 py-3.5 text-sm font-medium text-[#171411] transition-colors hover:border-[#C86A2B] hover:text-[#C86A2B]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </button>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-3 border-t border-[#171411]/10 pt-8">
          {QUICK_DESTINATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-[#171411]/10 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C86A2B]/40"
              >
                <Icon className="h-4 w-4 text-[#C86A2B]" />
                <span className="text-xs font-medium text-[#171411] sm:text-sm">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
