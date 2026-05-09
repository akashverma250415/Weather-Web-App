"use client";

import { useWeatherStore } from "@/store/weather-store";
import { format } from "date-fns";
import { Droplets, Wind, Eye, Gauge } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import Link from "next/link";

export function WeatherCard() {
  const { weatherData, isLoading, error } = useWeatherStore();

  if (isLoading) {
    return (
      <div className="rounded-3xl p-6 md:p-8 w-full min-h-[260px] bg-gradient-to-br from-sky-100 to-sky-200 dark:from-sky-900 dark:to-sky-950">
        <Skeleton className="w-1/3 h-6 rounded-full mb-4" />
        <Skeleton className="w-1/2 h-16 rounded-2xl mb-4" />
        <div className="flex gap-4">
          <Skeleton className="w-24 h-10 rounded-full" />
          <Skeleton className="w-24 h-10 rounded-full" />
          <Skeleton className="w-24 h-10 rounded-full" />
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div className="rounded-3xl p-8 w-full min-h-[260px] flex items-center justify-center bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800">
        <p className="text-red-500 font-medium">Failed to load weather data.</p>
      </div>
    );
  }

  const { current, location } = weatherData;

  // Determine gradient based on weather
  const getGradient = () => {
    if (!current.isDay) return "from-[#1a2a4a] to-[#2d3a5e]";
    const c = current.condition.toLowerCase();
    if (c.includes("rain") || c.includes("drizzle")) return "from-[#667eea] to-[#764ba2]";
    if (c.includes("cloud") || c.includes("overcast")) return "from-[#89b4fa] to-[#a5bfdb]";
    if (c.includes("snow")) return "from-[#e2e8f0] to-[#cbd5e1]";
    return "from-[#74b9ff] to-[#a29bfe]";
  };

  return (
    <Link href="/map" className="block group">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`rounded-3xl p-6 md:p-8 w-full min-h-[260px] relative overflow-hidden text-white flex flex-col justify-between bg-gradient-to-br ${getGradient()} group-hover:shadow-xl transition-shadow duration-300`}
      >
        {/* Decorative sun/cloud shapes */}
        <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-amber-300/30 blur-xl" />
        <div className="absolute top-8 right-12 w-16 h-16 rounded-full bg-amber-200/40 blur-lg" />
        <div className="absolute bottom-0 right-0 w-40 h-32 bg-white/5 rounded-tl-[60px]" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-white/70 text-sm font-medium">☁️ Weather</span>
          </div>
          <p className="text-white/70 text-xs">What&apos;s the weather.</p>
        </div>

        <div className="relative z-10 mt-4">
          <div className="flex items-end gap-3">
            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-none">
              {Math.round(current.temperature)}°C
            </h1>
            <span className="text-white/80 text-xl font-medium mb-2">{Math.round(current.feelsLike)}°C</span>
          </div>
          <p className="text-white/80 text-base capitalize mt-1">{current.condition}</p>
        </div>

        <div className="relative z-10 flex gap-3 mt-5 flex-wrap">
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
            <Gauge className="w-3.5 h-3.5" />
            <div className="text-center">
              <p className="text-xs font-bold">{current.pressure}mb</p>
              <p className="text-[9px] text-white/70">Pressure</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
            <Eye className="w-3.5 h-3.5" />
            <div className="text-center">
              <p className="text-xs font-bold">{(current.visibility / 1000).toFixed(1)} km</p>
              <p className="text-[9px] text-white/70">Visibility</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
            <Droplets className="w-3.5 h-3.5" />
            <div className="text-center">
              <p className="text-xs font-bold">{current.humidity}%</p>
              <p className="text-[9px] text-white/70">Humidity</p>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
