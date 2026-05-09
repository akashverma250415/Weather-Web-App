import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Location, WeatherData } from "@/types/weather";
import { getWeatherData, searchLocations } from "@/services/weather-api";

interface WeatherState {
  currentLocation: Location | null;
  savedLocations: Location[];
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  searchResults: Location[];
  isSearching: boolean;
  
  // Actions
  setSearchQuery: (query: string) => void;
  executeSearch: (query: string) => Promise<void>;
  setCurrentLocation: (location: Location) => Promise<void>;
  fetchWeatherForCurrentLocation: () => Promise<void>;
  addSavedLocation: (location: Location) => void;
  removeSavedLocation: (name: string) => void;
}

const defaultLocation: Location = {
  name: "New York",
  lat: 40.7143,
  lon: -74.006,
  country: "United States",
  state: "New York",
};

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set, get) => ({
      currentLocation: defaultLocation,
      savedLocations: [defaultLocation],
      weatherData: null,
      isLoading: false,
      error: null,
      searchQuery: "",
      searchResults: [],
      isSearching: false,

      setSearchQuery: (query) => set({ searchQuery: query }),

      executeSearch: async (query) => {
        if (!query || query.length < 2) {
          set({ searchResults: [], isSearching: false });
          return;
        }
        
        set({ isSearching: true });
        try {
          const results = await searchLocations(query);
          set({ searchResults: results, isSearching: false });
        } catch (error) {
          set({ searchResults: [], isSearching: false });
        }
      },

      setCurrentLocation: async (location) => {
        set({ currentLocation: location, isLoading: true, error: null });
        try {
          const data = await getWeatherData(location.lat, location.lon);
          set({ 
            weatherData: { ...data, location } as WeatherData,
            isLoading: false 
          });
        } catch (error) {
          set({ error: "Failed to fetch weather data", isLoading: false });
        }
      },

      fetchWeatherForCurrentLocation: async () => {
        const { currentLocation } = get();
        if (!currentLocation) return;
        
        set({ isLoading: true, error: null });
        try {
          const data = await getWeatherData(currentLocation.lat, currentLocation.lon);
          set({ 
            weatherData: { ...data, location: currentLocation } as WeatherData,
            isLoading: false 
          });
        } catch (error) {
          set({ error: "Failed to fetch weather data", isLoading: false });
        }
      },

      addSavedLocation: (location) => {
        const { savedLocations } = get();
        if (!savedLocations.find((loc) => loc.name === location.name)) {
          set({ savedLocations: [...savedLocations, location] });
        }
      },

      removeSavedLocation: (name) => {
        const { savedLocations } = get();
        set({ savedLocations: savedLocations.filter((loc) => loc.name !== name) });
      },
    }),
    {
      name: "weather-storage",
      partialize: (state) => ({ 
        savedLocations: state.savedLocations,
        currentLocation: state.currentLocation
      }),
    }
  )
);
