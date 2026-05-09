"use client";

import { useWeatherStore } from "@/store/weather-store";
import { Skeleton } from "@/components/ui/skeleton";
import { format, parseISO } from "date-fns";
import { Calendar, Thermometer, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function ForecastDaily() {
  const { weatherData, isLoading } = useWeatherStore();

  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-6 w-full min-h-[400px]">
        <Skeleton className="w-1/3 h-6 rounded-full mb-8" />
        <div className="space-y-4">
          {[...Array(7)].map((_, i) => (
            <Skeleton key={i} className="w-full h-12 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!weatherData) return null;

  const { daily } = weatherData;

  return (
    <Link href="/locations" className="block group">
      <div className="glass-card rounded-3xl p-6 w-full flex flex-col transition-all duration-300 group-hover:bg-card/60 group-hover:scale-[1.02] cursor-pointer">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-5 h-5 group-hover:text-primary transition-colors" />
            <h3 className="font-semibold text-sm tracking-wide uppercase">7-Day Forecast</h3>
          </div>
          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
        </div>

        <div className="flex flex-col gap-1">
          {daily.time.map((time, index) => (
            <motion.div
              key={time}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-3 rounded-2xl group-hover:bg-white/5 transition-colors"
            >
              <div className="w-20">
                <p className="font-medium text-sm">
                  {index === 0 ? "Today" : format(parseISO(time), "EEE")}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-1 justify-center">
                <p className="text-xs font-medium text-muted-foreground capitalize group-hover:text-foreground transition-colors">
                  {daily.condition[index]}
                </p>
              </div>

              <div className="flex items-center gap-4 w-32 justify-end">
                <div className="flex items-center gap-1.5 text-blue-400">
                  <Thermometer className="w-3.5 h-3.5" />
                  <span className="text-sm font-semibold">{Math.round(daily.temperatureMin[index])}°</span>
                </div>
                <div className="flex items-center gap-1.5 text-orange-400">
                  <Thermometer className="w-3.5 h-3.5" />
                  <span className="text-sm font-semibold">{Math.round(daily.temperatureMax[index])}°</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Link>
  );
}
