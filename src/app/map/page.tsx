"use client";

import { WeatherMap } from "@/components/weather/weather-map";

export default function MapPage() {
  return (
    <div className="w-full animate-in fade-in duration-500" style={{ height: "calc(100vh - 100px)" }}>
      <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg border border-border">
        <WeatherMap />
      </div>
    </div>
  );
}
