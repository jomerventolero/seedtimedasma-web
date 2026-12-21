"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Facebook, Radio, Youtube } from "lucide-react";
import { CHURCH_INFO, SERMON_GALLERY, SermonReflection } from "@/lib/church-data";
import type { YoutubeLiveStatus } from "@/lib/youtube-live";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  SANCTUARY_MONO_IMAGE_CLASS,
  SanctuaryGrainOverlay,
} from "@/components/motion/ParallaxImage";

interface CountdownState {
  isLiveWindow: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getNextSundayCountdown(): CountdownState {
  const nowUtcMs = Date.now();
  const manilaOffsetMs = 8 * 60 * 60 * 1000;
  const manilaNow = new Date(nowUtcMs + manilaOffsetMs);

  const day = manilaNow.getUTCDay();
  const hour = manilaNow.getUTCHours();
  const minute = manilaNow.getUTCMinutes();
  const totalMinutesToday = hour * 60 + minute;

  if (day === 0 && totalMinutesToday >= 10 * 60 && totalMinutesToday < 12 * 60) {
    return { isLiveWindow: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let daysUntilSunday = (7 - day) % 7;
  if (day === 0 && totalMinutesToday >= 12 * 60) {
    daysUntilSunday = 7;
  }

  const targetManila = new Date(
    Date.UTC(
      manilaNow.getUTCFullYear(),
      manilaNow.getUTCMonth(),
      manilaNow.getUTCDate() + daysUntilSunday,
      10,
      0,
      0
    )
  );

  const diffMs = Math.max(0, targetManila.getTime() - manilaNow.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);

  return {
    isLiveWindow: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

interface LivestreamViewProps {
  pulpitMessages: SermonReflection[];
  youtubeEmbedUrl: string;
}

export function LivestreamView({
  pulpitMessages,
  youtubeEmbedUrl,
}: LivestreamViewProps) {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);
  const [liveStatus, setLiveStatus] = useState<YoutubeLiveStatus | null>(null);
  const [showFeaturedOverride, setShowFeaturedOverride] = useState(false);
  const lastCheckedAtRef = useRef(0);

  useEffect(() => {
    setCountdown(getNextSundayCountdown());
    const timer = setInterval(() => {
      setCountdown(getNextSundayCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let activeController: AbortController | null = null;
    let isUnmounted = false;

    const checkLive = async () => {
      if (isUnmounted) return;
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;
      lastCheckedAtRef.current = Date.now();

      try {
        const res = await fetch("/api/youtube/live", {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as Partial<YoutubeLiveStatus>;
        if (!isUnmounted && typeof data.isLive === "boolean") {
          setLiveStatus({
            isLive: data.isLive,
            videoId: typeof data.videoId === "string" ? data.videoId : null,
            embedUrl: typeof data.embedUrl === "string" ? data.embedUrl : null,
            watchUrl: typeof data.watchUrl === "string" ? data.watchUrl : null,
            title: typeof data.title === "string" ? data.title : null,
            checkedAt:
              typeof data.checkedAt === "string"
                ? data.checkedAt
                : new Date().toISOString(),
          });
          if (!data.isLive) {
            setShowFeaturedOverride(false);
          }
        }
      } catch (err) {
        if ((err as Error)?.name !== "AbortError") {
          // Keep current state / clean Admin Studio fallback on network error
        }
      }
    };

    checkLive();

    const pollTimer = setInterval(() => {
      if (document.visibilityState === "visible") {
        checkLive();
      }
    }, 90_000);

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() - lastCheckedAtRef.current > 60_000
      ) {
        checkLive();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isUnmounted = true;
      activeController?.abort();
      clearInterval(pollTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const isChannelLive = Boolean(liveStatus?.isLive && liveStatus.embedUrl);
  const isShowingLive = isChannelLive && !showFeaturedOverride;
  const activeEmbedSrc =
    isShowingLive && liveStatus?.embedUrl
      ? `${liveStatus.embedUrl}?rel=0&autoplay=1&mute=1`
      : `${youtubeEmbedUrl}?rel=0`;
  const activeIframeKey =
    isShowingLive && liveStatus?.videoId ? liveStatus.videoId : youtubeEmbedUrl;
  const activeIframeTitle =
    isShowingLive && liveStatus?.title
      ? liveStatus.title
      : "Seedtime & Harvest Church International Featured Broadcast";
  const youtubeCtaHref =
    isChannelLive && liveStatus?.watchUrl
      ? liveStatus.watchUrl
      : CHURCH_INFO.socials.youtube;

  const allMessages = [...pulpitMessages, ...SERMON_GALLERY];

  return (
    <div className="min-h-screen bg-[#12100E] pt-28 text-[#F7F3EC]">
      {/* Dark Sanctuary Theater Hero */}
      <section className="relative overflow-hidden pb-20 pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,106,43,0.18),transparent_60%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                {isChannelLive ? (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 animate-pulse rounded-full bg-red-500"
                  />
                ) : (
                  <Radio
                    className={`h-3.5 w-3.5 ${
                      countdown?.isLiveWindow ? "animate-pulse text-emerald-400" : "text-[#E2A25E]"
                    }`}
                  />
                )}
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC]/90">
                  {isChannelLive
                    ? "Live Now on YouTube"
                    : countdown?.isLiveWindow
                      ? "Sunday Worship Service · Live Window"
                      : "SHCI Online Sanctuary · Sundays 10:00 AM PHT"}
                </span>
              </div>

              <div className="mt-6">
                <RevealText
                  as="h1"
                  text="Worship With Us From Anywhere"
                  immediate
                  highlightWords={["Anywhere"]}
                  highlightClassName="italic font-normal text-[#E2A25E]"
                  className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#F7F3EC] sm:text-6xl"
                />
              </div>
            </div>

            {/* Live Broadcast Status / Next Service Countdown */}
            <div className="rounded-2xl border border-white/12 bg-[#1A1714] px-6 py-5 lg:max-w-sm">
              {isChannelLive ? (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-400">
                    YouTube Live Broadcast
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-[#F7F3EC]">
                    Streaming Live Now
                  </p>
                  {liveStatus?.title ? (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#B5ACA0]">
                      {liveStatus.title}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setShowFeaturedOverride((prev) => !prev)}
                    className="mt-3 text-xs font-medium text-[#E2A25E] underline-offset-4 transition-colors hover:text-[#F7F3EC] hover:underline"
                  >
                    {showFeaturedOverride
                      ? "Return to Live Stream"
                      : "Watch Featured Video"}
                  </button>
                </>
              ) : (
                <>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B5ACA0]">
                    {countdown?.isLiveWindow ? "Service In Progress" : "Next Sunday Worship"}
                  </p>

                  {countdown ? (
                    countdown.isLiveWindow ? (
                      <p className="mt-2 font-serif text-2xl font-semibold text-emerald-400">
                        Gathering Live Now
                      </p>
                    ) : (
                      <div className="mt-2 flex items-baseline gap-4 font-mono">
                        <div>
                          <span className="text-2xl font-semibold text-[#F7F3EC]">
                            {String(countdown.days).padStart(2, "0")}
                          </span>
                          <span className="ml-1 text-[10px] text-[#B5ACA0]">D</span>
                        </div>
                        <div>
                          <span className="text-2xl font-semibold text-[#F7F3EC]">
                            {String(countdown.hours).padStart(2, "0")}
                          </span>
                          <span className="ml-1 text-[10px] text-[#B5ACA0]">H</span>
                        </div>
                        <div>
                          <span className="text-2xl font-semibold text-[#F7F3EC]">
                            {String(countdown.minutes).padStart(2, "0")}
                          </span>
                          <span className="ml-1 text-[10px] text-[#B5ACA0]">M</span>
                        </div>
                        <div>
                          <span className="text-2xl font-semibold text-[#E2A25E]">
                            {String(countdown.seconds).padStart(2, "0")}
                          </span>
                          <span className="ml-1 text-[10px] text-[#B5ACA0]">S</span>
                        </div>
                      </div>
                    )
                  ) : (
                    <p className="mt-2 font-mono text-lg text-[#F7F3EC]">Sundays · 10:00 AM</p>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Cinema Video Theater */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/12 bg-[#1A1714] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
              <iframe
                key={activeIframeKey}
                src={activeEmbedSrc}
                title={activeIframeTitle}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          {/* Stream Channels CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-12">
            <p className="max-w-xl text-sm leading-relaxed text-[#B5ACA0]">
              When our YouTube channel goes live, this player switches automatically to the broadcast — and we also stream on Facebook Live. Need prayer while watching? Our pastors are ready to connect with you.
            </p>

            <div className="flex flex-wrap gap-3">
              <Magnetic strength={0.16}>
                <a
                  href={CHURCH_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C86A2B] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#B2581E]"
                >
                  <Facebook className="h-4 w-4" />
                  <span>Watch on Facebook Live</span>
                </a>
              </Magnetic>

              <a
                href={youtubeCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-[#F7F3EC] transition-colors hover:border-[#E2A25E]/60 hover:bg-white/10"
              >
                <Youtube className="h-4 w-4" />
                <span>{isChannelLive ? "Watch Live on YouTube" : "YouTube Channel"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Sermon Reflections */}
      <section className="bg-[#FAF7F2] py-24 text-[#171411]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#171411]/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
                Sermon Archive &amp; Reflections
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#171411]">
                Recent Messages From the Pulpit
              </h2>
            </div>

            <Link
              href="/connect?topic=prayer"
              className="text-sm font-semibold text-[#C86A2B] transition-colors hover:text-[#B2581E]"
            >
              Need Prayer? Send a Request &rarr;
            </Link>
          </div>

          <RevealOnScroll
            staggerSelector="[data-sermon-card]"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {allMessages.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                data-sermon-card
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#171411]/10 bg-white shadow-[0_12px_36px_rgba(23,20,17,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(23,20,17,0.1)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#12100E]">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-contain transition-transform duration-700 group-hover:scale-[1.03] ${SANCTUARY_MONO_IMAGE_CLASS}`}
                  />
                  <SanctuaryGrainOverlay />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C86A2B]">
                      <span>{item.speaker ?? "Message Reflection"}</span>
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#171411] transition-colors group-hover:text-[#C86A2B]">
                      {item.title}
                    </h3>
                    {item.excerpt && (
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5C534A]">
                        {item.excerpt}
                      </p>
                    )}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#171411] transition-colors group-hover:text-[#C86A2B]">
                    <span>Read Full Post</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
