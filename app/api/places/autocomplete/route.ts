import { NextRequest, NextResponse } from 'next/server';

function getGoogleMapsApiKey(): string | undefined {
  return process.env.GOOGLE_MAPS_API_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
}

export async function POST(request: NextRequest) {
  try {
    const { input, types } = await request.json();
    const apiKey = getGoogleMapsApiKey();

    if (!input) {
      return NextResponse.json(
        { error: 'Missing required parameter: input' },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        {
          status: 'REQUEST_DENIED',
          error_message: 'Google Maps API key is not configured on the server',
        },
        { status: 503 }
      );
    }

    const url = new URL('https://maps.googleapis.com/maps/api/place/autocomplete/json');
    url.searchParams.append('input', input);
    url.searchParams.append('types', types || '(regions)');
    url.searchParams.append('key', apiKey);

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Google API responded with status: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('Error in places autocomplete proxy:', error);
    return NextResponse.json(
      { 
        error: 'Failed to fetch place predictions',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
