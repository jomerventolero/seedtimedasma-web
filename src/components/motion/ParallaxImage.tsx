"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export const SANCTUARY_MONO_IMAGE_CLASS =
  "grayscale contrast-[1.12] brightness-[0.84]";

export function SanctuaryGrainOverlay({
  withVignette = true,
}: {
  withVignette?: boolean;
}) {
  return (
    <>
      {withVignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12100E]/45 via-transparent to-[#12100E]/20"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 sanctuary-grain opacity-25 mix-blend-overlay"
      />
    </>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
  clipReveal?: boolean;
  monochrome?: boolean;
  vignette?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  parallax = true,
  clipReveal = true,
  monochrome = true,
  vignette = true,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const mediaWrap = mediaWrapRef.current;
    if (!container || !mediaWrap) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (clipReveal) {
        gsap.fromTo(
          container,
          { clipPath: "inset(12% 0% 0% 0%)", opacity: 0.35 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.05,
            ease: "power4.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: container,
              start: "top 86%",
              once: true,
            },
          }
        );

        gsap.from(mediaWrap, {
          scale: 1.1,
          duration: 1.2,
          ease: "power4.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 86%",
            once: true,
          },
        });
      }

      if (parallax) {
        gsap.fromTo(
          mediaWrap,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [clipReveal, parallax]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden",
        monochrome && "bg-[#12100E]",
        className
      )}
    >
      <div ref={mediaWrapRef} className="relative h-[108%] w-full -top-[4%] will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover",
            monochrome && SANCTUARY_MONO_IMAGE_CLASS,
            imageClassName
          )}
        />
      </div>
      {monochrome && <SanctuaryGrainOverlay withVignette={vignette} />}
    </div>
  );
}
