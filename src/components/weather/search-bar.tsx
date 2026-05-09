"use client";

import { useState, useEffect, useRef } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useWeatherStore } from "@/store/weather-store";
import { useDebounce } from "@/hooks/use-debounce";
import { useRouter, usePathname } from "next/navigation";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  
  const { 
    executeSearch, 
    searchResults, 
    isSearching, 
    setCurrentLocation 
  } = useWeatherStore();
  
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      executeSearch(debouncedQuery);
    }
  }, [debouncedQuery, executeSearch]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (location: any) => {
    setCurrentLocation(location);
    setQuery("");
    setIsOpen(false);
    // If on the map page, the map will auto-fly. If not, navigate to map.
    if (pathname === "/map") {
      // MapUpdater inside MapInner will handle the flyTo
    } else {
      // Navigate to map page to show the location
      router.push("/map");
    }
  };

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      // If results already loaded, pick the first one
      if (searchResults.length > 0) {
        handleSelect(searchResults[0]);
        return;
      }
      // Otherwise force search and pick first result
      if (query.length >= 2) {
        await executeSearch(query);
        // Small delay to let store update
        setTimeout(() => {
          const results = useWeatherStore.getState().searchResults;
          if (results.length > 0) {
            handleSelect(results[0]);
          }
        }, 100);
      }
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md z-50">
      <div className="relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <Input
          type="text"
          placeholder="Search for cities globally..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 bg-muted/50 border-transparent focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-primary/50 rounded-full h-12 transition-all shadow-sm"
        />
        {isSearching && (
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          </div>
        )}
      </div>

      {isOpen && query.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background/90 backdrop-blur-xl border border-border rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="max-h-80 overflow-y-auto p-2">
            {!isSearching && searchResults.length === 0 ? (
              <p className="p-4 text-center text-sm text-muted-foreground">No locations found.</p>
            ) : (
              searchResults.map((loc, idx) => (
                <button
                  key={`${loc.lat}-${loc.lon}-${idx}`}
                  onClick={() => handleSelect(loc)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-muted/50 rounded-xl transition-colors text-left"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{loc.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {loc.state ? `${loc.state}, ` : ""}{loc.country}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
