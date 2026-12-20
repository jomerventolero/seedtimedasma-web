import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security";

const USER_AGENT = "SeedtimeHarvestChurchWeb/1.0 (seedtimeharvest2019@gmail.com)";
const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};

interface NominatimItem {
  display_name?: string;
  lat?: string;
  lon?: string;
}

export async function GET(request: Request) {
  const rateBlock = checkRateLimit(request, "directions-geocode", 20, 5 * 60_000);
  if (rateBlock) return rateBlock;

  const { searchParams } = new URL(request.url);
  const rawQuery = searchParams.get("q")?.trim();
  const query = rawQuery ? rawQuery.slice(0, 160) : "";
  const lat = searchParams.get("lat")?.trim();
  const lng = searchParams.get("lng")?.trim();

  try {
    if (query) {
      const url = new URL("https://nominatim.openstreetmap.org/search");
      url.searchParams.set("q", query);
      url.searchParams.set("format", "json");
      url.searchParams.set("limit", "5");
      url.searchParams.set("countrycodes", "ph");
      url.searchParams.set("addressdetails", "1");

      const res = await fetch(url.toString(), {
        headers: {
          "User-Agent": USER_AGENT,
          "Accept-Language": "en",
        },
        signal: AbortSignal.timeout(6500),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Unable to search addresses right now." },
          { status: 502 }
        );
      }

      const data = (await res.json()) as NominatimItem[];
      const results = data
        .filter((item) => item.lat && item.lon && item.display_name)
        .map((item) => ({
          displayName: item.display_name as string,
          lat: Number(item.lat),
          lng: Number(item.lon),
        }));

      return NextResponse.json({ results }, { headers: CACHE_HEADERS });
    }

    if (lat && lng) {
      const numLat = Number(lat);
      const numLng = Number(lng);
      if (
        Number.isNaN(numLat) ||
        Number.isNaN(numLng) ||
        numLat < -90 ||
        numLat > 90 ||
        numLng < -180 ||
        numLng > 180
      ) {
        return NextResponse.json({ error: "Invalid coordinates." }, { status: 400 });
      }

      // Round to 4 decimals (~11m) to improve Edge cache hit rate
      const roundedLat = Number(numLat.toFixed(4));
      const roundedLng = Number(numLng.toFixed(4));

      const url = new URL("https://nominatim.openstreetmap.org/reverse");
      url.searchParams.set("lat", String(roundedLat));
      url.searchParams.set("lon", String(roundedLng));
      url.searchParams.set("format", "json");

      const res = await fetch(url.toString(), {
        headers: {
          "User-Agent": USER_AGENT,
          "Accept-Language": "en",
        },
        signal: AbortSignal.timeout(6500),
      });

      if (!res.ok) {
        return NextResponse.json({
          displayName: `${roundedLat}, ${roundedLng}`,
          lat: roundedLat,
          lng: roundedLng,
        });
      }

      const data = (await res.json()) as NominatimItem;
      return NextResponse.json(
        {
          displayName: data.display_name || `${roundedLat}, ${roundedLng}`,
          lat: roundedLat,
          lng: roundedLng,
        },
        { headers: CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      { error: "Provide either ?q=address or ?lat=...&lng=..." },
      { status: 400 }
    );
  } catch (error) {
    console.error("OSM geocode failed:", error);
    return NextResponse.json(
      { error: "Address lookup timed out. Please try again." },
      { status: 504 }
    );
  }
}
