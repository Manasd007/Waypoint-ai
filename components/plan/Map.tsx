"use client";

import { Doc } from "@/convex/_generated/dataModel";
import { colors } from "@/lib/constants";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "next-themes";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";

type MapProps = {
  topPlacesToVisit:
    | (Doc<"plan">["topplacestovisit"][number] & { id: string })[]
    | undefined;
  selectedPlace: { lat: number; lng: number } | undefined;
};

function RecenterMap({
  lat,
  lng,
  zoom,
}: {
  lat: number;
  lng: number;
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.setView([lat, lng], zoom, { animate: true });
  }, [lat, lng, zoom, map]);

  return null;
}

function createNumberIcon(index: number) {
  const color = colors[index % 6];

  return L.divIcon({
    className: "",
    html: `<div style="transform: rotate(-45deg); width: 32px; height: 32px; background: ${color}; border: 4px solid white; border-radius: 50% 50% 50% 0; box-shadow: 2px 2px 2px -1px rgba(0,0,0,0.43); display: flex; align-items: center; justify-content: center;">
      <span style="transform: rotate(45deg); color: white; font-weight: 700; font-size: 12px;">${index + 1}</span>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
}

export default function Map({ topPlacesToVisit, selectedPlace }: MapProps) {
  const { resolvedTheme } = useTheme();

  const center = useMemo(() => {
    if (selectedPlace) {
      return [selectedPlace.lat, selectedPlace.lng] as [number, number];
    }

    const firstPlace = topPlacesToVisit?.[0];
    if (firstPlace) {
      return [firstPlace.coordinates.lat, firstPlace.coordinates.lng] as [
        number,
        number,
      ];
    }

    return [20, 0] as [number, number];
  }, [selectedPlace, topPlacesToVisit]);

  const tileUrl =
    resolvedTheme === "dark"
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  if (!topPlacesToVisit || topPlacesToVisit.length === 0) {
    return (
      <div className="w-full h-full flex flex-col gap-2 justify-center items-center bg-background text-balance px-2 text-center">
        <span>Search and select a location to add to places to visit</span>
      </div>
    );
  }

  return (
    <MapContainer
      center={center}
      zoom={selectedPlace ? 16 : 13}
      className="h-full w-full rounded-md z-0"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url={tileUrl}
      />
      {selectedPlace && (
        <RecenterMap
          lat={selectedPlace.lat}
          lng={selectedPlace.lng}
          zoom={16}
        />
      )}
      {topPlacesToVisit.map((place, index) => (
        <Marker
          key={place.id}
          position={[place.coordinates.lat, place.coordinates.lng]}
          icon={createNumberIcon(index)}
        />
      ))}
    </MapContainer>
  );
}
