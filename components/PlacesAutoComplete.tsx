"use client";
import { Input } from "@/components/ui/input";
import {
  ChangeEvent,
  MouseEvent,
  useState,
  useEffect,
  useRef,
} from "react";
import { Loading } from "@/components/shared/Loading";
import { ControllerRenderProps, UseFormReturn } from "react-hook-form";
import { formSchemaType } from "@/components/NewPlanForm";

interface CityResult {
  id: number;
  name: string;
  description: string;
}

interface PlacesAutoCompleteProps {
  onPlaceSelect: (placeId: string, description: string) => void;
  field: ControllerRenderProps<formSchemaType, "placeName">;
  form: UseFormReturn<formSchemaType>;
  selectedFromList: boolean;
  setSelectedFromList: (value: boolean) => void;
}

const PlacesAutoComplete = ({
  onPlaceSelect,
  field,
  form,
  selectedFromList,
  setSelectedFromList,
}: PlacesAutoCompleteProps) => {
  const [showResults, setShowResults] = useState(false);
  const [predictions, setPredictions] = useState<CityResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const searchCities = async (input: string) => {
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
        `/api/cities/search?q=${encodeURIComponent(input.trim())}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPredictions(data.results ?? []);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      console.error("Error searching cities:", error);
      setPredictions([]);
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  };

  const handleSelectItem = (
    e: MouseEvent<HTMLLIElement>,
    city: CityResult
  ) => {
    e.stopPropagation();
    onPlaceSelect(String(city.id), city.description);
    form.setValue("placeName", city.description, { shouldValidate: true });
    form.clearErrors("placeName");
    setShowResults(false);
    setPredictions([]);
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    field.onChange(value);

    if (!value) {
      setShowResults(false);
      setPredictions([]);
      if (selectedFromList) {
        setSelectedFromList(false);
      }
      return;
    }

    if (selectedFromList) {
      setSelectedFromList(false);
    }

    setShowResults(true);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (field.value && field.value.length >= 2) {
        searchCities(field.value);
      } else {
        setPredictions([]);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [field.value]);

  return (
    <div className="relative">
      <div className="relative">
        <Input
          type="text"
          placeholder="Search for your destination city..."
          onChange={handleSearch}
          onFocus={() => {
            if (predictions.length > 0) setShowResults(true);
          }}
          onBlur={() => setShowResults(false)}
          value={field.value}
        />
        {isLoading && (
          <div className="absolute right-3 top-0 h-full flex items-center">
            <Loading className="w-6 h-6" />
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

export default PlacesAutoComplete;
