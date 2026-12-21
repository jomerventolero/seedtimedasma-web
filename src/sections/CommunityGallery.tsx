"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CHURCH_INFO, SERMON_GALLERY, SermonReflection } from "@/lib/church-data";
import { RevealText } from "@/components/motion/RevealText";
import {
  SANCTUARY_MONO_IMAGE_CLASS,
  SanctuaryGrainOverlay,
} from "@/components/motion/ParallaxImage";

gsap.registerPlugin(ScrollTrigger);

function GalleryCard({ item }: { item: SermonReflection }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1A1714] transition-colors duration-300 hover:border-[#E2A25E]/40 sm:w-[320px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#12100E]">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 270px, 320px"
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${SANCTUARY_MONO_IMAGE_CLASS}`}
        />
        <SanctuaryGrainOverlay />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <h3 className="font-serif text-xl font-semibold leading-snug text-[#F7F3EC] transition-colors group-hover:text-[#E2A25E]">
          {item.title}
        </h3>
        <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2A25E]">
          <span>Read Reflection</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}

export function CommunityGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowOneRef = useRef<HTMLDivElement>(null);
  const rowTwoRef = useRef<HTMLDivElement>(null);

  const firstRow = SERMON_GALLERY.slice(0, 5);
  const secondRow = SERMON_GALLERY.slice(5, 10);

  useEffect(() => {
    const section = sectionRef.current;
    const rowOne = rowOneRef.current;
    const rowTwo = rowTwoRef.current;
    if (!section || !rowOne || !rowTwo) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    if (reduceMotion || isSmallScreen) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rowOne,
        { xPercent: 4 },
        {
          xPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        rowTwo,
        { xPercent: -12 },
        {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141210] py-24 text-[#F7F3EC] lg:py-32"
    >
      <div className="sanctuary-grain pointer-events-none absolute inset-0 opacity-[0.04]" />

      {/* Section Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E2A25E]">
              03 / Word &amp; Community
            </p>
            <RevealText
              as="h2"
              text="Life Inside Our Church Family"
              highlightWords={["Church", "Family"]}
              highlightClassName="italic font-normal text-[#E2A25E]"
              className="mt-4 font-serif text-4xl font-semibold leading-[1.04] tracking-tight text-[#F7F3EC] sm:text-5xl"
            />
          </div>

          <a
            href={CHURCH_INFO.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#E2A25E] transition-colors hover:text-white"
          >
            <span className="editorial-underline">Follow @SHCIFAMILY</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Desktop Scrubbed Opposing Tracks */}
      <div className="relative z-10 mt-14 hidden space-y-6 md:block">
        <div
          ref={rowOneRef}
          className="flex gap-6 px-8 will-change-transform"
        >
          {firstRow.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        <div
          ref={rowTwoRef}
          className="flex gap-6 px-8 will-change-transform"
        >
          {secondRow.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Mobile Touch-Swipe Strip */}
      <div className="no-scrollbar relative z-10 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:hidden">
        {SERMON_GALLERY.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
