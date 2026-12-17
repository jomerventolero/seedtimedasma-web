"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Database,
  Eye,
  EyeOff,
  FileText,
  ImageIcon,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Music,
  Pencil,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ImageUploadField,
  MediaQuotaInfo,
} from "@/components/admin/ImageUploadField";

type StudioTab =
  | "overview"
  | "pulpit"
  | "events"
  | "workshops"
  | "submissions"
  | "media"
  | "settings";

interface PulpitRow {
  id: string;
  title: string;
  speaker: string;
  excerpt: string;
  link: string;
  thumbnail: string;
  sort_order: number;
  published: boolean;
}

interface EventRow {
  id: string;
  title: string;
  category: string;
  day_label: string;
  time_label: string;
  schedule_label: string;
  description: string;
  location: string;
  image: string;
  image_alt: string;
  href: string;
  sort_order: number;
  published: boolean;
}

interface WorkshopRow {
  id: string;
  number_label: string;
  title: string;
  subtitle: string;
  description: string;
  image_url: string;
  image_alt: string;
  focus_areas: string[];
  sort_order: number;
  published: boolean;
}

interface ConnectRow {
  id: string;
  topic: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  visitor_address: string;
  status: "new" | "read" | "replied" | "archived";
  created_at: string;
}

interface PianoRow {
  id: string;
  student_name: string;
  answers: Record<string, string>;
  created_at: string;
}

interface MediaRow {
  id: string;
  filename: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
}

interface SiteSettings {
  youtubeEmbedUrl: string;
  gcashNumber: string;
  mayaNumber: string;
  quoteText: string;
  quoteAuthor: string;
}

interface OverviewPayload {
  pulpitMessages: PulpitRow[];
  events: EventRow[];
  workshops: WorkshopRow[];
  connectSubmissions: ConnectRow[];
  pianoSubmissions: PianoRow[];
  mediaAssets: MediaRow[];
  settings: SiteSettings;
  mediaQuota: MediaQuotaInfo;
}

const DEFAULT_QUOTA: MediaQuotaInfo = {
  count: 0,
  maxImages: 40,
  totalBytes: 0,
  maxTotalBytes: 20 * 1024 * 1024,
  maxFileBytes: 500 * 1024,
};

