"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  highlightWords?: string[];
  highlightClassName?: string;
}

export function RevealText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  immediate = false,
  highlightWords = [],
  highlightClassName = "italic text-[#C86A2B]",
}: RevealTextProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wordNodes = el.querySelectorAll<HTMLElement>("[data-reveal-word]");
    if (!wordNodes.length) return;

    if (reduceMotion) {
      gsap.set(wordNodes, { clearProps: "all", yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const animationVars: gsap.TweenVars = {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        delay,
        stagger,
        ease: "power4.out",
        clearProps: "transform",
      };

      if (!immediate) {
        animationVars.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.from(wordNodes, animationVars);
    }, rootRef);

    return () => ctx.revert();
  }, [delay, stagger, immediate, text]);

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      aria-label={text}
      className={cn(className)}
    >
      <span aria-hidden="true" className="inline">
        {words.map((word, index) => {
          const cleanWord = word.replace(/[.,!?;:—–'"“”‘’]/g, "").toLowerCase();
          const isHighlighted = highlightWords.some(
            (target) => target.toLowerCase() === cleanWord
          );

          return (
            <React.Fragment key={`${word}-${index}`}>
              <span className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]">
                <span
                  data-reveal-word
                  className={cn(
                    "inline-block will-change-transform",
                    isHighlighted && highlightClassName
                  )}
                >
                  {word}
                </span>
              </span>
              {index < words.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
