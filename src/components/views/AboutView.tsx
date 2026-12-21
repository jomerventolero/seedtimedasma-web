"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CHURCH_INFO, CORE_VALUES, FAMILY_INVITATIONS } from "@/lib/church-data";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Magnetic } from "@/components/motion/Magnetic";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 text-[#171411]">
      {/* Editorial Header */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
          About SHCI &nbsp;&middot;&nbsp; Dasmariñas, Cavite
        </p>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <RevealText
              as="h1"
              text="A Christ-Centered Family in Dasmariñas"
              immediate
              highlightWords={["Christ-Centered", "Family"]}
              className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#171411] sm:text-6xl lg:text-7xl"
            />
          </div>

          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[#5C534A]">
              {CHURCH_INFO.welcomeDescription}
            </p>
          </div>
        </div>

        {/* Framed Hero Image */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#171411]/10 bg-[#F2EBE0] p-2 shadow-[0_24px_70px_rgba(23,20,17,0.08)]">
          <ParallaxImage
            src="/images/ourvalues.png"
            alt="Seedtime & Harvest Church International worship and fellowship"
            priority
            sizes="100vw"
            className="aspect-[16/9] w-full rounded-2xl lg:aspect-[21/9]"
            imageClassName="transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </section>

      {/* Five Core Values */}
      <section className="bg-[#F2EBE0] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
                01 / Our Values
              </p>
              <RevealText
                as="h2"
                text="What Anchors Our Community"
                highlightWords={["Anchors"]}
                className="mt-4 font-serif text-4xl font-semibold leading-[1.04] tracking-tight text-[#171411] sm:text-5xl"
              />
              <p className="mt-5 text-base leading-relaxed text-[#5C534A]">
                Every ministry, cell group, and outreach at Seedtime &amp; Harvest flows from five biblical convictions that shape how we love God and serve our city.
              </p>
            </div>

            <RevealOnScroll
              staggerSelector="[data-value-row]"
              className="divide-y divide-[#171411]/10 border-y border-[#171411]/10 lg:col-span-8"
            >
              {CORE_VALUES.map((value) => (
                <div
                  key={value.number}
                  data-value-row
                  className="group grid grid-cols-1 gap-4 py-7 transition-colors duration-300 hover:bg-white/50 sm:grid-cols-12 sm:items-baseline sm:px-4"
                >
                  <span className="font-mono text-xs tracking-[0.2em] text-[#C86A2B] sm:col-span-2">
                    {value.number}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#171411] transition-colors group-hover:text-[#C86A2B] sm:col-span-4 sm:text-3xl">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C534A] sm:col-span-6 sm:text-base">
                    {value.description}
                  </p>
                </div>
              ))}
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Join the Family */}
      <section className="bg-[#FAF7F2] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
                02 / Join The Family
              </p>
              <RevealText
                as="h2"
                text="You're Not Just a Visitor—You're Family"
                highlightWords={["Family"]}
                className="mt-4 font-serif text-4xl font-semibold leading-[1.04] tracking-tight text-[#171411] sm:text-5xl"
              />

              <RevealOnScroll delay={0.1}>
                <p className="mt-6 text-base leading-relaxed text-[#5C534A] sm:text-lg">
                  Whether you&rsquo;re exploring faith for the first time or looking for a place to serve, you&rsquo;ll find belonging here. We invite you to:
                </p>

                <ul className="mt-7 space-y-3.5">
                  {FAMILY_INVITATIONS.map((invite) => (
                    <li
                      key={invite}
                      className="flex items-start gap-3 text-base text-[#171411]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C86A2B]" />
                      <span>{invite}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 border-l-2 border-[#C86A2B] pl-4 font-serif text-xl italic text-[#171411]">
                  Come plant your faith with us—and watch God bring a harvest!
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Magnetic strength={0.18}>
                    <Link
                      href="/connect?topic=visit"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#C86A2B] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#B2581E]"
                    >
                      <span>Plan Your Visit</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Magnetic>

                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171411]/15 bg-white px-7 py-3.5 text-sm font-medium text-[#171411] transition-colors hover:border-[#C86A2B] hover:text-[#C86A2B]"
                  >
                    <span>See Weekly Schedule</span>
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#171411]/10 bg-white p-2 shadow-[0_24px_70px_rgba(23,20,17,0.08)]">
                <ParallaxImage
                  src="/images/joinus.jpg"
                  alt="Join the Seedtime & Harvest Church International family"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[3/2] w-full rounded-2xl"
                  imageClassName="transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
