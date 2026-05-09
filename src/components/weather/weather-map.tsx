"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useWeatherStore } from "@/store/weather-store";

const MapInner = dynamic(() => import("./map-inner"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center" style={{ background: "#e5e3df" }}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-4 border-blue-500 border-t-transparent animate-spin" />
        <p className="text-sm font-medium text-gray-500">Loading Map...</p>
      </div>
    </div>
  ),
});

export function WeatherMap() {
  const { currentLocation } = useWeatherStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !currentLocation) return null;

  return (
    <div className="w-full h-full" style={{ minHeight: 500 }}>
      <MapInner />
    </div>
  );
}
