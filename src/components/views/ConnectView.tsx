"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Send } from "lucide-react";
import { CHURCH_INFO } from "@/lib/church-data";
import { cn } from "@/lib/utils";
import { RevealText } from "@/components/motion/RevealText";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import { PlanVisitDirections } from "@/components/connect/PlanVisitDirections";

type TopicKey = "visit" | "prayer" | "lifegroup" | "workshops" | "general";

const TOPICS: Array<{
  key: TopicKey;
  label: string;
  placeholder: string;
}> = [
  {
    key: "visit",
    label: "Plan a Visit",
    placeholder: "Let us know which Sunday you'd like to visit or if you're bringing family or friends...",
  },
  {
    key: "prayer",
    label: "Prayer Request",
    placeholder: "Share what you'd like our pastoral team to pray with you about...",
  },
  {
    key: "lifegroup",
    label: "Join a LifeGroup",
    placeholder: "Tell us a little about yourself so we can connect you with a nearby LifeGroup...",
  },
  {
    key: "workshops",
    label: "Music Workshops",
    placeholder: "Which instrument workshop are you interested in (Guitar, Piano, Bass, or Drums)?",
  },
  {
    key: "general",
    label: "General Message",
    placeholder: "Write your message or question for our church team...",
  },
];

function ConnectContent() {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic") as TopicKey | null;

  const [selectedTopic, setSelectedTopic] = useState<TopicKey>("visit");
  const [visitorAddress, setVisitorAddress] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "", // honeypot
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  useEffect(() => {
    if (topicParam && TOPICS.some((t) => t.key === topicParam)) {
      setSelectedTopic(topicParam);
    }
  }, [topicParam]);

  const activeTopicObj = TOPICS.find((t) => t.key === selectedTopic) || TOPICS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/connect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic: activeTopicObj.label,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          visitorAddress,
          website: formData.website,
        }),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "", website: "" });
    } catch (error) {
      setStatus("error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 text-[#171411]">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C86A2B]">
          Connect With Us
        </p>

        <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <RevealText
              as="h1"
              text="We'd Love to Welcome You Home"
              immediate
              highlightWords={["Welcome", "Home"]}
              className="font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#171411] sm:text-6xl"
            />
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#5C534A]">
            Whether you&rsquo;re planning your first Sunday visit, requesting prayer, or looking for a LifeGroup, send us a note and our team will respond warmly.
          </p>
        </div>
      </section>

      {/* Main Two-Column Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <RevealOnScroll className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#171411]/10 bg-white p-7 shadow-[0_20px_55px_rgba(23,20,17,0.06)] sm:p-10"
            >
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                  How Can We Serve You?
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const isActive = selectedTopic === topic.key;
                    return (
                      <button
                        key={topic.key}
                        type="button"
                        onClick={() => setSelectedTopic(topic.key)}
                        className={cn(
                          "rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm",
                          isActive
                            ? "bg-[#171411] text-[#FAF7F2]"
                            : "border border-[#171411]/12 bg-[#FAF7F2] text-[#5C534A] hover:border-[#C86A2B]/50 hover:text-[#171411]"
                        )}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#171411]">
                    Full Name <span className="text-[#C86A2B]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Juan Dela Cruz"
                    className="mt-2 block w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#171411] placeholder:text-[#5C534A]/60 focus:border-[#C86A2B] focus:bg-white focus:outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#171411]">
                      Email Address <span className="text-[#C86A2B]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="you@example.com"
                      className="mt-2 block w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#171411] placeholder:text-[#5C534A]/60 focus:border-[#C86A2B] focus:bg-white focus:outline-none"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#171411]">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="+63 9XX XXX XXXX"
                      className="mt-2 block w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#171411] placeholder:text-[#5C534A]/60 focus:border-[#C86A2B] focus:bg-white focus:outline-none"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#171411]">
                    Message <span className="text-[#C86A2B]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder={activeTopicObj.placeholder}
                    className="mt-2 block w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#171411] placeholder:text-[#5C534A]/60 focus:border-[#C86A2B] focus:bg-white focus:outline-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {visitorAddress && (
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#3E5641]/20 bg-[#3E5641]/5 px-3.5 py-2.5 text-xs text-[#3E5641]">
                    <span className="line-clamp-1">
                      <strong>Starting area attached:</strong> {visitorAddress}
                    </span>
                    <button
                      type="button"
                      onClick={() => setVisitorAddress("")}
                      className="shrink-0 font-medium underline"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Honeypot anti-bot field (hidden from real users) */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>
              </div>

              <div className="mt-7">
                <Magnetic strength={0.12} className="w-full">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C86A2B] px-6 py-4 text-sm font-semibold text-[#FAF7F2] shadow-md transition-colors hover:bg-[#B2581E] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  <p>
                    Thank you for reaching out! Your message has been received and our team will be in touch soon.
                  </p>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  We could not send your message right now. Please try again or email us directly at{" "}
                  <a
                    href={`mailto:${CHURCH_INFO.email}`}
                    className="font-semibold underline"
                  >
                    {CHURCH_INFO.email}
                  </a>
                  .
                </div>
              )}
            </form>
          </RevealOnScroll>

          {/* Contact Details + Responsive Map */}
          <RevealOnScroll delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#171411]/10 bg-[#F2EBE0] p-7 sm:p-9">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C86A2B]">
                Sanctuary Details
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171411]">
                Visit Us This Sunday
              </h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C86A2B]" />
                  <div>
                    <p className="font-semibold text-[#171411]">Address</p>
                    <p className="mt-1 leading-relaxed text-[#5C534A]">
                      {CHURCH_INFO.name}
                      <br />
                      {CHURCH_INFO.addressLine1}, {CHURCH_INFO.addressLine2}
                      <br />
                      {CHURCH_INFO.addressLine3}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C86A2B]" />
                  <div>
                    <p className="font-semibold text-[#171411]">Service Times</p>
                    <p className="mt-1 leading-relaxed text-[#5C534A]">
                      Sunday Worship · 10:00 AM
                      <br />
                      Mid-Week Prayer &amp; Training · Wed 7:00 PM
                      <br />
                      Youth LAUD · Fri 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C86A2B]" />
                  <div>
                    <p className="font-semibold text-[#171411]">Email</p>
                    <a
                      href={`mailto:${CHURCH_INFO.email}`}
                      className="mt-1 inline-block break-all text-[#5C534A] transition-colors hover:text-[#C86A2B]"
                    >
                      {CHURCH_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive OpenStreetMap Sanctuary Directions */}
            <PlanVisitDirections onOriginResolved={setVisitorAddress} />
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}

export default function ConnectPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF7F2] pt-28 text-sm text-[#5C534A]">
          Loading connect form...
        </div>
      }
    >
      <ConnectContent />
    </Suspense>
  );
}
