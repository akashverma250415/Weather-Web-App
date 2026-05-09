"use client";

import { useWeatherStore } from "@/store/weather-store";
import { format, parseISO } from "date-fns";
import { CloudRain, Umbrella } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function TomorrowCard() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { daily, location } = weatherData;

  // Use tomorrow's data (index 1)
  const tomorrowTemp = Math.round(daily.temperatureMax[1]);
  const tomorrowCondition = daily.condition[1];
  const tomorrowDate = format(parseISO(daily.time[1]), "MMMM d");

  // Determine if rainy
  const isRainy = tomorrowCondition.toLowerCase().includes("rain") || 
                  tomorrowCondition.toLowerCase().includes("drizzle") ||
                  tomorrowCondition.toLowerCase().includes("thunder");

  return (
    <Link href="/map" className="block group">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className={`rounded-3xl p-6 w-full min-h-[200px] relative overflow-hidden flex flex-col justify-between group-hover:shadow-xl transition-shadow duration-300 ${
          isRainy
            ? "bg-gradient-to-br from-lime-200 to-lime-300 dark:from-lime-900 dark:to-emerald-900 text-slate-800 dark:text-lime-100"
            : "bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-900 dark:to-orange-950 text-slate-800 dark:text-amber-100"
        }`}
      >
        {/* Decorative rain/sun */}
        <div className="absolute top-4 right-4">
          {isRainy ? (
            <Umbrella className="w-16 h-16 opacity-20" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-amber-400/30" />
          )}
        </div>

        <div className="relative z-10">
          <p className="text-xs font-bold opacity-60 uppercase tracking-wider">Tomorrow</p>
          <h3 className="text-2xl font-extrabold mt-1">{location.name}</h3>
        </div>

        <div className="relative z-10 mt-auto">
          <h2 className="text-5xl font-black tracking-tight">{tomorrowTemp}°C</h2>
          <p className="text-sm font-semibold opacity-70 capitalize mt-1">{tomorrowCondition}</p>
        </div>
      </motion.div>
    </Link>
  );
}
