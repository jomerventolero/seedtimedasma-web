import { NextResponse } from "next/server";

const USER_AGENT = "SeedtimeHarvestChurchWeb/1.0 (seedtimeharvest2019@gmail.com)";

interface NominatimItem {
  display_name?: string;
  lat?: string;
  lon?: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();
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

      return NextResponse.json({ results });
    }

    if (lat && lng) {
      const numLat = Number(lat);
      const numLng = Number(lng);
      if (Number.isNaN(numLat) || Number.isNaN(numLng)) {
        return NextResponse.json({ error: "Invalid coordinates." }, { status: 400 });
      }

      const url = new URL("https://nominatim.openstreetmap.org/reverse");
      url.searchParams.set("lat", String(numLat));
      url.searchParams.set("lon", String(numLng));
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
          displayName: `${numLat.toFixed(5)}, ${numLng.toFixed(5)}`,
          lat: numLat,
          lng: numLng,
        });
      }

      const data = (await res.json()) as NominatimItem;
      return NextResponse.json({
        displayName:
          data.display_name || `${numLat.toFixed(5)}, ${numLng.toFixed(5)}`,
        lat: numLat,
        lng: numLng,
      });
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
