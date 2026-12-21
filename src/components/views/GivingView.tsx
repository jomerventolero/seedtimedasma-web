"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy, HeartHandshake, MapPin } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";

interface WalletCardProps {
  name: string;
  subtitle: string;
  number: string;
  logoSrc: string;
  logoAlt: string;
  accentBg: string;
  badgeText: string;
}

function WalletCard({
  name,
  subtitle,
  number,
  logoSrc,
  logoAlt,
  accentBg,
  badgeText,
}: WalletCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-[#171411]/10 bg-white p-8 shadow-[0_20px_55px_rgba(23,20,17,0.06)] transition-shadow duration-300 hover:shadow-[0_28px_70px_rgba(23,20,17,0.1)] sm:p-10">
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${accentBg}`}>
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />
          </div>
          <span className="rounded-full bg-[#FAF7F2] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C534A]">
            {badgeText}
          </span>
        </div>

        <h2 className="mt-7 font-serif text-3xl font-semibold tracking-tight text-[#171411]">
          {name}
        </h2>
        <p className="mt-2 text-sm text-[#5C534A]">{subtitle}</p>
      </div>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#171411]/10 bg-[#FAF7F2] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C534A]">
            Account Number
          </span>
          <p className="mt-1 font-mono text-xl font-semibold tracking-wide text-[#171411]">
            {number}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171411] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#C86A2B]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-300" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Number</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function GivingView({
  gcashNumber,
  mayaNumber,
}: {
  gcashNumber: string;
  mayaNumber: string;
}) {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 text-[#171411]">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-8 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
          Generosity &amp; Stewardship
        </p>

        <div className="mt-5">
          <RevealText
            as="h1"
            text="Give With a Grateful Heart"
            immediate
            highlightWords={["Grateful", "Heart"]}
            className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#171411] sm:text-6xl"
          />
        </div>

        <blockquote className="mx-auto mt-7 max-w-2xl font-serif text-xl italic leading-relaxed text-[#5C534A] sm:text-2xl">
          &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo;
          <footer className="mt-3 font-mono text-xs not-italic uppercase tracking-[0.2em] text-[#C86A2B]">
            — 2 Corinthians 9:7
          </footer>
        </blockquote>
      </section>

      {/* Digital Giving Options */}
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
        <RevealOnScroll
          staggerSelector="[data-wallet-wrap]"
          className="grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <div data-wallet-wrap>
            <WalletCard
              name="GCash"
              subtitle="Send your tithes, offerings, or love gifts via GCash."
              number={gcashNumber}
              logoSrc="/gcash.svg"
              logoAlt="GCash logo"
              accentBg="bg-blue-50"
              badgeText="E-Wallet"
            />
          </div>

          <div data-wallet-wrap>
            <WalletCard
              name="Maya"
              subtitle="Send your tithes, offerings, or love gifts via Maya."
              number={mayaNumber}
              logoSrc="/maya.svg"
              logoAlt="Maya logo"
              accentBg="bg-emerald-50"
              badgeText="E-Wallet"
            />
          </div>
        </RevealOnScroll>
      </section>

      {/* Why We Give & In-Person Giving */}
      <section className="bg-[#F2EBE0] py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#171411]/10 bg-white p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7E8DA] text-[#C86A2B]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-[#171411]">
                Why We Give
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5C534A]">
                Giving is an act of worship that helps support our ministry and enables us to continue spreading God&rsquo;s Word, discipling believers, and serving families across Dasmariñas.
              </p>
            </div>

            <div className="rounded-3xl border border-[#171411]/10 bg-white p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7E8DA] text-[#C86A2B]">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-[#171411]">
                In-Person Giving
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5C534A]">
                You may also give in person during our Sunday Worship Service (10:00 AM) at {CHURCH_INFO.fullAddress}. Have questions about giving?{" "}
                <Link href="/connect" className="font-semibold text-[#C86A2B] underline-offset-4 hover:underline">
                  Message our team
                </Link>
                .
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
