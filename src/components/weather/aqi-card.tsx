"use client";

import { useWeatherStore } from "@/store/weather-store";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function AQICard() {
  const { weatherData, isLoading, error } = useWeatherStore();

  if (isLoading) {
    return (
      <div className="rounded-3xl p-6 w-full min-h-[260px] bg-gradient-to-br from-slate-800 to-slate-900">
        <Skeleton className="w-1/2 h-6 rounded-full mb-4" />
        <Skeleton className="w-full h-24 rounded-2xl" />
      </div>
    );
  }

  if (error || !weatherData || !weatherData.airQuality) return null;

  const { airQuality } = weatherData;
  
  const getAQILevel = (aqi: number) => {
    if (aqi <= 20) return { label: "Good", active: 0 };
    if (aqi <= 50) return { label: "Standard", active: 1 };
    return { label: "Hazardous", active: 2 };
  };

  const level = getAQILevel(airQuality.aqi);

  return (
    <Link href="/locations" className="block group">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-3xl p-6 w-full min-h-[260px] relative overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white group-hover:shadow-xl transition-shadow duration-300"
      >
        {/* Decorative kite/wind element */}
        <div className="absolute top-6 right-6 w-20 h-20 bg-sky-400/10 rounded-full blur-xl" />
        <div className="absolute bottom-4 right-4 w-12 h-12 bg-amber-400/10 rounded-full blur-md" />

        <div>
          <div className="flex items-center gap-2 mb-1">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <span className="text-white/80 text-sm font-semibold">Air Quality</span>
          </div>
          <p className="text-white/50 text-xs">Main pollutan : PM 2.5</p>
        </div>

        <div className="mt-4">
          <div className="flex items-end gap-3">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-none">
              {airQuality.aqi}
            </h2>
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md mb-2">AQI</span>
          </div>
          <p className="text-white/60 text-sm mt-1 capitalize">
            {weatherData.current.condition.includes("wind") ? "Wind" : "Light"} Air
          </p>
        </div>

        <div className="flex gap-2 mt-5">
          {["Good", "Standard", "Hazardous"].map((name, idx) => (
            <button
              key={name}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                level.active === idx
                  ? "bg-white text-slate-900 shadow-lg"
                  : "bg-white/10 text-white/50 hover:bg-white/20"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </motion.div>
    </Link>
  );
}
