"use client";

import { useEffect } from "react";
import { useWeatherStore } from "@/store/weather-store";
import { WeatherCard } from "@/components/weather/weather-card";
import { AQICard } from "@/components/weather/aqi-card";
import { TemperatureTimeline } from "@/components/weather/temperature-timeline";
import { TomorrowCard } from "@/components/weather/tomorrow-card";
import { SunPositionCard } from "@/components/weather/sun-position-card";
import { UVIndexCard } from "@/components/weather/uv-index-card";
import { WeatherPrediction } from "@/components/weather/weather-prediction";

export default function Dashboard() {
  const { fetchWeatherForCurrentLocation, currentLocation } = useWeatherStore();

  useEffect(() => {
    fetchWeatherForCurrentLocation();
    
    // Auto-refresh every 10 minutes
    const interval = setInterval(() => {
      fetchWeatherForCurrentLocation();
    }, 600000);
    
    return () => clearInterval(interval);
  }, [currentLocation, fetchWeatherForCurrentLocation]);

  return (
    <div className="w-full flex flex-col gap-6 animate-in fade-in duration-500 pb-10">
      {/* Greeting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-200 to-orange-400 p-[2px]">
            <img
              src="https://api.dicebear.com/9.x/notionists/svg?seed=Akash"
              alt="User"
              className="w-full h-full rounded-full bg-background object-cover"
            />
          </div>
          <div>
            <p className="text-muted-foreground text-sm font-medium">Hello,</p>
            <h1 className="text-2xl font-bold tracking-tight">Akash Verma</h1>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        
        {/* LEFT COLUMN (8 cols) */}
        <div className="xl:col-span-8 flex flex-col gap-5">
          {/* Row 1: Weather + AQI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <WeatherCard />
            <AQICard />
          </div>

          {/* Row 2: Temperature Timeline + Tomorrow */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            <div className="md:col-span-3">
              <TemperatureTimeline />
            </div>
            <div className="md:col-span-2">
              <TomorrowCard />
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR (4 cols) */}
        <div className="xl:col-span-4 flex flex-col gap-5">
          <SunPositionCard />
          <UVIndexCard />
          <WeatherPrediction />
        </div>
      </div>
    </div>
  );
}
