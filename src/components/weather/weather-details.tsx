"use client";

import { useWeatherStore } from "@/store/weather-store";
import { format, parseISO } from "date-fns";
import { Sunrise, Sunset, Sun, Droplets, Wind, Gauge } from "lucide-react";
import { motion } from "framer-motion";

export function WeatherDetails() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { current, daily } = weatherData;

  const details = [
    {
      title: "Sunrise",
      value: format(parseISO(daily.sunrise[0]), "h:mm a"),
      icon: Sunrise,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      title: "Sunset",
      value: format(parseISO(daily.sunset[0]), "h:mm a"),
      icon: Sunset,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: "UV Index",
      value: `${current.uvIndex} ${current.uvIndex > 5 ? "High" : "Low"}`,
      icon: Sun,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
    {
      title: "Humidity",
      value: `${current.humidity}%`,
      icon: Droplets,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      title: "Wind",
      value: `${current.windSpeed} km/h`,
      icon: Wind,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      title: "Pressure",
      value: `${current.pressure} hPa`,
      icon: Gauge,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {details.map((detail, index) => (
        <motion.div
          key={detail.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-card rounded-2xl p-4 flex flex-col gap-3"
        >
          <div className={`w-8 h-8 rounded-lg ${detail.bg} flex items-center justify-center`}>
            <detail.icon className={`w-4 h-4 ${detail.color}`} />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">{detail.title}</p>
            <p className="text-sm font-bold mt-0.5">{detail.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
