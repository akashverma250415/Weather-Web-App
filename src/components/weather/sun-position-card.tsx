"use client";

import { useWeatherStore } from "@/store/weather-store";
import { format, parseISO } from "date-fns";
import { Sunrise, Sunset, Sun } from "lucide-react";
import { motion } from "framer-motion";

export function SunPositionCard() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { daily, current, location } = weatherData;
  const sunrise = format(parseISO(daily.sunrise[0]), "hh:mm a");
  const sunset = format(parseISO(daily.sunset[0]), "hh:mm a");

  // Calculate sun position (0-1) based on current time between sunrise/sunset
  const sunriseTime = new Date(daily.sunrise[0]).getTime();
  const sunsetTime = new Date(daily.sunset[0]).getTime();
  const now = Date.now();
  const progress = Math.max(0, Math.min(1, (now - sunriseTime) / (sunsetTime - sunriseTime)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-3xl p-5 bg-card border border-border shadow-sm"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-muted-foreground text-xs font-medium">Sun</p>
          <p className="text-sm font-semibold mt-0.5">{location.name}, {location.country}</p>
        </div>
        <span className="text-3xl font-bold text-orange-500">{Math.round(current.temperature)}°C</span>
      </div>

      {/* Sun arc */}
      <div className="relative h-28 mb-2 overflow-hidden">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          {/* Dashed arc */}
          <path
            d="M 20 90 Q 100 -10 180 90"
            fill="none"
            stroke="#fdba74"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          {/* Solid progress arc */}
          <path
            d="M 20 90 Q 100 -10 180 90"
            fill="none"
            stroke="#f97316"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={`${progress * 200} 300`}
          />
          {/* Sun dot */}
          {current.isDay && (
            <>
              <circle
                cx={20 + progress * 160}
                cy={90 - Math.sin(progress * Math.PI) * 90}
                r="8"
                fill="#f97316"
                opacity="0.2"
              />
              <circle
                cx={20 + progress * 160}
                cy={90 - Math.sin(progress * Math.PI) * 90}
                r="5"
                fill="#f97316"
              />
            </>
          )}
          {/* Horizontal baseline */}
          <line x1="15" y1="91" x2="185" y2="91" stroke="#e5e7eb" strokeWidth="1" />
        </svg>
      </div>

      {/* Sunrise / Sunset labels */}
      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Sunset className="w-3.5 h-3.5 text-orange-400" />
          <div>
            <p className="font-semibold text-foreground">Sunset</p>
            <p>{sunset}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Sunrise className="w-3.5 h-3.5 text-amber-400" />
          <div className="text-right">
            <p className="font-semibold text-foreground">Sunrise</p>
            <p>{sunrise}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
