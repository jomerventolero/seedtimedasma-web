"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  SANCTUARY_MONO_IMAGE_CLASS,
  SanctuaryGrainOverlay,
} from "@/components/motion/ParallaxImage";

const PILLARS = ["Christ-Centered", "Spirit-Filled", "Bible-Believing"] as const;

export function WelcomeStory({
  youtubeEmbedUrl = CHURCH_INFO.youtubeEmbedUrl,
}: {
  youtubeEmbedUrl?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="welcome-story"
      className="relative bg-[#FAF7F2] py-24 text-[#171411] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Framed 16:9 Church Welcome Theater */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#171411]/10 bg-[#12100E] p-2 shadow-[0_24px_70px_rgba(23,20,17,0.09)]">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#12100E]">
                {isPlaying ? (
                  <iframe
                    src={`${youtubeEmbedUrl}?autoplay=1&rel=0`}
                    title="Welcome to Seedtime & Harvest Church International"
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <Image
                      src="/images/our.jpg"
                      alt="Seedtime & Harvest Church International sanctuary family"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className={`object-cover transition-transform duration-700 hover:scale-[1.03] ${SANCTUARY_MONO_IMAGE_CLASS}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/75 via-[#12100E]/20 to-transparent" />
                    <SanctuaryGrainOverlay withVignette={false} />

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <Magnetic strength={0.22}>
                        <button
                          type="button"
                          onClick={() => setIsPlaying(true)}
                          aria-label="Play welcome message video"
                          className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-[#FAF7F2] text-[#171411] shadow-2xl transition-transform duration-300 hover:scale-105"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -inset-3 rounded-full border border-white/40 transition-transform duration-500 group-hover:scale-110"
                          />
                          <Play className="ml-1 h-7 w-7 fill-current text-[#C86A2B]" />
                        </button>
                      </Magnetic>
                      <span className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#F7F3EC]/90">
                        Watch Welcome Story
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </RevealOnScroll>

          {/* Editorial Copy */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
              01 / Welcome Home
            </p>

            <RevealText
              as="h2"
              text="New to Seedtime Dasma?"
              highlightWords={["Seedtime", "Dasma?"]}
              className="mt-4 font-serif text-4xl font-semibold leading-[1.04] tracking-tight text-[#171411] sm:text-5xl"
            />

            <RevealOnScroll delay={0.1}>
              <p className="mt-6 text-base leading-relaxed text-[#5C534A] sm:text-lg">
                At Seedtime &amp; Harvest Church International, we believe that every seed of faith planted in the hearts of people will bring a harvest of transformation, purpose, and eternal impact.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3 border-y border-[#171411]/10 py-5">
                {PILLARS.map((pillar) => (
                  <div key={pillar} className="text-left">
                    <span className="block font-serif text-lg font-semibold leading-tight text-[#171411]">
                      {pillar}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 text-sm font-semibold text-[#171411] transition-colors hover:text-[#C86A2B]"
                >
                  <span className="editorial-underline">Discover Our Story &amp; Values</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
