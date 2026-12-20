import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security";

const CHURCH_COORDS = {
  lat: 14.3162976,
  lng: 120.9683693,
};

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};

function haversineMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

interface OsrmStep {
  distance?: number;
  name?: string;
  maneuver?: {
    type?: string;
    modifier?: string;
  };
}

interface OsrmResponse {
  routes?: Array<{
    distance?: number;
    duration?: number;
    geometry?: {
      coordinates?: Array<[number, number]>;
    };
    legs?: Array<{
      steps?: OsrmStep[];
    }>;
  }>;
}

function formatStepInstruction(step: OsrmStep): string {
  const type = step.maneuver?.type || "continue";
  const modifier = step.maneuver?.modifier
    ? ` ${step.maneuver.modifier.replace(/_/g, " ")}`
    : "";
  const road = step.name?.trim() ? ` onto ${step.name.trim()}` : "";

  if (type === "depart") return `Head${modifier}${road}`.trim();
  if (type === "arrive") return "Arrive at Seedtime & Harvest Church International";
  if (type === "roundabout" || type === "rotary") {
    return `Enter roundabout${road}`;
  }
  return `${type.charAt(0).toUpperCase() + type.slice(1)}${modifier}${road}`;
}

export async function GET(request: Request) {
  const rateBlock = checkRateLimit(request, "directions-route", 20, 5 * 60_000);
  if (rateBlock) return rateBlock;

  const { searchParams } = new URL(request.url);
  const rawLat = Number(searchParams.get("fromLat"));
  const rawLng = Number(searchParams.get("fromLng"));

  if (
    Number.isNaN(rawLat) ||
    Number.isNaN(rawLng) ||
    rawLat < -90 ||
    rawLat > 90 ||
    rawLng < -180 ||
    rawLng > 180
  ) {
    return NextResponse.json(
      { error: "Valid fromLat and fromLng coordinates are required." },
      { status: 400 }
    );
  }

  // Round to 4 decimals (~11m) to improve Edge cache hit rate
  const fromLat = Number(rawLat.toFixed(4));
  const fromLng = Number(rawLng.toFixed(4));

  try {
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${fromLng},${fromLat};${CHURCH_COORDS.lng},${CHURCH_COORDS.lat}?overview=full&geometries=geojson&steps=true`;

    const res = await fetch(osrmUrl, {
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const data = (await res.json()) as OsrmResponse;
      const route = data.routes?.[0];
      const coords = route?.geometry?.coordinates;

      if (route && coords && coords.length >= 2) {
        const steps = (route.legs?.[0]?.steps || []).map((step) => ({
          instruction: formatStepInstruction(step),
          distanceMeters: Math.round(step.distance || 0),
          roadName: step.name?.trim() || "",
        }));

        return NextResponse.json(
          {
            distanceMeters: Math.round(route.distance || 0),
            durationSeconds: Math.round(route.duration || 0),
            coordinates: coords.map(([lng, lat]) => [lat, lng] as [number, number]),
            steps,
            fallback: false,
          },
          { headers: CACHE_HEADERS }
        );
      }
    }
  } catch (error) {
    console.warn("OSRM routing unavailable, falling back to direct route:", error);
  }

  const straightMeters = Math.round(
    haversineMeters(fromLat, fromLng, CHURCH_COORDS.lat, CHURCH_COORDS.lng)
  );
  const estimatedRoadMeters = Math.round(straightMeters * 1.3);
  const estimatedDurationSeconds = Math.max(
    60,
    Math.round((estimatedRoadMeters / 1000 / 28) * 3600)
  );

  return NextResponse.json({
    distanceMeters: estimatedRoadMeters,
    durationSeconds: estimatedDurationSeconds,
    coordinates: [
      [fromLat, fromLng],
      [CHURCH_COORDS.lat, CHURCH_COORDS.lng],
    ],
    steps: [
      {
        instruction:
          "Direct path shown (live road routing temporarily busy). Use OpenStreetMap or Google Maps below for turn-by-turn navigation.",
        distanceMeters: estimatedRoadMeters,
        roadName: "BLK F15 Lot 1, Brgy. San Nicolas II, Dasmariñas",
      },
    ],
    fallback: true,
  });
}
