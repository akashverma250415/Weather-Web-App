"use client";

import { useWeatherStore } from "@/store/weather-store";
import { Sun } from "lucide-react";
import { motion } from "framer-motion";

export function UVIndexCard() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { current } = weatherData;

  const getUVLevel = (uv: number) => {
    if (uv <= 2) return { label: "Low", color: "bg-green-500" };
    if (uv <= 5) return { label: "Moderate", color: "bg-amber-500" };
    if (uv <= 7) return { label: "High", color: "bg-orange-500" };
    if (uv <= 10) return { label: "Very High", color: "bg-red-500" };
    return { label: "Extreme", color: "bg-purple-600" };
  };

  const uvInfo = getUVLevel(current.uvIndex);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-3xl p-5 bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-orange-500/20 flex items-center justify-center">
          <Sun className="w-7 h-7 text-orange-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold">{current.uvIndex}</span>
            <span className="text-lg text-white/70 font-medium">UVI</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${uvInfo.color} text-white`}>
              {uvInfo.label}
            </span>
          </div>
          <p className="text-white/50 text-xs mt-1">
            {current.uvIndex <= 2 
              ? "Low risk of harm from UV rays"
              : current.uvIndex <= 5 
              ? "Moderate risk of harm from UV rays"
              : "High risk - wear sunscreen"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
