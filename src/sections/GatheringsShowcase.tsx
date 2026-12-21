"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { GatheringItem, WEEKLY_GATHERINGS } from "@/lib/church-data";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

export function GatheringsShowcase({
  gatherings = WEEKLY_GATHERINGS,
}: {
  gatherings?: GatheringItem[];
}) {
  const sunday = gatherings[0] ?? WEEKLY_GATHERINGS[0];
  const midweek = gatherings[1] ?? WEEKLY_GATHERINGS[1];
  const youth = gatherings[2] ?? WEEKLY_GATHERINGS[2];

  return (
    <section className="relative bg-[#F2EBE0] py-24 text-[#171411] lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#171411]/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
              02 / Weekly Gatherings
            </p>
            <RevealText
              as="h2"
              text="Gather in Worship, Word & Community"
              highlightWords={["Worship,"]}
              className="mt-4 font-serif text-4xl font-semibold leading-[1.04] tracking-tight text-[#171411] sm:text-5xl"
            />
          </div>

          <Link
            href="/events"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#171411] transition-colors hover:text-[#C86A2B]"
          >
            <span className="editorial-underline">View Full Schedule</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid */}
        <RevealOnScroll
          staggerSelector="[data-gathering-card]"
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Featured Sunday Service */}
          <Link
            href={sunday.href}
            data-gathering-card
            className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl bg-[#12100E] p-7 text-[#F7F3EC] shadow-[0_20px_50px_rgba(23,20,17,0.08)] sm:p-9 lg:col-span-7 lg:min-h-[480px]"
          >
            <ParallaxImage
              src={sunday.image}
              alt={sunday.imageAlt}
              sizes="(max-width: 1024px) 100vw, 58vw"
              vignette={false}
              className="!absolute inset-0 h-full w-full"
              imageClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/95 via-[#12100E]/50 to-[#12100E]/15 transition-opacity duration-500 group-hover:opacity-90" />

            <div className="relative z-10 max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E2A25E] backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5" />
                {sunday.scheduleLabel}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {sunday.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EC]/85 sm:text-base">
                {sunday.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E2A25E]">
                <span>Plan Your Sunday</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Mid-Week Service */}
          <Link
            href={midweek.href}
            data-gathering-card
            className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl bg-[#12100E] p-7 text-[#F7F3EC] shadow-[0_20px_50px_rgba(23,20,17,0.08)] sm:p-9 lg:col-span-5 lg:min-h-[480px]"
          >
            <ParallaxImage
              src={midweek.image}
              alt={midweek.imageAlt}
              sizes="(max-width: 1024px) 100vw, 42vw"
              vignette={false}
              className="!absolute inset-0 h-full w-full"
              imageClassName="transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/95 via-[#12100E]/55 to-[#12100E]/20 transition-opacity duration-500 group-hover:opacity-90" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E2A25E] backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5" />
                {midweek.scheduleLabel}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white">
                {midweek.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EC]/85">
                {midweek.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E2A25E]">
                <span>Join Prayer &amp; Training</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Youth LAUD Wide Banner */}
          <Link
            href={youth.href}
            data-gathering-card
            className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl bg-[#12100E] p-7 text-[#F7F3EC] shadow-[0_20px_50px_rgba(23,20,17,0.08)] sm:p-10 lg:col-span-12 lg:min-h-[390px]"
          >
            <ParallaxImage
              src={youth.image}
              alt={youth.imageAlt}
              sizes="100vw"
              vignette={false}
              className="!absolute inset-0 h-full w-full"
              imageClassName="object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#12100E]/95 via-[#12100E]/65 to-[#12100E]/20" />

            <div className="relative z-10 max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E2A25E] backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5" />
                {youth.scheduleLabel}
              </span>
              <h3 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {youth.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F3EC]/85 sm:text-base">
                {youth.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E2A25E]">
                <span>Connect with Youth LAUD</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
