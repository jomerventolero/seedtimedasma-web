"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Play } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";
import { Magnetic } from "@/components/motion/Magnetic";
import { RevealText } from "@/components/motion/RevealText";
import { SANCTUARY_MONO_IMAGE_CLASS } from "@/components/motion/ParallaxImage";

gsap.registerPlugin(ScrollTrigger);

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(reduce);
    if (reduce) return;

    const ctx = gsap.context(() => {
      const introItems = sectionRef.current?.querySelectorAll("[data-hero-intro]");
      if (introItems && introItems.length) {
        gsap.from(introItems, {
          y: 22,
          opacity: 0,
          duration: 0.9,
          stagger: 0.09,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (mediaLayerRef.current && sectionRef.current) {
        gsap.fromTo(
          mediaLayerRef.current,
          { yPercent: 0, scale: 1.04 },
          {
            yPercent: 14,
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#12100E] pt-24 text-[#F7F3EC]"
    >
      {/* Background Media Layer */}
      <div
        ref={mediaLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {prefersReducedMotion ? (
          <Image
            src="/images/sunday-service.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className={`object-cover opacity-45 ${SANCTUARY_MONO_IMAGE_CLASS}`}
          />
        ) : (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/sunday-service.png"
            className="h-full w-full object-cover opacity-40"
          >
            <source src="/videos/fbreels.mp4" type="video/mp4" />
          </video>
        )}

        {/* Warm Sanctuary Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#12100E]/85 via-[#12100E]/65 to-[#12100E]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,106,43,0.22),transparent_60%)]" />
        <div className="sanctuary-grain absolute inset-0 opacity-[0.045]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <div
            data-hero-intro
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#E2A25E]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC]/90">
              Dasmariñas, Cavite &nbsp;&middot;&nbsp; Sunday Worship 10:00 AM
            </span>
          </div>

          <div className="mt-7">
            <RevealText
              as="h1"
              text="Seedtime & Harvest Church International"
              immediate
              delay={0.12}
              stagger={0.05}
              highlightWords={["Harvest", "International"]}
              highlightClassName="italic font-normal text-[#E2A25E]"
              className="font-serif text-[clamp(3rem,7.2vw,6.25rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-[#F7F3EC]"
            />
          </div>

          <p
            data-hero-intro
            className="mt-6 font-serif text-xl italic text-[#E2A25E] sm:text-2xl"
          >
            {CHURCH_INFO.tagline}
          </p>

          <p
            data-hero-intro
            className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F3EC]/80 sm:text-lg"
          >
            {CHURCH_INFO.welcomeDescription}
          </p>

          <div
            data-hero-intro
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.18}>
              <Link
                href="/connect?topic=visit"
                className="group inline-flex items-center gap-3 rounded-full bg-[#C86A2B] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] shadow-lg shadow-black/25 transition-all duration-300 hover:bg-[#B2581E]"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>

            <Magnetic strength={0.14}>
              <Link
                href="/livestream"
                className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-medium text-[#F7F3EC] backdrop-blur-sm transition-all duration-300 hover:border-[#E2A25E]/60 hover:bg-white/10"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                <span>Watch Online</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Schedule Strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#12100E]/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-[#B5ACA0]">
            <span>
              <strong className="font-medium text-[#F7F3EC]">Sun</strong> 10:00 AM
            </span>
            <span>
              <strong className="font-medium text-[#F7F3EC]">Wed</strong> 7:00 PM
            </span>
            <span>
              <strong className="font-medium text-[#F7F3EC]">Fri</strong> 6:00 PM
            </span>
          </div>

          <a
            href="#welcome-story"
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2A25E] transition-colors hover:text-white"
          >
            <span>Scroll to explore</span>
            <span className="relative block h-px w-10 overflow-hidden bg-white/25">
              <span className="absolute inset-y-0 left-0 w-full bg-[#E2A25E] transition-transform duration-500 group-hover:translate-x-2" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
