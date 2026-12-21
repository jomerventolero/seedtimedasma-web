import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Mail, MapPin, Youtube } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#C86A2B]/30 bg-[#12100E] text-[#F7F3EC]">
      <div className="sanctuary-grain pointer-events-none absolute inset-0 opacity-[0.035]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white p-0.5">
                <Image
                  src="/logo/shci-logo.png"
                  alt="SHCI Logo"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold leading-none tracking-tight text-[#F7F3EC]">
                  Seedtime &amp; Harvest
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2A25E]">
                  Church International
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#B5ACA0]">
              Building lives, transforming communities, and advancing God&rsquo;s kingdom through the power of His Word in Dasmariñas, Cavite.
            </p>

            <p className="font-serif text-base italic text-[#E2A25E]">
              &ldquo;{CHURCH_INFO.tagline}&rdquo;
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#B5ACA0]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/about" className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  Events &amp; Schedule
                </Link>
              </li>
              <li>
                <Link href="/livestream" className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  Watch Live
                </Link>
              </li>
              <li>
                <Link href="/workshops" className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  Music Workshops
                </Link>
              </li>
              <li>
                <Link href="/giving" className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  Giving
                </Link>
              </li>
              <li>
                <Link href="/connect" className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  Connect
                </Link>
              </li>
              <li>
                <Link href={CHURCH_INFO.portalUrl} className="text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]">
                  Member Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Weekly Gatherings */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#B5ACA0]">
              Weekly Gatherings
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <p className="font-medium text-[#F7F3EC]">Sunday Worship Service</p>
                <p className="font-mono text-xs text-[#E2A25E]">Sundays · 10:00 AM</p>
              </li>
              <li>
                <p className="font-medium text-[#F7F3EC]">Mid-Week Prayer &amp; Training</p>
                <p className="font-mono text-xs text-[#B5ACA0]">Wednesdays · 7:00 PM</p>
              </li>
              <li>
                <p className="font-medium text-[#F7F3EC]">Youth LAUD Gathering</p>
                <p className="font-mono text-xs text-[#B5ACA0]">Fridays · 6:00 PM</p>
              </li>
            </ul>
          </div>

          {/* Visit & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#B5ACA0]">
              Visit &amp; Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#B5ACA0]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E2A25E]" />
                <span>
                  {CHURCH_INFO.addressLine1}
                  <br />
                  {CHURCH_INFO.addressLine2}
                  <br />
                  {CHURCH_INFO.addressLine3}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E2A25E]" />
                <a
                  href={`mailto:${CHURCH_INFO.email}`}
                  className="break-all text-[#F7F3EC]/85 transition-colors hover:text-[#E2A25E]"
                >
                  {CHURCH_INFO.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={CHURCH_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SHCI on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2A25E] hover:bg-[#C86A2B]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={CHURCH_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow SHCI on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2A25E] hover:bg-[#C86A2B]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={CHURCH_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to SHCI on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E2A25E] hover:bg-[#C86A2B]"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Subtle Sanctuary Wordmark */}
        <div
          aria-hidden="true"
          className="mt-16 select-none overflow-hidden border-t border-white/10 pt-8 text-center"
        >
          <p className="font-serif text-[clamp(2.25rem,8vw,6.75rem)] font-semibold uppercase leading-none tracking-[0.06em] text-white/[0.045]">
            Seedtime &amp; Harvest
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#B5ACA0] sm:flex-row">
          <p>
            &copy; {currentYear} {CHURCH_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B5ACA0]/80">
            Dasmariñas · Cavite · Philippines
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
