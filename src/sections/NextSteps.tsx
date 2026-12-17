"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Church, Music, Users } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

const STEPS = [
  {
    number: "01",
    title: "Ask for Prayer",
    description:
      "Whatever season you are walking through, our pastors and intercessors would be honored to pray with and stand beside you.",
    cta: "Request Prayer",
    href: "/connect?topic=prayer",
    icon: Church,
  },
  {
    number: "02",
    title: "Join a LifeGroup",
    description:
      "Find genuine friendship, encouragement, and G12 discipleship in a small group where you can grow, laugh, and pray together.",
    cta: "Find a Group",
    href: "/connect?topic=lifegroup",
    icon: Users,
  },
  {
    number: "03",
    title: "Worship Music Workshops",
    description:
      "Steward your musical gifts for the glory of God through hands-on guitar, piano, bass, and drum training led by our worship team.",
    cta: "Explore Workshops",
    href: "/workshops",
    icon: Music,
  },
];

export function NextSteps() {
  return (
    <section className="relative bg-[#FAF7F2] py-24 text-[#171411] lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
            04 / Next Steps
          </p>
          <RevealText
            as="h2"
            text="Your Journey Starts Here"
            highlightWords={["Starts", "Here"]}
            className="mt-4 font-serif text-4xl font-semibold leading-[1.04] tracking-tight text-[#171411] sm:text-5xl"
          />
        </div>

        <RevealOnScroll
          staggerSelector="[data-step-item]"
          className="mt-14 grid grid-cols-1 divide-y divide-[#171411]/10 rounded-2xl border border-[#171411]/10 bg-white md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <Link
                key={step.number}
                href={step.href}
                data-step-item
                className="group flex flex-col justify-between p-8 transition-colors duration-300 hover:bg-[#FAF7F2] sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#5C534A]">
                      {step.number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7E8DA] text-[#C86A2B] transition-colors duration-300 group-hover:bg-[#C86A2B] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-8 font-serif text-2xl font-semibold tracking-tight text-[#171411] sm:text-3xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C534A] sm:text-base">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#C86A2B]">
                  <span className="editorial-underline">{step.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </Link>
            );
          })}
        </RevealOnScroll>
      </div>
    </section>
  );
}
