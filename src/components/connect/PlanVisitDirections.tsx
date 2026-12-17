"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Loader2,
  MapPin,
  Navigation,
  Search,
} from "lucide-react";
import type { MapOrigin } from "@/components/connect/SanctuaryDirectionsMap";

const SanctuaryDirectionsMap = dynamic(
  () => import("@/components/connect/SanctuaryDirectionsMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] w-full items-center justify-center rounded-2xl bg-[#EAE2D6] text-xs uppercase tracking-[0.18em] text-[#5C534A] sm:h-[360px]">
        Loading Sanctuary Map...
      </div>
    ),
  }
);

const CHURCH_LAT = 14.3162976;
const CHURCH_LNG = 120.9683693;

interface GeocodeCandidate {
  displayName: string;
  lat: number;
  lng: number;
}

interface RouteStep {
  instruction: string;
  distanceMeters: number;
  roadName: string;
}

interface RouteSummary {
  distanceMeters: number;
  durationSeconds: number;
  coordinates: Array<[number, number]>;
  steps: RouteStep[];
  fallback: boolean;
}

interface PlanVisitDirectionsProps {
  onOriginResolved?: (addressLabel: string) => void;
}

function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function formatDuration(seconds: number): string {
  const mins = Math.max(1, Math.round(seconds / 60));
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hrs} hr ${rem} min` : `${hrs} hr`;
}

export function PlanVisitDirections({ onOriginResolved }: PlanVisitDirectionsProps) {
  const [addressQuery, setAddressQuery] = useState("");
  const [candidates, setCandidates] = useState<GeocodeCandidate[]>([]);
  const [origin, setOrigin] = useState<MapOrigin | null>(null);
  const [route, setRoute] = useState<RouteSummary | null>(null);
  const [loadingGeo, setLoadingGeo] = useState(false);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showSteps, setShowSteps] = useState(false);

  const computeRoute = async (selected: MapOrigin) => {
    setOrigin(selected);
    setCandidates([]);
    setLoadingRoute(true);
    setErrorMessage("");
    onOriginResolved?.(selected.label);

    try {
      const res = await fetch(
        `/api/directions/route?fromLat=${selected.lat}&fromLng=${selected.lng}`
      );
      if (!res.ok) throw new Error("Unable to calculate route.");
      const data = (await res.json()) as RouteSummary;
      setRoute(data);
    } catch {
      setErrorMessage("Could not load driving route right now. Try opening in Maps below.");
    } finally {
      setLoadingRoute(false);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setErrorMessage("Geolocation is not supported by your browser. Enter your address instead.");
      return;
    }

    setLoadingGeo(true);
    setErrorMessage("");
    setCandidates([]);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        let label = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

        try {
          const revRes = await fetch(`/api/directions/geocode?lat=${lat}&lng=${lng}`);
          if (revRes.ok) {
            const revData = (await revRes.json()) as { displayName?: string };
            if (revData.displayName) {
              label = revData.displayName;
              setAddressQuery(revData.displayName);
            }
          }
        } catch {
          // Keep coordinate label fallback
        }

        setLoadingGeo(false);
        await computeRoute({ lat, lng, label });
      },
      () => {
        setLoadingGeo(false);
        setErrorMessage(
          "Location access was denied or unavailable. Please type your home address below."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleAddressSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = addressQuery.trim();
    if (!trimmed) {
      setErrorMessage("Please enter your home address or barangay.");
      return;
    }

    setLoadingGeo(true);
    setErrorMessage("");
    setCandidates([]);

    try {
      const res = await fetch(
        `/api/directions/geocode?q=${encodeURIComponent(trimmed)}`
      );
      if (!res.ok) throw new Error("Address search failed.");
      const data = (await res.json()) as { results?: GeocodeCandidate[] };
      const results = data.results || [];

      if (!results.length) {
        setErrorMessage(
          "No matching Philippine address found. Try including your barangay or city (e.g., Salitran, Dasmariñas, Cavite)."
        );
        return;
      }

      if (results.length === 1) {
        await computeRoute({
          lat: results[0].lat,
          lng: results[0].lng,
          label: results[0].displayName,
        });
      } else {
        setCandidates(results);
      }
    } catch {
      setErrorMessage("Unable to look up that address right now. Please try again.");
    } finally {
      setLoadingGeo(false);
    }
  };

  const osmUrl = origin
    ? `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${origin.lat}%2C${origin.lng}%3B${CHURCH_LAT}%2C${CHURCH_LNG}`
    : `https://www.openstreetmap.org/?mlat=${CHURCH_LAT}&mlon=${CHURCH_LNG}#map=16/${CHURCH_LAT}/${CHURCH_LNG}`;

  const googleMapsUrl = origin
    ? `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${CHURCH_LAT},${CHURCH_LNG}`
    : `https://www.google.com/maps/search/?api=1&query=${CHURCH_LAT},${CHURCH_LNG}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#171411]/10 bg-white p-5 shadow-[0_20px_55px_rgba(23,20,17,0.06)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C86A2B]">
            Sanctuary Directions · OpenStreetMap
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#171411]">
            Find Your Way to Church
          </h3>
        </div>

        <button
          type="button"
          onClick={handleUseCurrentLocation}
          disabled={loadingGeo || loadingRoute}
          className="inline-flex items-center gap-2 rounded-full bg-[#12100E] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#C86A2B] disabled:opacity-60"
        >
          {loadingGeo ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Compass className="h-3.5 w-3.5 text-[#E2A25E]" />
          )}
          <span>Use My Location</span>
        </button>
      </div>

      {/* Address Input Form */}
      <form onSubmit={handleAddressSearch} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C534A]" />
          <input
            type="text"
            value={addressQuery}
            onChange={(e) => setAddressQuery(e.target.value)}
            placeholder="Enter home address (e.g., Imus, Cavite or Salitran)"
            aria-label="Your starting address"
            className="w-full rounded-full border border-[#171411]/15 bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#171411] placeholder:text-[#5C534A]/70 focus:border-[#C86A2B] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loadingGeo || loadingRoute}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C86A2B] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#B2581E] disabled:opacity-60"
        >
          {loadingRoute ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Navigation className="h-4 w-4" />
          )}
          <span>Get Directions</span>
        </button>
      </form>

      {/* Disambiguation Candidates */}
      {candidates.length > 0 && (
        <div className="mt-3 rounded-2xl border border-[#171411]/10 bg-[#FAF7F2] p-3">
          <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C534A]">
            Select Your Starting Location
          </p>
          <div className="space-y-1">
            {candidates.map((item, idx) => (
              <button
                key={`${item.lat}-${item.lng}-${idx}`}
                type="button"
                onClick={() => {
                  setAddressQuery(item.displayName);
                  computeRoute({
                    lat: item.lat,
                    lng: item.lng,
                    label: item.displayName,
                  });
                }}
                className="flex w-full items-start gap-2 rounded-xl px-3 py-2 text-left text-xs text-[#171411] transition-colors hover:bg-white"
              >
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C86A2B]" />
                <span className="line-clamp-2">{item.displayName}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {errorMessage && (
        <p role="alert" className="mt-3 rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
          {errorMessage}
        </p>
      )}

      {/* Interactive Map */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#171411]/10">
        <SanctuaryDirectionsMap
          origin={origin}
          routeCoordinates={route?.coordinates || []}
          isFallbackRoute={route?.fallback}
        />
      </div>

      {/* Route Summary & Turn-by-Turn Steps */}
      {route && origin && (
        <div className="mt-4 rounded-2xl border border-[#171411]/10 bg-[#FAF7F2] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C534A]">
                {route.fallback ? "Estimated Direct Distance" : "Recommended Drive"}
              </p>
              <p className="mt-0.5 font-serif text-2xl font-semibold text-[#171411]">
                {formatDuration(route.durationSeconds)}{" "}
                <span className="text-base font-normal text-[#5C534A]">
                  ({formatDistance(route.distanceMeters)})
                </span>
              </p>
            </div>

            {route.steps.length > 0 && (
              <button
                type="button"
                onClick={() => setShowSteps((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#171411]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#171411] hover:border-[#C86A2B]"
              >
                <span>{showSteps ? "Hide Steps" : `View ${route.steps.length} Steps`}</span>
                {showSteps ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>

          <p className="mt-2 line-clamp-1 text-xs text-[#5C534A]">
            <strong className="text-[#3E5641]">From:</strong> {origin.label}
          </p>

          {showSteps && route.steps.length > 0 && (
            <ol className="mt-4 max-h-52 space-y-2 overflow-y-auto border-t border-[#171411]/10 pt-3 text-xs text-[#171411]">
              {route.steps.map((step, index) => (
                <li key={index} className="flex items-start justify-between gap-3">
                  <span>
                    <span className="mr-2 font-mono text-[10px] text-[#C86A2B]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {step.instruction}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-[#5C534A]">
                    {formatDistance(step.distanceMeters)}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {/* External Navigation Links */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C534A]">
          Brgy. San Nicolas II · Dasmariñas
        </span>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={osmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#171411] transition-colors hover:text-[#C86A2B]"
          >
            <span>OpenStreetMap</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#C86A2B] transition-colors hover:text-[#B2581E]"
          >
            <span>Google Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
