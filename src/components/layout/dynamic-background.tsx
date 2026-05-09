"use client";

import { useWeatherStore } from "@/store/weather-store";
import { useEffect, useState } from "react";

export function DynamicBackground() {
  const { weatherData } = useWeatherStore();
  const [gradient, setGradient] = useState("from-background to-background");

  useEffect(() => {
    if (!weatherData) return;

    const { current } = weatherData;
    const isDay = current.isDay;
    const condition = current.condition.toLowerCase();

    if (!isDay) {
      setGradient("from-indigo-950/20 via-background to-slate-950/20");
    } else if (condition.includes("rain") || condition.includes("drizzle")) {
      setGradient("from-blue-900/10 via-background to-slate-800/10");
    } else if (condition.includes("cloud")) {
      setGradient("from-sky-900/10 via-background to-zinc-800/10");
    } else {
      setGradient("from-blue-500/5 via-background to-amber-500/5");
    }
  }, [weatherData]);

  return (
    <div className={`fixed inset-0 z-[-1] bg-gradient-to-br ${gradient} transition-all duration-1000 ease-in-out`} />
  );
}
