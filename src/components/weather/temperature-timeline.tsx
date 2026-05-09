"use client";

import { useWeatherStore } from "@/store/weather-store";
import { motion } from "framer-motion";
import { CloudSun, Sun, Moon, Cloud } from "lucide-react";

export function TemperatureTimeline() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading || !weatherData) return null;

  const { hourly, current } = weatherData;

  // Pick 4 representative hours: Morning(9), Afternoon(14), Evening(18), Night(22)
  const targetHours = [9, 14, 18, 22];
  const now = new Date();
  const labels = ["Morning", "Afternoon", "Evening", "Night"];
  const icons = [CloudSun, Sun, CloudSun, Moon];
  const iconColors = ["text-blue-400", "text-orange-500", "text-amber-500", "text-indigo-400"];

  const temps = targetHours.map((h) => {
    const idx = hourly.time.findIndex((t) => {
      const d = new Date(t);
      return d.getHours() === h && d.getDate() >= now.getDate();
    });
    return idx >= 0 ? Math.round(hourly.temperature[idx]) : Math.round(current.temperature);
  });

  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  const range = maxTemp - minTemp || 1;

  // Chart positions (percentage from bottom)
  const positions = temps.map((t) => ((t - minTemp) / range) * 60 + 20);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-3xl p-6 bg-card border border-border shadow-sm"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">How&apos;s the temperature today?</h3>
        <div className="flex gap-1">
          {[Cloud, Sun, CloudSun].map((Icon, i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center ${i === 0 ? "bg-orange-500 text-white" : "bg-muted text-muted-foreground"}`}>
              <Icon className="w-4 h-4" />
            </div>
          ))}
        </div>
      </div>

      {/* SVG line chart */}
      <div className="relative h-32 mb-4">
        <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          {/* Connection line */}
          <polyline
            points={positions.map((p, i) => `${50 + i * 100},${100 - p}`).join(" ")}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Dots */}
          {positions.map((p, i) => (
            <circle
              key={i}
              cx={50 + i * 100}
              cy={100 - p}
              r="6"
              fill={i === 1 ? "#f97316" : "#fff"}
              stroke="#f97316"
              strokeWidth="2.5"
            />
          ))}
        </svg>
      </div>

      {/* Labels */}
      <div className="grid grid-cols-4 gap-2">
        {labels.map((label, i) => {
          const Icon = icons[i];
          return (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center ${i === 1 ? "!bg-orange-500 text-white" : iconColors[i]}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold">{temps[i]}°</span>
              <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