export function AdminStudio({
  initialAuthenticated,
  initialEmail,
}: {
  initialAuthenticated: boolean;
  initialEmail?: string;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail || "");
  const [loginEmail, setLoginEmail] = useState("seedtimeharvest2019@gmail.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<StudioTab>("overview");
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [data, setData] = useState<OverviewPayload | null>(null);

  // Forms state
  const [editingPulpitId, setEditingPulpitId] = useState<string | null>(null);
  const [pulpitForm, setPulpitForm] = useState({
    title: "",
    speaker: "Pastor Dhing Sarte",
    excerpt: "",
    link: "https://www.facebook.com/SHCIFAMILY",
    thumbnail: "/images/pulpit/pulpit-01.jpg",
    sort_order: 0,
    published: true,
  });

  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    category: "Worship",
    day_label: "Every Sunday",
    time_label: "10:30 AM",
    schedule_label: "SUN · 10:30 AM",
    description: "",
    location: "Main Sanctuary · San Nicolas II, Dasmariñas",
    image: "/images/sunday-service.png",
    image_alt: "",
    href: "/connect?topic=visit",
    sort_order: 0,
    published: true,
  });

  const [editingWorkshopId, setEditingWorkshopId] = useState<string | null>(null);
  const [workshopForm, setWorkshopForm] = useState({
    number_label: "05",
    title: "",
    subtitle: "Worship Training",
    description: "",
    image_url: "/images/guitar.jpg",
    image_alt: "",
    focus_areas_text: "Worship Chords, Rhythm, Team Dynamics",
    sort_order: 0,
    published: true,
  });

  const [submissionSubTab, setSubmissionSubTab] = useState<"connect" | "piano">("connect");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [copiedMediaId, setCopiedMediaId] = useState<string | null>(null);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>({
    youtubeEmbedUrl: "",
    gcashNumber: "",
    mayaNumber: "",
    quoteText: "",
    quoteAuthor: "",
  });

  const showToast = useCallback((type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const loadOverview = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to load studio data.");
      const payload = (await res.json()) as OverviewPayload;
      setData(payload);
      setSettingsForm(payload.settings);
    } catch (err) {
      showToast("err", err instanceof Error ? err.message : "Failed to load data.");
    } finally {
      setLoadingData(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (authenticated) {
      loadOverview();
    }
  }, [authenticated, loadOverview]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const payload = (await res.json()) as { ok?: boolean; email?: string; error?: string };
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || "Sign in failed.");
      }
      setAdminEmail(payload.email || loginEmail);
      setAuthenticated(true);
      setLoginPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  };

  const quota = data?.mediaQuota || DEFAULT_QUOTA;
  const bytesPercent = Math.min(
    100,
    Math.round((quota.totalBytes / Math.max(1, quota.maxTotalBytes)) * 100)
  );
  const countPercent = Math.min(
    100,
    Math.round((quota.count / Math.max(1, quota.maxImages)) * 100)
  );

  // --- Pulpit CRUD ---
  const savePulpit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingPulpitId
      ? `/api/admin/pulpit/${editingPulpitId}`
      : "/api/admin/pulpit";
    const method = editingPulpitId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pulpitForm),
    });
    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      showToast("err", err.error || "Could not save message.");
      return;
    }

    showToast("ok", editingPulpitId ? "Pulpit message updated." : "Pulpit message added.");
    setEditingPulpitId(null);
    setPulpitForm({
      title: "",
      speaker: "Pastor Dhing Sarte",
      excerpt: "",
      link: "https://www.facebook.com/SHCIFAMILY",
      thumbnail: "/images/pulpit/pulpit-01.jpg",
      sort_order: 0,
      published: true,
    });
    await loadOverview();
  };

  const togglePulpitPublished = async (item: PulpitRow) => {
    await fetch(`/api/admin/pulpit/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !item.published }),
    });
    await loadOverview();
  };

  const deletePulpit = async (id: string) => {
    await fetch(`/api/admin/pulpit/${id}`, { method: "DELETE" });
    showToast("ok", "Pulpit message deleted.");
    await loadOverview();
  };

  // --- Events CRUD ---
  const saveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingEventId
      ? `/api/admin/events/${editingEventId}`
      : "/api/admin/events";
    const method = editingEventId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...eventForm,
        image_alt: eventForm.image_alt || eventForm.title,
      }),
    });
    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      showToast("err", err.error || "Could not save event.");
      return;
    }

    showToast("ok", editingEventId ? "Event updated." : "Event added.");
    setEditingEventId(null);
    setEventForm({
      title: "",
      category: "Worship",
      day_label: "Every Sunday",
      time_label: "10:30 AM",
      schedule_label: "SUN · 10:30 AM",
      description: "",
      location: "Main Sanctuary · San Nicolas II, Dasmariñas",
      image: "/images/sunday-service.png",
      image_alt: "",
      href: "/connect?topic=visit",
      sort_order: 0,
      published: true,
    });
    await loadOverview();
  };

  const toggleEventPublished = async (item: EventRow) => {
    await fetch(`/api/admin/events/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !item.published }),
    });
    await loadOverview();
  };

  const deleteEvent = async (id: string) => {
    await fetch(`/api/admin/events/${id}`, { method: "DELETE" });
    showToast("ok", "Event deleted.");
    await loadOverview();
  };

  // --- Workshops CRUD ---
  const saveWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingWorkshopId
      ? `/api/admin/workshops/${editingWorkshopId}`
      : "/api/admin/workshops";
    const method = editingWorkshopId ? "PUT" : "POST";

    const focusAreas = workshopForm.focus_areas_text
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        number_label: workshopForm.number_label,
        title: workshopForm.title,
        subtitle: workshopForm.subtitle,
        description: workshopForm.description,
        image_url: workshopForm.image_url,
        image_alt: workshopForm.image_alt || workshopForm.title,
        focus_areas: focusAreas,
        sort_order: workshopForm.sort_order,
        published: workshopForm.published,
      }),
    });
    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      showToast("err", err.error || "Could not save workshop.");
      return;
    }

    showToast("ok", editingWorkshopId ? "Workshop updated." : "Workshop added.");
    setEditingWorkshopId(null);
    setWorkshopForm({
      number_label: "05",
      title: "",
      subtitle: "Worship Training",
      description: "",
      image_url: "/images/guitar.jpg",
      image_alt: "",
      focus_areas_text: "Worship Chords, Rhythm, Team Dynamics",
      sort_order: 0,
      published: true,
    });
    await loadOverview();
  };

  const toggleWorkshopPublished = async (item: WorkshopRow) => {
    await fetch(`/api/admin/workshops/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !item.published }),
    });
    await loadOverview();
  };

  const deleteWorkshop = async (id: string) => {
    await fetch(`/api/admin/workshops/${id}`, { method: "DELETE" });
    showToast("ok", "Workshop deleted.");
    await loadOverview();
  };

  // --- Submissions ---
  const updateSubmissionStatus = async (
    id: string,
    status: ConnectRow["status"]
  ) => {
    await fetch(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await loadOverview();
  };

  const deleteSubmission = async (id: string, type: "connect" | "piano") => {
    await fetch(`/api/admin/submissions/${id}?type=${type}`, {
      method: "DELETE",
    });
    showToast("ok", "Submission deleted.");
    await loadOverview();
  };

  // --- Media ---
  const deleteMedia = async (id: string) => {
    await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    showToast("ok", "Media asset deleted and storage freed.");
    await loadOverview();
  };

  const copyMediaUrl = async (id: string) => {
    const url = `/api/media/${id}`;
    await navigator.clipboard.writeText(url);
    setCopiedMediaId(id);
    setTimeout(() => setCopiedMediaId(null), 1800);
  };

  // --- Settings ---
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsForm),
    });
    if (!res.ok) {
      showToast("err", "Failed to save settings.");
      return;
    }
    showToast("ok", "Site settings saved to Neon.");
    await loadOverview();
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#12100E] px-4 py-12 text-[#F7F3EC]">
        <div className="w-full max-w-md rounded-3xl border border-white/12 bg-[#1A1714] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.45)] sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-0.5">
              <Image
                src="/logo/shci-logo.png"
                alt="SHCI Logo"
                width={40}
                height={40}
                className="h-9 w-9 object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E2A25E]">
                Seedtime &amp; Harvest
              </p>
              <h1 className="font-serif text-2xl font-semibold text-[#F7F3EC]">
                Admin Studio
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#B5ACA0]">
            Sign in to manage pulpit messages, weekly events, workshops, media uploads, and church form submissions.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-[#B5ACA0]">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#12100E] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#E2A25E] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-medium text-[#B5ACA0]">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                placeholder="Enter studio password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#12100E] px-4 py-3 text-sm text-[#F7F3EC] focus:border-[#E2A25E] focus:outline-none"
              />
            </div>

            {loginError && (
              <p role="alert" className="rounded-xl bg-red-950/70 px-3.5 py-2.5 text-xs text-red-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#C86A2B] py-3.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#B2581E] disabled:opacity-60"
            >
              {loggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{loggingIn ? "Signing In..." : "Enter Admin Studio"}</span>
            </button>
          </form>

          <div className="mt-7 border-t border-white/10 pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-[#B5ACA0] transition-colors hover:text-[#E2A25E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Church Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navTabs: Array<{ id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "pulpit", label: "Pulpit Messages", icon: FileText },
    { id: "events", label: "Events", icon: Calendar },
    { id: "workshops", label: "Workshops", icon: Music },
    { id: "submissions", label: "Form Inbox", icon: Inbox },
    { id: "media", label: "Media Library", icon: ImageIcon },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const newConnectCount = (data?.connectSubmissions || []).filter(
    (s) => s.status === "new"
  ).length;

  const filteredConnect = (data?.connectSubmissions || []).filter((s) =>
    statusFilter === "all" ? true : s.status === statusFilter
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#171411] lg:flex-row">
      {/* Dark Sanctuary Sidebar */}
      <aside className="flex flex-col justify-between bg-[#12100E] px-5 py-6 text-[#F7F3EC] lg:w-68 lg:shrink-0">
        <div>
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-0.5">
                <Image
                  src="/logo/shci-logo.png"
                  alt="SHCI"
                  width={36}
                  height={36}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold leading-none">
                  SHCI Studio
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E2A25E]">
                  Neon PostgreSQL
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Admin Studio sections" className="mt-6 flex flex-wrap gap-1.5 lg:flex-col">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#C86A2B] text-[#FAF7F2]"
                      : "text-[#B5ACA0] hover:bg-white/5 hover:text-[#F7F3EC]"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === "submissions" && newConnectCount > 0 && (
                    <span className="rounded-full bg-[#FAF7F2] px-2 py-0.5 font-mono text-[10px] font-bold text-[#171411]">
                      {newConnectCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
          <div className="rounded-2xl bg-[#1A1714] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-[#B5ACA0]">
              <span>Free Tier Media</span>
              <span className="font-mono text-[#E2A25E]">
                {quota.count}/{quota.maxImages}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={cn(
                  "h-full transition-all",
                  bytesPercent >= 95
                    ? "bg-red-500"
                    : bytesPercent >= 75
                    ? "bg-amber-400"
                    : "bg-[#E2A25E]"
                )}
                style={{ width: `${Math.max(bytesPercent, countPercent)}%` }}
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-[#B5ACA0]">
              {(quota.totalBytes / (1024 * 1024)).toFixed(2)} MB /{" "}
              {Math.round(quota.maxTotalBytes / (1024 * 1024))} MB
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-[#B5ACA0]">
            <Link href="/" className="hover:text-[#E2A25E]">
              &larr; View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 text-[#B5ACA0] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <div className="flex-1 px-4 py-8 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-6xl">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171411]/10 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C86A2B]">
                Signed in as {adminEmail}
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                {navTabs.find((t) => t.id === activeTab)?.label}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              {loadingData && <Loader2 className="h-4 w-4 animate-spin text-[#C86A2B]" />}
              {toast && (
                <div
                  role="status"
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-medium",
                    toast.type === "ok"
                      ? "bg-emerald-100 text-emerald-900"
                      : "bg-red-100 text-red-900"
                  )}
                >
                  {toast.text}
                </div>
              )}
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="mt-8 space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#171411]/10 bg-white p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                    Pulpit Messages
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold">
                    {data?.pulpitMessages.length ?? 0}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#171411]/10 bg-white p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                    Events &amp; Services
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold">
                    {data?.events.length ?? 0}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#171411]/10 bg-white p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                    Connect &amp; Visits
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold">
                    {data?.connectSubmissions.length ?? 0}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#171411]/10 bg-white p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                    Piano Exercises
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold">
                    {data?.pianoSubmissions.length ?? 0}
                  </p>
                </div>
              </div>

              {/* Neon Free Tier Quota Card */}
              <div className="rounded-3xl border border-[#171411]/10 bg-white p-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7E8DA] text-[#C86A2B]">
                      <Database className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold">
                        Neon Free-Tier Image Upload Budget
                      </h2>
                      <p className="text-xs text-[#5C534A]">
                        Auto-compressed to WebP/JPEG (&le; 500 KB per file &middot; {quota.maxImages} images &middot; 20 MB total cap)
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("media")}
                    className="rounded-full bg-[#171411] px-5 py-2 text-xs font-medium text-[#FAF7F2] hover:bg-[#C86A2B]"
                  >
                    Manage Media Library
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-medium">
                      <span>Uploaded Images</span>
                      <span className="font-mono">
                        {quota.count} / {quota.maxImages}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#F2EBE0]">
                      <div
                        className="h-full bg-[#C86A2B]"
                        style={{ width: `${countPercent}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium">
                      <span>Storage Used</span>
                      <span className="font-mono">
                        {(quota.totalBytes / (1024 * 1024)).toFixed(2)} MB /{" "}
                        {Math.round(quota.maxTotalBytes / (1024 * 1024))} MB
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#F2EBE0]">
                      <div
                        className={cn(
                          "h-full",
                          bytesPercent >= 95
                            ? "bg-red-600"
                            : bytesPercent >= 75
                            ? "bg-amber-500"
                            : "bg-[#3E5641]"
                        )}
                        style={{ width: `${bytesPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PULPIT MESSAGES TAB */}
          {activeTab === "pulpit" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={savePulpit}
                className="space-y-4 rounded-3xl border border-[#171411]/10 bg-white p-6 lg:col-span-5"
              >
                <h2 className="font-serif text-2xl font-semibold">
                  {editingPulpitId ? "Edit Pulpit Message" : "Add Pulpit Message"}
                </h2>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Title *
                  </label>
                  <input
                    required
                    value={pulpitForm.title}
                    onChange={(e) => setPulpitForm({ ...pulpitForm, title: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Speaker
                  </label>
                  <input
                    value={pulpitForm.speaker}
                    onChange={(e) => setPulpitForm({ ...pulpitForm, speaker: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Short Excerpt
                  </label>
                  <textarea
                    rows={3}
                    value={pulpitForm.excerpt}
                    onChange={(e) => setPulpitForm({ ...pulpitForm, excerpt: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Post / Watch Link
                  </label>
                  <input
                    value={pulpitForm.link}
                    onChange={(e) => setPulpitForm({ ...pulpitForm, link: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <ImageUploadField
                  label="Message Graphic"
                  value={pulpitForm.thumbnail}
                  onChange={(url) => setPulpitForm({ ...pulpitForm, thumbnail: url })}
                  quota={quota}
                  onUploaded={() => loadOverview()}
                />

                <div className="flex items-center justify-between pt-2">
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={pulpitForm.published}
                      onChange={(e) =>
                        setPulpitForm({ ...pulpitForm, published: e.target.checked })
                      }
                    />
                    <span>Published</span>
                  </label>

                  <div className="flex gap-2">
                    {editingPulpitId && (
                      <button
                        type="button"
                        onClick={() => setEditingPulpitId(null)}
                        className="rounded-full border border-[#171411]/15 px-4 py-2 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C86A2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B2581E]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{editingPulpitId ? "Update" : "Publish"}</span>
                    </button>
                  </div>
                </div>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {(data?.pulpitMessages || []).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#171411]/10 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-16 w-16 shrink-0 rounded-xl bg-[#12100E] object-contain"
                      />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C86A2B]">
                          {item.speaker}
                        </p>
                        <h3 className="font-serif text-lg font-semibold leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => togglePulpitPublished(item)}
                        aria-label={item.published ? "Unpublish" : "Publish"}
                        className="rounded-full border border-[#171411]/12 p-2 hover:bg-[#FAF7F2]"
                      >
                        {item.published ? (
                          <Eye className="h-4 w-4 text-[#3E5641]" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-[#5C534A]" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPulpitId(item.id);
                          setPulpitForm({
                            title: item.title,
                            speaker: item.speaker,
                            excerpt: item.excerpt,
                            link: item.link,
                            thumbnail: item.thumbnail,
                            sort_order: item.sort_order,
                            published: item.published,
                          });
                        }}
                        aria-label="Edit"
                        className="rounded-full border border-[#171411]/12 p-2 hover:bg-[#FAF7F2]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePulpit(item.id)}
                        aria-label="Delete"
                        className="rounded-full border border-red-200 p-2 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EVENTS TAB */}
          {activeTab === "events" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={saveEvent}
                className="space-y-4 rounded-3xl border border-[#171411]/10 bg-white p-6 lg:col-span-5"
              >
                <h2 className="font-serif text-2xl font-semibold">
                  {editingEventId ? "Edit Event / Gathering" : "Add Event / Gathering"}
                </h2>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Title *
                  </label>
                  <input
                    required
                    value={eventForm.title}
                    onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                      Category
                    </label>
                    <select
                      value={eventForm.category}
                      onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                    >
                      <option value="Worship">Worship</option>
                      <option value="Discipleship">Discipleship</option>
                      <option value="Youth">Youth</option>
                      <option value="Music">Music</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                      Badge Label
                    </label>
                    <input
                      value={eventForm.schedule_label}
                      onChange={(e) =>
                        setEventForm({ ...eventForm, schedule_label: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                      Day
                    </label>
                    <input
                      value={eventForm.day_label}
                      onChange={(e) => setEventForm({ ...eventForm, day_label: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                      Time
                    </label>
                    <input
                      value={eventForm.time_label}
                      onChange={(e) => setEventForm({ ...eventForm, time_label: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={eventForm.description}
                    onChange={(e) =>
                      setEventForm({ ...eventForm, description: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <ImageUploadField
                  label="Event Image"
                  value={eventForm.image}
                  onChange={(url) => setEventForm({ ...eventForm, image: url })}
                  quota={quota}
                  onUploaded={() => loadOverview()}
                />

                <div className="flex items-center justify-between pt-2">
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={eventForm.published}
                      onChange={(e) =>
                        setEventForm({ ...eventForm, published: e.target.checked })
                      }
                    />
                    <span>Published</span>
                  </label>

                  <div className="flex gap-2">
                    {editingEventId && (
                      <button
                        type="button"
                        onClick={() => setEditingEventId(null)}
                        className="rounded-full border border-[#171411]/15 px-4 py-2 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C86A2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B2581E]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{editingEventId ? "Update" : "Save Event"}</span>
                    </button>
                  </div>
                </div>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {(data?.events || []).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#171411]/10 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-16 w-20 shrink-0 rounded-xl bg-[#12100E] object-cover"
                      />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C86A2B]">
                          {item.category} &middot; {item.schedule_label}
                        </p>
                        <h3 className="font-serif text-lg font-semibold leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleEventPublished(item)}
                        className="rounded-full border border-[#171411]/12 p-2 hover:bg-[#FAF7F2]"
                      >
                        {item.published ? (
                          <Eye className="h-4 w-4 text-[#3E5641]" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-[#5C534A]" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEventId(item.id);
                          setEventForm({
                            title: item.title,
                            category: item.category,
                            day_label: item.day_label,
                            time_label: item.time_label,
                            schedule_label: item.schedule_label,
                            description: item.description,
                            location: item.location,
                            image: item.image,
                            image_alt: item.image_alt,
                            href: item.href,
                            sort_order: item.sort_order,
                            published: item.published,
                          });
                        }}
                        className="rounded-full border border-[#171411]/12 p-2 hover:bg-[#FAF7F2]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteEvent(item.id)}
                        className="rounded-full border border-red-200 p-2 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WORKSHOPS TAB */}
          {activeTab === "workshops" && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <form
                onSubmit={saveWorkshop}
                className="space-y-4 rounded-3xl border border-[#171411]/10 bg-white p-6 lg:col-span-5"
              >
                <h2 className="font-serif text-2xl font-semibold">
                  {editingWorkshopId ? "Edit Workshop" : "Add Workshop"}
                </h2>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                      No.
                    </label>
                    <input
                      value={workshopForm.number_label}
                      onChange={(e) =>
                        setWorkshopForm({ ...workshopForm, number_label: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                      Title *
                    </label>
                    <input
                      required
                      value={workshopForm.title}
                      onChange={(e) =>
                        setWorkshopForm({ ...workshopForm, title: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Subtitle
                  </label>
                  <input
                    value={workshopForm.subtitle}
                    onChange={(e) =>
                      setWorkshopForm({ ...workshopForm, subtitle: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={workshopForm.description}
                    onChange={(e) =>
                      setWorkshopForm({ ...workshopForm, description: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Focus Areas (comma separated)
                  </label>
                  <input
                    value={workshopForm.focus_areas_text}
                    onChange={(e) =>
                      setWorkshopForm({ ...workshopForm, focus_areas_text: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>

                <ImageUploadField
                  label="Workshop Photo"
                  value={workshopForm.image_url}
                  onChange={(url) => setWorkshopForm({ ...workshopForm, image_url: url })}
                  quota={quota}
                  onUploaded={() => loadOverview()}
                />

                <div className="flex items-center justify-between pt-2">
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={workshopForm.published}
                      onChange={(e) =>
                        setWorkshopForm({ ...workshopForm, published: e.target.checked })
                      }
                    />
                    <span>Published</span>
                  </label>

                  <div className="flex gap-2">
                    {editingWorkshopId && (
                      <button
                        type="button"
                        onClick={() => setEditingWorkshopId(null)}
                        className="rounded-full border border-[#171411]/15 px-4 py-2 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C86A2B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#B2581E]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{editingWorkshopId ? "Update" : "Save Workshop"}</span>
                    </button>
                  </div>
                </div>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {(data?.workshops || []).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#171411]/10 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="h-16 w-20 shrink-0 rounded-xl bg-[#12100E] object-cover"
                      />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C86A2B]">
                          {item.number_label} / {item.subtitle}
                        </p>
                        <h3 className="font-serif text-lg font-semibold leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleWorkshopPublished(item)}
                        className="rounded-full border border-[#171411]/12 p-2 hover:bg-[#FAF7F2]"
                      >
                        {item.published ? (
                          <Eye className="h-4 w-4 text-[#3E5641]" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-[#5C534A]" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingWorkshopId(item.id);
                          setWorkshopForm({
                            number_label: item.number_label,
                            title: item.title,
                            subtitle: item.subtitle,
                            description: item.description,
                            image_url: item.image_url,
                            image_alt: item.image_alt,
                            focus_areas_text: Array.isArray(item.focus_areas)
                              ? item.focus_areas.join(", ")
                              : "",
                            sort_order: item.sort_order,
                            published: item.published,
                          });
                        }}
                        className="rounded-full border border-[#171411]/12 p-2 hover:bg-[#FAF7F2]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteWorkshop(item.id)}
                        className="rounded-full border border-red-200 p-2 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUBMISSIONS INBOX TAB */}
          {activeTab === "submissions" && (
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSubmissionSubTab("connect")}
                    className={cn(
                      "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em]",
                      submissionSubTab === "connect"
                        ? "bg-[#171411] text-[#FAF7F2]"
                        : "border border-[#171411]/12 bg-white text-[#5C534A]"
                    )}
                  >
                    Connect &amp; Visits ({data?.connectSubmissions.length ?? 0})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmissionSubTab("piano")}
                    className={cn(
                      "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em]",
                      submissionSubTab === "piano"
                        ? "bg-[#171411] text-[#FAF7F2]"
                        : "border border-[#171411]/12 bg-white text-[#5C534A]"
                    )}
                  >
                    Piano Exercises ({data?.pianoSubmissions.length ?? 0})
                  </button>
                </div>

                {submissionSubTab === "connect" && (
                  <div className="flex flex-wrap gap-1.5">
                    {["all", "new", "read", "replied", "archived"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase",
                          statusFilter === st
                            ? "bg-[#C86A2B] text-white"
                            : "bg-white text-[#5C534A]"
                        )}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {submissionSubTab === "connect" ? (
                <div className="space-y-4">
                  {filteredConnect.length === 0 ? (
                    <div className="rounded-3xl border border-[#171411]/10 bg-white p-10 text-center text-sm text-[#5C534A]">
                      No connect or visit submissions found.
                    </div>
                  ) : (
                    filteredConnect.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-2xl border border-[#171411]/10 bg-white p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-[#F7E8DA] px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C86A2B]">
                                {sub.topic}
                              </span>
                              <span className="font-mono text-[11px] text-[#5C534A]">
                                {new Date(sub.created_at).toLocaleString()}
                              </span>
                            </div>
                            <h3 className="mt-2 font-serif text-2xl font-semibold">
                              {sub.name}
                            </h3>
                            <p className="text-xs text-[#5C534A]">
                              {sub.email} {sub.phone ? `· ${sub.phone}` : ""}
                            </p>
                            {sub.visitor_address && (
                              <p className="mt-1 text-xs text-[#3E5641]">
                                <strong>Origin:</strong> {sub.visitor_address}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={sub.status}
                              onChange={(e) =>
                                updateSubmissionStatus(
                                  sub.id,
                                  e.target.value as ConnectRow["status"]
                                )
                              }
                              className="rounded-full border border-[#171411]/15 bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium"
                            >
                              <option value="new">New</option>
                              <option value="read">Read</option>
                              <option value="replied">Replied</option>
                              <option value="archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => deleteSubmission(sub.id, "connect")}
                              className="rounded-full border border-red-200 p-2 text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-4 rounded-xl bg-[#FAF7F2] p-4 text-sm leading-relaxed text-[#171411]">
                          {sub.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {(data?.pianoSubmissions || []).length === 0 ? (
                    <div className="rounded-3xl border border-[#171411]/10 bg-white p-10 text-center text-sm text-[#5C534A]">
                      No piano scale exercise submissions yet.
                    </div>
                  ) : (
                    (data?.pianoSubmissions || []).map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-2xl border border-[#171411]/10 bg-white p-6"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-serif text-2xl font-semibold">
                              {sub.student_name}
                            </h3>
                            <p className="font-mono text-xs text-[#5C534A]">
                              {new Date(sub.created_at).toLocaleString()}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteSubmission(sub.id, "piano")}
                            className="rounded-full border border-red-200 p-2 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                          {Object.entries(sub.answers || {}).map(([key, val]) => (
                            <div
                              key={key}
                              className="rounded-xl bg-[#FAF7F2] px-3 py-2 font-mono text-xs"
                            >
                              <span className="block text-[10px] uppercase text-[#C86A2B]">
                                {key.replace("_answer", "")}
                              </span>
                              <span className="text-[#171411]">{val || "—"}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {/* MEDIA LIBRARY TAB */}
          {activeTab === "media" && (
            <div className="mt-8 space-y-6">
              <div className="rounded-3xl border border-[#171411]/10 bg-white p-6">
                <ImageUploadField
                  label="Upload New Image to Neon Free Tier"
                  value=""
                  onChange={() => loadOverview()}
                  quota={quota}
                  onUploaded={() => loadOverview()}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                {(data?.mediaAssets || []).map((asset) => (
                  <div
                    key={asset.id}
                    className="overflow-hidden rounded-2xl border border-[#171411]/10 bg-white"
                  >
                    <div className="relative aspect-square bg-[#12100E]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/api/media/${asset.id}`}
                        alt={asset.filename}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-4">
                      <p className="truncate text-sm font-semibold">{asset.filename}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#5C534A]">
                        {Math.round(asset.size_bytes / 1024)} KB &middot; {asset.mime_type}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => copyMediaUrl(asset.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#171411]/15 px-3.5 py-1.5 text-xs font-medium hover:bg-[#FAF7F2]"
                        >
                          {copiedMediaId === asset.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span>Copied URL</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy URL</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMedia(asset.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === "settings" && (
            <form
              onSubmit={saveSettings}
              className="mt-8 max-w-2xl space-y-5 rounded-3xl border border-[#171411]/10 bg-white p-7"
            >
              <h2 className="font-serif text-2xl font-semibold">
                Sanctuary Site Settings
              </h2>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                  Featured YouTube Embed URL
                </label>
                <input
                  value={settingsForm.youtubeEmbedUrl}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, youtubeEmbedUrl: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    GCash Number
                  </label>
                  <input
                    value={settingsForm.gcashNumber}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, gcashNumber: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-2.5 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                    Maya Number
                  </label>
                  <input
                    value={settingsForm.mayaNumber}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, mayaNumber: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-2.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                  Sanctuary Quote
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.quoteText}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, quoteText: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5C534A]">
                  Quote Author
                </label>
                <input
                  value={settingsForm.quoteAuthor}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, quoteAuthor: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#171411]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-[#C86A2B] px-7 py-3 text-sm font-semibold text-white hover:bg-[#B2581E]"
              >
                Save Site Settings
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
