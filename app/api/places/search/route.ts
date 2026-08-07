import { NextRequest, NextResponse } from "next/server";

export interface PlaceSearchResult {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
}

function formatDescription(properties: Record<string, string | undefined>) {
  const parts = [
    properties.name,
    properties.street,
    properties.city,
    properties.state,
    properties.country,
  ].filter(Boolean);

  return [...new Set(parts)].join(", ");
}

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams.get("q");

    if (!query || query.trim().length < 2) {
      return NextResponse.json({ results: [] });
    }

    const url = new URL("https://photon.komoot.io/api/");
    url.searchParams.set("q", query.trim());
    url.searchParams.set("limit", "8");
    url.searchParams.set("lang", "en");

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        "User-Agent": "Waypoint-ai/1.0",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Photon API responded with status: ${response.status}`);
    }

    const data = await response.json();

    const results: PlaceSearchResult[] = (data.features ?? []).map(
      (feature: {
        geometry: { coordinates: [number, number] };
        properties: Record<string, string | undefined>;
      }) => {
        const [longitude, latitude] = feature.geometry.coordinates;
        const properties = feature.properties;
        const name = properties.name ?? formatDescription(properties);

        return {
          id: `${properties.osm_type ?? "place"}:${properties.osm_id ?? `${latitude},${longitude}`}`,
          name,
          description: formatDescription(properties),
          latitude,
          longitude,
        };
      }
    );

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error in place search:", error);
    return NextResponse.json(
      {
        error: "Failed to search places",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
