"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  stagger?: number;
  staggerSelector?: string;
}

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  y = 24,
  stagger = 0.06,
  staggerSelector,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const targets = staggerSelector
      ? Array.from(el.querySelectorAll<HTMLElement>(staggerSelector))
      : [el];

    if (!targets.length) return;

    const revealed = new WeakSet<HTMLElement>();

    const animateIn = (items: HTMLElement[]) => {
      const toAnimate = items.filter((item) => !revealed.has(item));
      if (!toAnimate.length) return;

      toAnimate.forEach((item) => revealed.add(item));

      gsap.to(toAnimate, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        delay,
        stagger: staggerSelector ? stagger : 0,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    };

    // Hide only elements currently below the viewport fold; keep visible/above-fold elements shown
    const belowFold: HTMLElement[] = [];
    for (const target of targets) {
      const rect = target.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        gsap.set(target, { y, opacity: 0 });
        belowFold.push(target);
      } else {
        revealed.add(target);
      }
    }

    if (!belowFold.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleNow: HTMLElement[] = [];
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            const target = entry.target as HTMLElement;
            visibleNow.push(target);
            observer.unobserve(target);
          }
        }
        if (visibleNow.length) {
          animateIn(visibleNow);
        }
      },
      {
        rootMargin: "0px 0px -32px 0px",
        threshold: 0.01,
      }
    );

    belowFold.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      gsap.killTweensOf(targets);
    };
  }, [delay, y, stagger, staggerSelector]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
