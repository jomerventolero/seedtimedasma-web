"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Drum, Guitar, KeyboardMusic, Music } from "lucide-react";
import { WorkshopItem } from "@/lib/church-data";
import { cn } from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Magnetic } from "@/components/motion/Magnetic";

function WorkshopIcon({ title }: { title: string }) {
  const lower = title.toLowerCase();
  if (lower.includes("piano") || lower.includes("key")) {
    return <KeyboardMusic className="h-5 w-5" />;
  }
  if (lower.includes("drum")) {
    return <Drum className="h-5 w-5" />;
  }
  return <Guitar className="h-5 w-5" />;
}

export function WorkshopsView({ workshops }: { workshops: WorkshopItem[] }) {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 text-[#171411]">
      {/* Editorial Header */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
          SHCI Worship Conservatory
        </p>

        <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <RevealText
              as="h1"
              text="Play to Glorify, Not Just Perform"
              immediate
              highlightWords={["Glorify,"]}
              className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#171411] sm:text-6xl"
            />
          </div>

          <p className="max-w-md text-base leading-relaxed text-[#5C534A]">
            Our Music Workshops equip servant-hearted musicians in guitar, piano, bass, and drums to steward their gifts and lead our church into God&rsquo;s presence.
          </p>
        </div>
      </section>

      {/* Workshop Sections */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 pb-24 sm:px-6 lg:space-y-24 lg:px-8">
        {workshops.map((workshop, index) => {
          const isImageLeft = index % 2 === 0;
          return (
            <RevealOnScroll
              key={workshop.id}
              className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#171411]/10 bg-white p-6 shadow-[0_20px_55px_rgba(23,20,17,0.05)] sm:p-10 lg:grid-cols-12 lg:gap-14"
            >
              <div
                className={cn(
                  "lg:col-span-6",
                  isImageLeft ? "lg:order-1" : "lg:order-2"
                )}
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#12100E]">
                  <ParallaxImage
                    src={workshop.imageUrl}
                    alt={workshop.imageAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[16/10] w-full rounded-2xl"
                    imageClassName="grayscale contrast-[1.12] brightness-[0.84] transition-transform duration-700 hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/45 via-transparent to-[#12100E]/20"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 sanctuary-grain opacity-25 mix-blend-overlay"
                  />
                </div>
              </div>

              <div
                className={cn(
                  "lg:col-span-6",
                  isImageLeft ? "lg:order-2" : "lg:order-1"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7E8DA] text-[#C86A2B]">
                    <WorkshopIcon title={workshop.title} />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#5C534A]">
                    {workshop.number} / {workshop.subtitle}
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-[#171411]">
                  {workshop.title}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-[#5C534A]">
                  {workshop.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {workshop.focusAreas.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-full border border-[#171411]/10 bg-[#FAF7F2] px-3.5 py-1.5 font-mono text-[11px] text-[#5C534A]"
                    >
                      {focus}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Magnetic strength={0.16}>
                    <Link
                      href="/connect?topic=workshops"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#171411] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#C86A2B]"
                    >
                      <span>Join {workshop.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </RevealOnScroll>
          );
        })}
      </section>

      {/* Piano Exercise Practice Callout */}
      <section className="bg-[#F2EBE0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-8 rounded-3xl bg-[#12100E] p-8 text-[#F7F3EC] sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E2A25E]">
                  <Music className="h-4 w-4" />
                  <span>Interactive Student Practice</span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ready to Test Your Major Scales?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B5ACA0] sm:text-base">
                  Piano workshop students can sharpen their key signatures and submit scale exercises online through our interactive assessment tool.
                </p>
              </div>

              <Magnetic strength={0.16}>
                <Link
                  href="/piano-exercise-one"
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#C86A2B] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#B2581E]"
                >
                  <span>Open Piano Scale Exercise</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
