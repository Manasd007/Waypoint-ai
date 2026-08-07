"use client";
import { Input } from "@/components/ui/input";
import { ChangeEvent, MouseEvent, useState, useEffect, useRef } from "react";
import { Loading } from "@/components/shared/Loading";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Search } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

type LocationAutoCompletePropType = {
  planId: string;
  addNewPlaceToTopPlaces: (lat: number, lng: number, placeName: string) => void;
};

type PlaceResult = {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
};

const LocationAutoComplete = ({
  planId,
  addNewPlaceToTopPlaces,
}: LocationAutoCompletePropType) => {
  const [showResults, setShowResults] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [predictions, setPredictions] = useState<PlaceResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const { toast } = useToast();

  const updatePlaceToVisit = useMutation(api.plan.updatePlaceToVisit);

  const searchPlaces = async (input: string) => {
    if (!input.trim() || input.trim().length < 2) {
      setPredictions([]);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    try {
      const response = await fetch(
        `/api/places/search?q=${encodeURIComponent(input.trim())}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPredictions(data.results ?? []);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Error searching places:", error);
      setPredictions([]);
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const handleSelectItem = async (
    e: MouseEvent<HTMLLIElement>,
    place: PlaceResult
  ) => {
    e.stopPropagation();
    setShowResults(false);
    setIsSaving(true);
    const { dismiss } = toast({
      description: "Adding the selected place!",
    });

    try {
      await updatePlaceToVisit({
        placeName: place.name,
        lat: place.latitude,
        lng: place.longitude,
        planId: planId as Id<"plan">,
      });

      setSearchQuery("");
      addNewPlaceToTopPlaces(place.latitude, place.longitude, place.name);
    } catch (error) {
      console.error("Error saving place:", error);
    } finally {
      setIsSaving(false);
      dismiss();
    }
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value) {
      setShowResults(true);
    } else {
      setShowResults(false);
      setPredictions([]);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery) {
        searchPlaces(searchQuery);
      } else {
        setPredictions([]);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <div className="relative">
      <div className="relative ">
        <Input
          disabled={isSaving}
          type="text"
          className="font-light h-12"
          placeholder="Search new location"
          onChange={handleSearch}
          value={searchQuery}
          onBlur={() => setShowResults(false)}
        />
        {isLoading ? (
          <div className="absolute right-3 top-0 h-full flex items-center">
            <Loading className="w-6 h-6" />
          </div>
        ) : (
          <div className="absolute right-3 top-0 h-full flex items-center">
            <Search className="w-4 h-4" />
          </div>
        )}
      </div>
      {showResults && predictions.length > 0 && (
        <div
          className="absolute w-full
        mt-2 shadow-md rounded-xl p-1 bg-background max-h-80 overflow-auto
        z-50"
          onMouseDown={(e) => e.preventDefault()}
        >
          <ul
            className="w-full flex flex-col gap-2"
            onMouseDown={(e) => e.preventDefault()}
          >
            {predictions.map((item) => (
              <li
                className="cursor-pointer
                border-b 
                flex justify-between items-center
                hover:bg-muted hover:rounded-lg
                px-1 py-2 text-sm"
                onClick={(e) => handleSelectItem(e, item)}
                key={item.id}
              >
                {item.description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LocationAutoComplete;
