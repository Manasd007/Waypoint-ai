"use client";

import { ReactNode } from "react";
import { Loading } from "@/components/shared/Loading";

export function MapProvider({
  children,
  isLoading,
}: {
  children: ReactNode;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <Loading />
        <p className="font-bold text-blue-500">Loading map...</p>
      </div>
    );
  }

  return children;
}
