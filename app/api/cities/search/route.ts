import { NextRequest, NextResponse } from "next/server";

export interface CitySearchResult {
  id: number;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  country: string;
  countryCode: string;
  admin1?: string;
}

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams.get("q");

    if (!query || query.trim().length < 2) {
      return NextResponse.json({ results: [] });
    }

    const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
    url.searchParams.set("name", query.trim());
    url.searchParams.set("count", "10");
    url.searchParams.set("language", "en");
    url.searchParams.set("format", "json");

    const response = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Geocoding API responded with status: ${response.status}`);
    }

    const data = await response.json();

    const results: CitySearchResult[] = (data.results ?? []).map(
      (place: {
        id: number;
        name: string;
        latitude: number;
        longitude: number;
        country: string;
        country_code: string;
        admin1?: string;
      }) => {
        const parts = [place.name, place.admin1, place.country].filter(Boolean);
        return {
          id: place.id,
          name: place.name,
          description: parts.join(", "),
          latitude: place.latitude,
          longitude: place.longitude,
          country: place.country,
          countryCode: place.country_code,
          admin1: place.admin1,
        };
      }
    );

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Error in city search:", error);
    return NextResponse.json(
      {
        error: "Failed to search cities",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
