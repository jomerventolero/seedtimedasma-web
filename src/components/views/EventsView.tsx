"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
import {
  CHURCH_INFO,
  GatheringCategory,
  GatheringItem,
} from "@/lib/church-data";
import { cn } from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Magnetic } from "@/components/motion/Magnetic";

const CATEGORIES: Array<"All" | GatheringCategory> = [
  "All",
  "Worship",
  "Discipleship",
  "Youth",
  "Music",
];

export function EventsView({ gatherings }: { gatherings: GatheringItem[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | GatheringCategory>("All");

  const filtered =
    activeCategory === "All"
      ? gatherings
      : gatherings.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 text-[#171411]">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
          Events &amp; Weekly Gatherings
        </p>

        <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <RevealText
              as="h1"
              text="Weekly Rhythms of Worship & Fellowship"
              immediate
              highlightWords={["Worship", "Fellowship"]}
              className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#171411] sm:text-6xl"
            />
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#5C534A]">
            Every week at our sanctuary in Brgy. San Nicolas II, Dasmariñas, we gather to worship Jesus, grow in Scripture, and build lifelong community.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gatherings by category"
          className="mt-10 flex flex-wrap gap-2 border-y border-[#171411]/10 py-5"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  isSelected
                    ? "bg-[#171411] text-[#FAF7F2] shadow-sm"
                    : "border border-[#171411]/12 bg-white text-[#5C534A] hover:border-[#C86A2B]/50 hover:text-[#171411]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Gatherings Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {filtered.map((item) => {
              const isWorkshop = item.id === "music-workshops" || item.category === "Music";
              return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#171411]/10 bg-white shadow-[0_16px_45px_rgba(23,20,17,0.05)] transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(23,20,17,0.1)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#12100E]">
                  <ParallaxImage
                    src={item.image}
                    alt={item.imageAlt}
                    clipReveal={false}
                    parallax={false}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full"
                    imageClassName={cn(
                      "transition-transform duration-700 group-hover:scale-105 grayscale",
                      isWorkshop && "contrast-[1.12] brightness-[0.84]"
                    )}
                  />
                  {isWorkshop && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/45 via-transparent to-[#12100E]/20"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 sanctuary-grain opacity-25 mix-blend-overlay"
                      />
                    </>
                  )}
                  <div className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#12100E]/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2A25E] backdrop-blur-sm">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{item.scheduleLabel}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C86A2B]">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#5C534A]">
                        <Calendar className="h-3.5 w-3.5 text-[#C86A2B]" />
                        {item.day} &middot; {item.time}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171411]">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#171411]/10 pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#5C534A]">
                      <MapPin className="h-3.5 w-3.5 text-[#C86A2B]" />
                      {item.location}
                    </span>

                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#C86A2B] transition-colors hover:text-[#B2581E]"
                    >
                      <span>{item.id === "music-workshops" ? "View Workshops" : "Plan to Attend"}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Upcoming Special Announcements */}
      <section className="bg-[#F2EBE0] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-[#171411]/10 bg-[#12100E] p-8 text-[#F7F3EC] sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E2A25E]">
                  Special Gatherings &amp; Outreach
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                  Stay Updated on Conferences, Baptisms &amp; City Outreach
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#B5ACA0] sm:text-base">
                  For upcoming special gatherings, water baptisms, and church-wide announcements, follow our official Facebook and Instagram pages or reach out directly to our pastoral team.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Magnetic strength={0.16}>
                  <a
                    href={CHURCH_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C86A2B] px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#B2581E]"
                  >
                    <span>Facebook Updates</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Magnetic>
                <a
                  href={CHURCH_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#E2A25E]/60 hover:bg-white/10"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
