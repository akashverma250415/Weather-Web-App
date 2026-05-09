"use client";

import { useWeatherStore } from "@/store/weather-store";
import { format, parseISO } from "date-fns";
import { Cloud, Sun, CloudRain, Snowflake, CloudDrizzle, Zap, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const conditionIcons: Record<string, typeof Sun> = {
  "clear sky": Sun,
  "mainly clear": Sun,
  "partly cloudy": Cloud,
  "overcast": Cloud,
  "fog": Cloud,
  "drizzle": CloudDrizzle,
  "rain": CloudRain,
  "snow": Snowflake,
  "thunderstorm": Zap,
};

function getIcon(condition: string) {
  const key = Object.keys(conditionIcons).find(k => condition.toLowerCase().includes(k));
  return key ? conditionIcons[key] : Cloud;
}

export function WeatherPrediction() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { daily } = weatherData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-3xl p-5 bg-card border border-border shadow-sm"
    >
      <h3 className="text-lg font-bold text-foreground mb-4">Weather Prediction</h3>

      <div className="space-y-3">
        {daily.time.slice(1, 4).map((time, idx) => {
          const Icon = getIcon(daily.condition[idx + 1]);
          return (
            <div
              key={time}
              className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-orange-500" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{format(parseISO(time), "MMMM d")}</p>
                <p className="text-sm font-bold capitalize">{daily.condition[idx + 1]}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-orange-500">
                  {Math.round(daily.temperatureMax[idx + 1])}°
                </span>
                <span className="text-xs text-muted-foreground"> / {Math.round(daily.temperatureMin[idx + 1])}°</span>
              </div>
            </div>
          );
        })}
      </div>

      <Link href="/locations" className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition-colors">
        Next 5 Days
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
}
