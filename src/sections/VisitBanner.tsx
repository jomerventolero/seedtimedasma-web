"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function VisitBanner({
  quoteText = CHURCH_INFO.quote.text,
  quoteAuthor = CHURCH_INFO.quote.author,
}: {
  quoteText?: string;
  quoteAuthor?: string;
}) {
  return (
    <section className="relative bg-[#F2EBE0] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl bg-[#12100E] px-6 py-16 text-center text-[#F7F3EC] shadow-[0_30px_80px_rgba(23,20,17,0.14)] sm:px-12 lg:px-20 lg:py-24">
            <div className="sanctuary-grain pointer-events-none absolute inset-0 opacity-[0.045]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,106,43,0.22),transparent_60%)]"
            />

            <div className="relative z-10 mx-auto max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E2A25E]">
                A Word From Our Sanctuary
              </p>

              <blockquote className="mt-6 font-serif text-3xl font-medium italic leading-[1.2] tracking-tight text-[#F7F3EC] sm:text-4xl lg:text-5xl">
                &ldquo;{quoteText}&rdquo;
              </blockquote>

              <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#B5ACA0]">
                — {quoteAuthor}
              </p>

              <div className="mx-auto mt-10 h-px w-24 bg-white/15" />

              <p className="mt-8 inline-flex items-center justify-center gap-2 text-sm text-[#B5ACA0]">
                <MapPin className="h-4 w-4 text-[#E2A25E]" />
                <span>{CHURCH_INFO.fullAddress}</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Magnetic strength={0.18}>
                  <Link
                    href="/connect?topic=visit"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#C86A2B] px-8 py-3.5 text-sm font-medium text-[#FAF7F2] shadow-lg transition-colors hover:bg-[#B2581E]"
                  >
                    <span>Plan Your Visit</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnetic>

                <a
                  href={CHURCH_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#E2A25E]/60 hover:bg-white/10"
                >
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
